/* teams/nobz-mob: Nobz Mob: datacards, ploys, equipment; Riled tokens, Ammo Runt, Kustom, Green Menace, Orks Is Never Beaten, Squeeze, Klobber, Boom! and Kaboom! */
const NZGR = ['nzbg', 'nzgg', 'nzkg'],
  NZSH = 'shoota',
  NZBOOM = orkBoom(s => isNz(s), 'nobz-mob', { nzbg: { w: 'Bag of bombs', n: 'Boom!', near: 1 }, nzsk: { w: 'Fuel tank', n: 'Kaboom!', only: 1 } });
/* declared as functions: the lists below use them at once */
function nzHk(a, o) {
  return o.order === 'C' && !a.int ? 'not with a Conceal order' : nzFt(a) > 1 ? 'two Fight actions already' : '';
}
addTeam('nobz-mob', {
  brief: 1,
  data: {
    arch: ['Security', 'Seek & Destroy'],
    about: 'Five huge Ork bosses and three Grots. Damage makes the bosses Riled, and close to a Grot they can shoot twice.',
    size: 8,
    sel: '1 Killa Boss, 1 Bomb Grot, 1 Gun Grot, 1 Knife Grot and 4 others: each boss of the list once, any number of Boss Nobz.',
    ops: [
      {
        k: 'nzki', n: 'Killa Boss', apl: 3, mv: 6, sv: 5, w: 16, base: 40, lead: 1, must: 1, lo: [[['Kombi-rokkit', 'Kustom shoota'], ['Kustom choppa', 'Power klaw']], [['Kustom big shoota'], ['Gitstikka']]], wp: [['Kombi-rokkit (rokkit)', 'R', 6, 5, 4, 5, 'Range 8", Blast 1", Limited 1'], ['Kombi-rokkit (shoota)', 'R', 5, 5, 3, 4, 'Balanced'], ['Kustom big shoota (focused)', 'R', 5, 4, 4, 5, 'Ceaseless'], ['Kustom big shoota (sweeping)', 'R', 4, 4, 4, 5, 'Ceaseless, Torrent 1"'], ['Kustom shoota', 'R', 5, 5, 3, 4, 'Ceaseless'], ['Gitstikka', 'M', 4, 3, 4, 5, ''], ['Kustom choppa', 'M', 5, 3, 4, 5, 'Lethal 5+'], ['Power klaw', 'M', 4, 3, 5, 7, 'Brutal, Shock']],
        ab: [
          ['Stop Mukkin’ About!', 'SUPPORT. STRATEGIC GAMBIT while it is in the killzone: one of your operatives (no Grot) visible to and within 6" of it gains a Riled token.'],
          ['Green Menace', 'Once per battle. When it fights: after your first attack dice you resolve another one at once, without its Riled token. Or when it shoots with a shoota weapon: for each success of the first roll you roll one additional attack dice, but none can be re-rolled or changed into a success.'],
        ],
      },
      {
        k: 'nznb', n: 'Boss Nob', apl: 3, mv: 6, sv: 5, w: 15, base: 40, multi: 1, lo: [[['Kombi-rokkit', 'Kustom shoota'], ['Kustom choppa', 'Power klaw']]], wp: [['Kombi-rokkit (rokkit)', 'R', 6, 5, 4, 5, 'Range 8", Blast 1", Limited 1'], ['Kombi-rokkit (shoota)', 'R', 5, 5, 3, 4, 'Balanced'], ['Kustom shoota', 'R', 5, 5, 3, 4, 'Ceaseless'], ['Kustom choppa', 'M', 5, 3, 4, 5, ''], ['Power klaw', 'M', 4, 3, 5, 7, 'Brutal, Shock']],
        ab: [['Kustom', 'The kustom choppas of all your Boss Nobz have one of these rules for the battle: Brutal, Lethal 5+ or Rending. Select it when the kill team is selected.']],
      },
      { k: 'nzda', n: 'Dakka Boss', apl: 3, mv: 6, sv: 5, w: 15, base: 40, wp: [['Kustom shootas (focused)', 'R', 5, 4, 3, 4, 'Relentless'], ['Kustom shootas (salvo)', 'R', 5, 4, 3, 4, 'Salvo'], ['Kustom shootas (spray)', 'R', 5, 5, 3, 4, 'Heavy (Reposition only), Spray'], ['Fists', 'M', 4, 3, 3, 4, '']] },
      {
        k: 'nzha', n: 'Hacka Boss', apl: 3, mv: 6, sv: 5, w: 15, base: 40, wp: [['Slugga', 'R', 4, 5, 3, 4, 'Range 8"'], ['’Uge choppa', 'M', 5, 4, 6, 7, '']],
        ab: [
          ['Armoured Up', 'When it is shot at, fights or retaliates, only results of 6 are critical successes for the enemy.'],
          ['Hack (1AP)', 'Each other operative visible to and within 2" of it suffers 2D3 damage, friendly ones too. Counts as a Fight action. Not with a Conceal order.'],
        ],
      },
      {
        k: 'nzkl', n: 'Klaw Boss', apl: 3, mv: 6, sv: 5, w: 15, base: 40, solo: 1, wp: [['Power klaws', 'M', 4, 3, 5, 7, 'Brutal, Ceaseless, Shock, Squeeze']],
        ab: [
          ['Grab ’Em', 'When an enemy operative would perform Fall Back within its control range: roll a D6, +1 if that one has a Wounds stat of 8 or less, +1 if the power klaws have damaged it in this battle. On a 4+ it cannot, and the AP are lost.'],
          ['Klaw Hands', 'It can only perform Charge, Dash, Fall Back, Fight, Reposition, Operate Hatch and Breach. It can only use the weapons of its datacard.'],
        ],
      },
      {
        k: 'nzko', n: 'Klobber Boss', apl: 3, mv: 6, sv: 5, w: 15, base: 40, lo: [[['Kombi-rokkit', 'Kustom shoota'], ['Gobsmakka']]], wp: [['Kombi-rokkit (rokkit)', 'R', 6, 5, 4, 5, 'Range 8", Blast 1", Limited 1'], ['Kombi-rokkit (shoota)', 'R', 5, 5, 3, 4, 'Balanced'], ['Kustom shoota', 'R', 5, 5, 3, 4, 'Ceaseless'], ['Gobsmakka', 'M', 5, 3, 4, 5, 'Shock']],
        ab: [
          ['’Ard Git', 'When it fights or retaliates, each attack dice that would inflict 3 or more damage on it inflicts 1 less.'],
          ['Klobber (1AP)', 'An enemy operative within its control range suffers D3 damage, has −1 APL and is klobbered until the end of its next activation. Your operatives can move into and out of the control range of a klobbered one, and it does not prevent them from Charge, Dash and Reposition. Counts as a Fight action. Not with a Conceal order.'],
        ],
      },
      {
        k: 'nzsk', n: 'Skorcha Boss', apl: 3, mv: 6, sv: 5, w: 15, base: 40, wp: [['Big skorcha (burn)', 'R', 5, 3, 3, 3, 'Range 6", Heavy (Dash only), Saturate, Torrent 0", Burn'], ['Big skorcha (focused)', 'R', 5, 2, 4, 4, 'Range 8", Heavy (Reposition only), Saturate, Torrent 0"'], ['Big skorcha (torrent)', 'R', 5, 2, 3, 3, 'Range 12", Heavy (Reposition only), Saturate, Torrent 2"'], ['Fuel tank', 'R', 4, 3, 4, 5, 'Blast 2", Saturate, Kaboom!'], ['Slugga', 'R', 4, 5, 3, 4, 'Range 8"'], ['Gitstikka', 'M', 4, 3, 4, 5, '']],
        ab: [['Kaboom!', 'When it is incapacitated: roll one or two D6. With a 4+ it performs a free Shoot action with its fuel tank before it is removed. It is always the primary target itself, never in cover or obscured.']],
      },
      {
        k: 'nzbg', n: 'Bomb Grot', apl: 2, mv: 6, sv: 5, w: 5, base: 25, must: 1, gren: ['frag', 'krak'], wp: [['Bag of bombs', 'R', 6, 4, 4, 5, 'Range 2", Blast 2", Limited 1, Saturate'], ['Slugga', 'R', 4, 4, 3, 4, 'Range 8"'], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Explody Sticks', 'It can use frag and krak grenades without counting them for the limits of the equipment, until it has used its bag of bombs.'],
          ['Boom!', 'When it is incapacitated in a battle in which it has not used its bag of bombs: roll one or two D6. With a 4+ it performs a free Shoot action with it before it is removed. It is always the primary target itself, never in cover or obscured.'],
        ],
      },
      {
        k: 'nzkg', n: 'Knife Grot', apl: 2, mv: 6, sv: 5, w: 5, base: 25, must: 1, wp: [['Knife (slash)', 'M', 3, 5, 1, 4, ''], ['Knife (stab)', 'M', 1, 2, 2, 4, 'Lethal 4+']],
        ab: [
          ['Sneaky', 'It can move through enemy operatives and their control range, Charge with a Conceal order, and leave enemy control range with a Charge.'],
          ['Devious Fighter', 'When it fights or retaliates, you can end the fight after one of your strikes. It then performs a free Dash or Fall Back of up to 3".'],
        ],
      },
      {
        k: 'nzgg', n: 'Gun Grot', apl: 2, mv: 6, sv: 5, w: 5, base: 25, must: 1, wp: [['Kombi-rokkit (rokkit)', 'R', 6, 4, 4, 5, 'Range 8", Blast 1", Limited 1'], ['Kombi-rokkit (shoota)', 'R', 5, 4, 3, 4, ''], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Oi! Dat’s Mine!', 'When it shoots with a weapon of its datacard while visible to and within 6" of one of your bosses, it suffers 2D3 damage at the end of the action.'],
          ['Let Me Try Dat One!', 'Once per Turning Point, when a boss visible to and within 3" of it has inflicted no damage with a Shoot action: that shot is repeated with the kombi-rokkit (shoota) of a Boss Nob.'],
        ],
      },
    ],
    fac: [
      ['Might Makes Right', 'Your bosses (all except the Grots) can perform two Fight actions in an activation. Whenever one of them suffers damage or you collect dice for it, it can change from Conceal to Engage and gains a Riled token. With an Engage order the token can be removed to ignore D6 damage (not from critical successes or Devastating), or to inflict D3 more damage with a strike in a fight. Not gained and removed in the same action.'],
      ['Ammo Runt', 'A Grot with a Conceal order in cover is never a valid target, except within 2". A boss visible to and within 3" of a Grot can perform two Shoot actions in its activation, at least one of them with a shoota weapon.'],
    ],
    ploys: [
      ORK_PLOYS.dakka,
      ORK_PLOYS.waaagh,
      ['Get Stuck In', 'S', 'One of your bosses with an Engage order performs a free Fight action, or a free Hack (Hacka Boss) or Klobber (Klobber Boss).'],
      ['Orks Is Never Beaten', 'S', 'When a boss is shot at, what the attacker does with its dice helps you, too: as many defence dice as attack dice are retained without rolling, as many can be re-rolled, and a fail that becomes a success does the same for one of yours.'],
      ['Up for a Scrap', 'F', 'It suffers D3+1 damage.', 'After an enemy operative has damaged one of your bosses with Shoot or Fight without incapacitating it, if your boss has an Engage order and is visible to and within 2" of it.'],
      ['Lucky Grot', 'F', 'One of these dice gets the result of another dice of this attack. All your fails are discarded and cannot be re-rolled.', 'After rolling the attack or defence dice of a Grot, before re-rolls.'],
      ['Duff Up', 'F', 'Neither player can block in this fight.', 'When one of your bosses fights, after rolling the attack dice.'],
      ['’Ere We Go!', 'F', 'It performs a free Charge with the distance that is left of the first one.', 'When a boss has charged and incapacitated an enemy operative with Fight, performed no other action, and is no longer within enemy control range.'],
    ],
    eq: [
      ['Bosspoles', 'Changes to the APL stat of your bosses can be ignored, and the Hit stat of their weapons is never worse than 5+.'],
      ['Skav Squig', 'When an enemy operative is activated visible to and within 6" of one of your bosses: roll a D6. If the result is higher than its APL stat, it has −1 APL in this activation, and this rule is used up for the battle.'],
      ['Mek Speshul', 'Once per Turning Point, for one Shoot action with a slugga or shoota weapon (not the kustom big shoota): +1 to both Dmg stats, but each fail inflicts 1 damage on the shooter.'],
      ['’Eavy Armour', 'Your bosses have −1" Move and a Save stat 1 better.'],
    ],
  },
  tokens: [
    { k: 'nzri', n: 'Riled', t: 'With an Engage order: removed to ignore D6 damage or to inflict D3 more with a strike.', sym: 'flame', col: '#ff6b4a', on: 'own', c: 'R' },
    { k: 'nzkb', n: 'Klobbered', t: '−1 APL until the end of its next activation, and its control range does not hinder your operatives.', sym: 'star', col: '#ffd34d', on: 'foe', bad: 1, c: 'A', ab: 1, get: (s, o) => ((o.ape || {}).nzkb ? 1 : 0) },
    { k: 'nzkw', n: 'Power klaws', t: 'The Klaw Boss has damaged it in this battle: +1 for Grab ’Em.', sym: 'fang', col: '#ffb35a', on: 'foe', bad: 1, c: 'A', ab: 1 },
    { k: 'nzbb', wp: 'Bag of bombs', n: 'Bag of Bombs', t: 'Limited 1: it cannot be used again in this battle.', sym: 'mine', col: '#ff9a4d', on: 'own', op: ['nzbg'], used: 1, c: 'W' },
    { k: 'nzrk', wp: 'Kombi-rokkit (rokkit)', n: 'Rokkit', t: 'Limited 1: it cannot be used again in this battle.', sym: 'R', col: '#ff9a4d', on: 'own', op: ['nzki', 'nznb', 'nzko', 'nzgg'], used: 1, c: 'W' },
    { k: 'nzsv', n: 'Skav Squig', t: 'Used in this battle.', sym: 'fang', col: '#b8e07a', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'nzsv') ? teamTok(s, o) : 0) },
    { k: 'nzms', n: 'Mek Speshul', t: 'Used in this Turning Point.', sym: 'atom', col: '#7fd6ff', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'nzms') === g().tp ? teamTok(s, o) : 0) },
    { k: 'nzgm', n: 'Green Menace', t: 'Used in this battle.', sym: 'skull', col: '#8fd36b', on: 'own', op: ['nzki'], used: 1, c: 'A', ab: 1, get: s => (onceTP(s, 'nzgm') ? 1 : 0) },
    { k: 'nzlm', n: 'Let Me Try Dat One!', t: 'Used in this Turning Point.', sym: 'aim', col: '#ffd34d', on: 'own', op: ['nzgg'], used: 1, c: 'A', ab: 1, get: s => (onceTP(s, 'nzlm') === g().tp ? 1 : 0) },
  ],
  MOM: {
    'Up for a Scrap': { at: 'after' },
    'Lucky Grot': { at: 'atk def roll', if: () => { const d = D(), t = g().act.atk; if (!d.res) return 'No dice'; const s = t.st === 'atk' ? 0 : t.st === 'def' ? 1 : isNz(d.as) && NZGR.includes((dOp(0) || {}).tpl) ? 0 : 1, l = t.st === 'def' ? d.res.d : s ? d.res.b : d.res.a; return !isNz(s ? d.ds : d.as) || !NZGR.includes((dOp(s) || {}).tpl) ? 'Only for a Grot' : (l || []).some(x => x.rr) ? 'Not after a re-roll' : ''; } },
    'Duff Up': { at: 'roll2', by: 'a', m: 'f', if: () => (NZGR.includes((dOp(0) || {}).tpl) ? 'Not for a Grot' : '') },
    '’Ere We Go!': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : NZGR.includes(o.tpl) ? 'Not for a Grot' : !a.nzK || a.acts.some(x => !/^(chg|fgt|ua:nzhk|ua:nzkb)$/.test(x[0])) || !didAct(a, 'chg') ? 'Only after a Charge and a Fight action in which it has incapacitated an enemy operative' : '') },
  },
  XR: {
    Spray: 'Any number of different valid targets that are not within control range of your operatives. Each one is shot at with its own dice.',
    Burn: 'Place a 40 mm Burn marker wholly within 6" of it. Each visible operative between it and the marker is hit, friendly ones too, from the closest to the furthest. They are not in cover, but can be obscured.',
    Squeeze: 'After a fight that both have survived: roll a D6 for each of your critical strikes and take the highest, the enemy rolls one D6. The enemy suffers the difference, again and again, until you do not win or it has suffered 6 damage.',
    'Kaboom!': 'Only used when the Skorcha Boss is incapacitated.',
  },
  UACT: { nzha: [['nzhk', 'Hack']], nzko: [['nzkb', 'Klobber']] },
  UAX: {
    nzhk: { near: 1, again: 1, why: nzHk, do: (a, o) => (harmAsk('nzhk', a.s, o), '') },
    nzkb: { near: 1, again: 1, why: (a, o) => nzHk(a, o) || (a.cr === 0 ? 'only with an enemy operative within control range' : ''), do: (a, o) => (harmAsk('nzkb', a.s, o), '') },
  },
  APE: { nzkb: ['Klobber', 'A'] },
  LASTACT: Object.assign(NZBOOM.last, {
    'Get Stuck In': { team: 'nobz-mob', ploy: 1, live: 1, only: ['fgt'], no: [], t: () => 'one free Fight action.' },
    'Let Me Try Dat One!': { team: 'nobz-mob', ploy: 1, live: 1, only: ['sht'], no: [], t: () => 'the shot is repeated against the same target with the kombi-rokkit (shoota) of a Boss Nob. Not an additional action.' },
  }),
  HARM: {
    nzhk: { n: 'Hack', i: 'ta|nobz-mob|nzha|1', t: 'Each other operative visible to and within 2" of it suffers 2D3 damage, friendly ones too.', who: 'other', many: 1, d: 3, dn: () => 2, act: 1 },
    nzkb: { n: 'Klobber', i: 'ta|nobz-mob|nzko|1', t: 'One enemy operative within its control range suffers D3 damage and is klobbered.', who: 'foe', d: 3, act: 1, hit: (p, s, o, r) => { const t = harmDo(p, s, o, r); if (o.inc) return t; apeAdd(o, 'nzkb'); return t + ', −1 APL, klobbered'; } },
    nzus: { n: 'Up for a Scrap, damage', t: 'It suffers D3+1 damage.', who: 'foe', d: 3, p: 1 },
    nzoi: { n: 'Oi! Dat’s Mine!', i: 'ta|nobz-mob|nzgg|0', t: 'If the Gun Grot was visible to and within 6" of one of your bosses, it suffers 2D3 damage.', who: 'own', d: 3, dn: () => 2, no: 'No boss within 6"' },
  },
  OPSQ: {
    'Get Stuck In': {
      t: 'Which boss with an Engage order performs a free action?', max: 1, if: (s, o) => !NZGR.includes(o.tpl) && o.order === 'E',
      opts: (s, o) => [['f', 'Fight']].concat(o.tpl === 'nzha' ? [['nzhk', 'Hack']] : o.tpl === 'nzko' ? [['nzkb', 'Klobber']] : []),
      do: (s, o, p, v) => (v === 'f' ? (tmFree(s, o, 'Get Stuck In', {}), 'free Fight action') : (harmAsk(v, s, o), `free ${HARM[v].n}`)),
    },
  },
  rules: [
    ORK_RULES.dakka,
    ORK_RULES.waaagh,
    { n: 'Orks Is Never Beaten', m: 's', r: 'd', ploy: 1, if: c => !!c.o && !NZGR.includes(c.o.tpl), fx: () => nzNever() },
    { n: 'Kustom', m: 'f', r: 'ad', op: ['nznb'], wp: '^kustom choppa', fx: c => ({ wr: { Brutal: { bru: 1 }, 'Lethal 5+': { leth: 5 }, Rending: { ren: 1 } }[nzKu(c.s)] }) },
    { n: 'Green Menace', key: 'nzgf', k: 'nzgm', m: 'f', r: 'a', op: ['nzki'], per: 'battle', ask: 'use it: a second attack dice right after the first one (once per battle, Fight or Shoot)', fx: { agn: 1 } },
    { n: 'Green Menace', key: 'nzgs', k: 'nzgm', m: 's', r: 'a', op: ['nzki'], per: 'battle', wp: NZSH, ask: 'use it: one additional attack dice for each success of the first roll, no re-rolls (once per battle, Fight or Shoot)', fx: { nzgs: 1 } },
    { n: 'Armoured Up', m: 's', r: 'd', op: ['nzha'], fx: { only6: 1 } },
    { n: 'Armoured Up', m: 'f', r: 'ad', op: ['nzha'], fx: { only6: 1 } },
    { n: '’Ard Git', m: 'f', r: 'ad', op: ['nzko'], fx: { less: [3, 1, 1] } },
    { n: 'Duff Up', m: 'f', r: 'a', fp: 'atk', fx: { noblk: 1, noblkE: 1 } },
    { n: 'Bosspoles', m: 'sf', r: 'ad', eq: 1, if: c => !!c.o && !NZGR.includes(c.o.tpl) && (!c.shoot || !c.side) && +c.w.hit >= 5, fx: { nohit: 1 } },
    { n: 'Mek Speshul', k: 'nzms', m: 's', r: 'a', eq: 1, per: 'tp', wp: '^slugga|shoota', if: c => !/^kustom big/i.test(c.w.n) && !((c.a || {}).int || {}).nz, ask: 'use it: +1 to both Dmg stats, each fail inflicts 1 damage on the shooter (once per Turning Point)', fx: { dmg: [1, 1] } },
    { n: '’Eavy Armour', m: 's', r: 'd', eq: 1, if: c => !!c.o && !NZGR.includes(c.o.tpl), fx: { sv: 1 } },
  ],
  gambits: [
    { k: 'nzst', n: 'Stop Mukkin’ About!', op: ['nzki'], if: s => ownOps(s).some(o => nzBoss(o) && !hasTok(o, 'nzri')), t: 'One of your bosses visible to and within 6" of the Killa Boss gains a Riled token.', pick: s => opPick(ownOps(s).filter(o => nzBoss(o) && !hasTok(o, 'nzri'))), do: (s, v) => { tokGive(opAt(s, v), 'nzri'); return opAt(s, v).name; } },
  ],
  btns: [
    { k: 'nzgb', n: 'Grab ’Em', foe: 1, per: 'act', if: (a, o, s) => !a.atk && a.cr === 1 && !didAct(a, 'fb') && !!opTpl(s, 'nzkl'), t: (a, o) => `If it wants to Fall Back within control range of the Klaw Boss: D6${nzGrab(o) ? ` +${nzGrab(o)}` : ''}, on a 4+ it cannot, and the AP are lost.`, die: 6, do: (a, o, v, s, r) => { const ok = r + nzGrab(o) > 3; if (ok) actAdd('no:fb', tmCost(a, o, 'fb', 2), 'Fall Back (stopped)'); return ok ? 'it cannot perform Fall Back' : 'no effect'; } },
    { k: 'nzsv', n: 'Skav Squig', foe: 1, per: 'act', if: (a, o, s) => ownAct(a) && !a.acts.length && eqHas(s, 'Skav Squig') && !onceTP(s, 'nzsv'), t: (a, o) => `If it is visible to and within 6" of one of your bosses: more than ${aplOf(a.s, o)} on a D6 gives it −1 APL in this activation.`, die: 6, do: (a, o, v, s, r) => { if (r <= aplOf(a.s, o)) return 'no effect'; onceDo(s, 'nzsv'); a.nzSv = 1; return '−1 APL in this activation'; } },
    { k: 'nzlm', n: 'Let Me Try Dat One!', if: (a, o, s) => a.nzM && !a.atk && !a.int && nzBoss(o) && onceTP(s, 'nzlm') !== g().tp && !!opTpl(s, 'nzgg'), lab: 'Let Me Try Dat One!: repeat the shot, the Gun Grot is visible to and within 3"', do: (a, o, v, s) => { const f = a.nzM; onceDo(s, 'nzlm'); delete a.nzM; tmFree(s, o, 'Let Me Try Dat One!', { foe: f, nz: 1 }); return ''; } },
  ],
  hints: [
    { n: 'Ammo Runt', if: (a, o) => ownAct(a) && nzBoss(o) && ownOps(a.s).some(x => NZGR.includes(x.tpl)), t: 'two Shoot actions if it is visible to and within 3" of a Grot, at least one of them with a shoota weapon.' },
    { n: '’Ere We Go!', if: a => fpOn(a, '’Ere We Go!'), t: 'the free Charge can only use the distance that is left of the first one.' },
    { n: 'Klobber', if: a => foeOps(a.s).some(x => (x.ape || {}).nzkb), t: 'klobbered enemy operatives do not prevent Charge, Dash and Reposition.' },
    { n: 'Sneaky', op: ['nzkg'], t: 'it can Charge with a Conceal order and out of enemy control range, and move through enemy operatives.' },
  ],
  hooks: kits(NZBOOM.hooks, { hide: smallHide(s => isNz(s), o => NZGR.includes(o.tpl), 'Ammo Runt') }, {
    sel: i => (isT(i, 'nobz-mob') && (S.cfg.p[i].roster || []).some(r => r.tpl === 'nznb') ? ruleSel(NZKU.map(x => [x, '']), nzKu(i), `data-fr="y:nzku" data-i="${i}"`, 'Kustom (kustom choppas of the Boss Nobz)', nib('Kustom', i)) : ''),
    mvDn: (s, o) => (isNz(s) && nzBoss(o) && eqHas(s, '’Eavy Armour') ? [['’Eavy Armour', 1]] : []),
    noApl: (a, o) => isNz(a.s) && nzBoss(o) && eqHas(a.s, 'Bosspoles'),
    apl: (a, o) => (a && a.id == o.id && a.nzSv ? [['E', 'Skav Squig', -1, 'until the end of this activation']] : []),
    twice: (a, o, k) => isNz(a.s) && ownAct(a) && ((/^(fgt|sht)$/.test(k) && nzBoss(o) && (k === 'fgt' ? nzFt(a) < 2 : ownOps(a.s).some(x => NZGR.includes(x.tpl)))) || (k === 'chg' && fpOn(a, '’Ere We Go!'))),
    less: (a, o, k) => (k === 'chg' && isNz(a.s) && fpOn(a, '’Ere We Go!') && a.acts.filter(x => x[0] === 'chg').length < 2 ? [0] : null),
    chgC: (a, o) => (o.tpl === 'nzkg' ? 'Sneaky' : ''),
    crOk: (a, o, k) => isNz(a.s) && ((o.tpl === 'nzkg' && k === 'chg') || (/^(chg|dash|rep)$/.test(k) && foeOps(a.s).some(x => (x.ape || {}).nzkb))),
    actWhy: (a, o, k) => (isNz(a.s) && o.tpl === 'nzkl' && !/^(chg|dash|fb|fgt|rep|door|breach)$/.test(k) ? 'Klaw Hands: it cannot perform this action' : isNz(a.s) && k === 'fgt' && nzFt(a) > 1 ? 'two Fight actions already' : ''),
    wpWhy: (a, o, x) => {
      if (!isNz(a.s) || !isTeamOp(o)) return '';
      if (a.int && a.int.nz) return x[0] === 'Kombi-rokkit (shoota)' ? '' : 'Let Me Try Dat One!: only the kombi-rokkit (shoota)';
      if (o.tpl === 'nzbg' && /grenade/i.test(x[0]) && (o.lim || {})['Bag of bombs']) return 'Explody Sticks: not after the bag of bombs was used';
      const L = a.acts.filter(y => y[0] === 'sht' && y[6]).map(y => y[6]);
      return ownAct(a) && nzBoss(o) && x[1] === 'R' && L.length && L[0] !== x[0] && !/shoota/i.test(L[0]) && !/shoota/i.test(x[0]) ? 'Ammo Runt: one of the two Shoot actions with a shoota weapon' : '';
    },
    wps: (s, o) => (isNz(s) && g() && g().act && g().act.int && g().act.int.nz && !(tplOf(s, o).wp || []).some(x => x[0] === 'Kombi-rokkit (shoota)' && loHas(o).includes('Kombi-rokkit')) ? [['Kombi-rokkit (shoota)', 'R', 5, 5, 3, 4, 'Balanced']] : []),
    only: a => (a && a.int && a.int.nz && a.int.foe) || null,
    cond: c => (D().mode === 'shoot' && isNz(D().as) && (D().aw.x || []).includes('Burn') && c.cover !== 'none' ? Object.assign({}, c, { cover: 'none', cvw: ['Burn', 'the target cannot be in cover'] }) : null),
    react: t => {
      const d = D(),
        R = d.res || {},
        F = R.f,
        L = [];
      /* Conceal to Engage, when the dice are collected */
      if (t.st === 'target')
        [[0, d.as], [1, d.ds]].forEach(([i, s]) => {
          const o = dOp(i);
          if (isNz(s) && nzBoss(o) && o.order === 'C' && !(t.nzO || {})[i]) L.push({ s, n: 'Might Makes Right', h: `<h3>${esc(pname(s))}: Might Makes Right${nib('Might Makes Right', s)}</h3><p class="sm">${esc(o.name)} has a Conceal order. It can change to Engage now, and use its Riled token.</p><div class="row"><button class="pri" data-a="f:nzor" data-s="${s}" data-v="${i}">Change to Engage</button></div>` });
        });
      /* Green Menace: more dice */
      if (t.st === 'atk' && d.mode === 'shoot' && rVal(0, 'nzgs') && !t.nzG) {
        const n = atkNum('normal') + atkNum('crit') || nzSucc();
        if (n) L.push({ s: d.as, n: 'Green Menace', h: `<h3>Green Menace${nib('Green Menace', d.as)}</h3><p class="sm">${n} success${n > 1 ? 'es' : ''}: so many additional attack dice. None can be re-rolled.</p><div class="row"><button class="pri" data-a="f:nzgm" data-s="${d.as}">🎲 Roll ${n} more dice</button></div>` });
      }
      /* Riled: less damage */
      if (/^(res|strike)$/.test(t.st)) {
        const i = atkVictimSide(),
          s = atkVictim(),
          o = dOp(i);
        if (s < 2 && nzTok(s, o) && atkNum('normal') && !(t.nzU || {})[i] && !rBoon(i)) L.push(nzAsk(s, i, 'less', 'D6 damage of normal successes is ignored.', 6));
        if (F && t.st === 'strike') {
          const j = F.turn,
            q = j ? d.ds : d.as,
            y = dOp(j),
            gm = !j && rName(0, 'agn') && F.log.filter(l => l.s === 0 && /^b?[cn]$/.test(l.k)).length < 2;
          if (nzTok(q, y) && !(t.nzU || {})[j] && !gm) L.push(nzAsk(q, j, 'more', 'This strike inflicts D3 more damage.', 3));
        }
      }
      return L;
    },
    click: (k, b) => {
      const t = atkNow(),
        d = D(),
        s = +b.dataset.s,
        i = +b.dataset.v,
        w = b.dataset.k;
      if (!t || !isNz(s) || !/^nz(or|gm|ri)$/.test(k)) return false;
      if (k === 'nzor') {
        if (!dOp(i) || dOp(i).order !== 'C') return false;
        push();
        dOp(i).order = 'E';
        if (i) d.cond.tord = 'E';
        log(`${dOp(i).name}: Might Makes Right, Engage order`);
        return true;
      }
      if (k === 'nzgm') {
        if (t.nzG) return false;
        push();
        const n = nzSucc();
        t.nzG = 1;
        d.res.a = d.res.a.map(x => Object.assign(x, { rr: 1 })).concat(Array.from({ length: n }, () => ({ v: d6(), rr: 1 })));
        log(`Green Menace: ${n} additional attack dice`);
        return true;
      }
      if (!nzTok(s, dOp(i))) return false;
      push();
      const n = w === 'more' ? 3 : 6,
        r = b.dataset.r === 'r' ? (n === 3 ? d3() : d6()) : +b.dataset.r,
        F = d.res.f;
      t.nzU = Object.assign({}, t.nzU, { [i]: 1 });
      tokGive(dOp(i), 'nzri', 0);
      log(`${dOp(i).name}: Riled, ${r} damage ${w === 'more' ? 'more' : 'less'}`);
      if (F) F.bn = { n: 'Riled', d: ((F.bn || {}).d || 0) + (w === 'more' ? r : -r) };
      else {
        const A = atkEval(), P = A && defPlan(A), X = P && resolveShot(A, d.res.d.slice(0, P.roll), P);
        d.fx = d.fx || {};
        (d.fx.boon = (d.fx.boon || []).slice())[i] = ['Riled', Math.min(r, X && X.E ? Math.max(1, (X.hitN || 0) * X.E.nd) : r), dOp(i).id];
      }
      return true;
    },
    shot: (att, o, as, ds, A, X, t) => {
      const a = g().act;
      nzGain(ds, o, 1, t);
      nzGain(as, att, 0, t);
      if (!a || !t) return;
      if (X && X.dmg > 0 && as !== ds) t.nzD = 1;
      if (X && X.dmg > 0 && isNz(ds) && nzBoss(o) && !o.inc) a.nzH = [ds, o.id];
      if (isNz(as) && att && (t.rn || []).includes('0nzms')) {
        const n = failVals(0).length;
        if (n) hurt(att, n, 'Mek Speshul');
      }
    },
    fought: (F, A0, D0) => {
      const d = D(),
        t = atkNow(),
        a = g().act;
      nzGain(d.ds, D0, 1, t);
      nzGain(d.as, A0, 0, t);
      if (F.dmg[1] > 0 && isNz(d.ds) && nzBoss(D0) && !D0.inc && a) a.nzH = [d.ds, D0.id];
      [[A0, D0, 0, d.as, d.ds], [D0, A0, 1, d.ds, d.as]].forEach(([o, x, i, s, f]) => {
        if (!o || !x || !isNz(s) || o.tpl !== 'nzkl') return;
        const n = F.log.filter(l => l.s === i && l.k === 'c').length;
        if (F.dmg[1 - i] > 0 && !x.inc) tokGive(x, 'nzkw');
        if (n && !o.inc && !x.inc && o.w > 0 && x.w > 0) tmAskQ(s, 'nzsq', 'Squeeze', { f: [f, x.id], c: n, sum: 0 });
      });
      if (t && t.nzDf) {
        const o = t.nzDf === 1 ? A0 : D0;
        if (o && !o.inc) {
          posMove(o);
          if (g().act) g().act.cr = null;
          log(`${o.name}: Devious Fighter, free Dash or Fall Back of up to 3"`);
        }
      }
    },
    fight: F => nzDfHtml(F),
    fightEnd: F => nzDfHtml(F),
    fired: (a, d, t) => {
      if (!a) return;
      const o = opAt(a.s, a.id),
        h = a.nzH;
      delete a.nzH;
      if (h && h[0] !== a.s && !gbNpo(h[0])) {
        const b = opAt(...h),
          p = ployBy(h[0], 'Up for a Scrap');
        if (b && !b.inc && b.order === 'E' && o && !o.inc && p && !g().used[h[0]][p.id] && g().cp[h[0]] >= ployC(h[0], p)) abPend('ploy', h[0], 'Up for a Scrap', `Only if ${b.name} is visible to and within 2" of ${o.name}: D3+1 damage.`, { op: b.id, nzf: [a.s, a.id] });
      }
      if (!isNz(a.s) || !o || t.k !== 'sht') return;
      delete a.nzM;
      if (o.tpl === 'nzgg' && !o.inc && /^Kombi-rokkit/.test(d.aw.n || '')) harmAsk('nzoi', a.s, o, { c: [a.s, o.id], fix: 1 });
      if (!t.nzD && nzBoss(o) && !o.inc && d.ds !== a.s && dOp(1) && !dOp(1).inc && !a.int) a.nzM = [d.ds, d.dop];
    },
    did: (a, o, k) => void (k !== 'sht' && delete a.nzM),
    inc: (s, o) => {
      const [f, x] = killer(s, o) || [],
        a = g().act;
      if (f != null && isNz(f) && a && x && a.id == x.id && a.s === f && D().mode === 'fight') a.nzK = 1;
    },
    ploy: (s, n, back) => {
      if (!isNz(s)) return;
      const d = D(),
        t = atkNow();
      if (n === 'Up for a Scrap' && !back && g().act) harmAsk('nzus', s, null, { c: [g().act.s, g().act.id], fix: 1 });
      if (n === 'Lucky Grot' && t && d.res) {
        const def = t.st === 'def',
          i = def ? 1 : t.st === 'atk' ? 0 : d.as === s && NZGR.includes((dOp(0) || {}).tpl) ? 0 : 1,
          k = def ? 'd' : i ? 'b' : 'a',
          l = d.res[k];
        if (back) return void (t.nzLg && (d.res[k] = t.nzLg));
        t.nzLg = JSON.parse(JSON.stringify(l));
        const top = Math.max(...d.res.a.concat(d.res.b || [], def ? d.res.d : []).filter(x => !x.auto).map(x => x.v)),
          low = l.filter(x => !x.auto).sort((x, y) => x.v - y.v)[0];
        if (low && low.v < top) {
          log(`Lucky Grot: a ${low.v} becomes a ${top}`);
          low.v = top;
        }
        l.forEach(x => (x.rr = 1));
      }
    },
    reroll: (grp, add, side, s, o) => {
      if (FRM || grp !== 'd' || !isNz(s) || !nzBoss(o) || !ployOn(s, 'Orks Is Never Beaten')) return;
      const n = ((D().res || {}).a || []).filter(x => x.rr).length;
      for (let i = 1; i <= n; i++) add('nzob' + i, `Orks Is Never Beaten${n > 1 ? ' ' + i : ''}`, 'one', 'One dice for each attack dice that was re-rolled.');
    },
    ...pendH({
      nzsq: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">Squeeze${nib(p.n, p.s)}</h3><p class="sm">${p.c > 1 ? `The highest of ${p.c}D6` : 'A D6'} against the D6 of the enemy. ${p.sum ? `${p.sum} damage so far.` : ''}</p><div class="acts">${b('r', '🎲 Roll all of it', 'pri')}${[0, 1, 2, 3, 4, 5, 6].map(n => b(n, `Real dice: ${n} damage in total`)).join('')}</div>`,
        do: (p, v) => {
          const x = opAt(...p.f);
          let n = v === 'r' ? 0 : +v;
          if (v === 'r')
            while (n < 6 && n < x.w) {
              const y = Math.max(...Array.from({ length: p.c }, () => d6())),
                z = d6();
              log(`Squeeze: ${y} against ${z}`);
              if (y <= z) break;
              n = Math.min(6, n + y - z);
            }
          if (n && x) harmDmg(p.f[0], x, n, 'Squeeze');
        },
      },
    }),
  }, {
    click: (k, b) => {
      const F = (D().res || {}).f;
      if (k !== 'nzdf' || !atkNow() || !F || atkNow().nzDf) return false;
      push();
      atkNow().nzDf = +b.dataset.v + 1;
      F.log.push('Devious Fighter: the fight ends.');
      F.done = true;
      return true;
    },
  }),
});
/* ================= CODE ================= */
/* o.tok.nzri = Riled token;   atk.nzU = { side: 1 } it was removed in this action, so none can be gained;   atk.nzG = the additional dice of Green Menace are rolled;   atk.nzD = damage was inflicted;   atk.nzDf = 1 + side of the Knife Grot that ends the fight;
   a.nzH = [player, id] of the boss that was damaged in this action;   a.nzM = target of a shot without damage (Let Me Try Dat One!);   a.nzK = it has incapacitated an enemy operative in a fight;   a.nzSv = Skav Squig */
const isNz = s => isT(s, 'nobz-mob') && !gbNpo(s);
const NZKU = ['Lethal 5+', 'Brutal', 'Rending'];
const nzKu = i => (((S.cfg.p[i] || {}).y || {}).nzku) || NZKU[0];
/* Devious Fighter: offered after each strike of the Knife Grot, also after the last dice */
function nzDfHtml(F) {
  const l = F.log[F.log.length - 1],
    i = l && l.s,
    s = i ? D().ds : D().as;
  return atkNow() && !atkNow().nzDf && !fGone(F, [+D().aW, +D().dW], i) && l && /^[cn]$/.test(l.k) && isNz(s) && (dOp(i) || {}).tpl === 'nzkg' ? `<div class="row"><button data-a="f:nzdf" data-s="${s}" data-v="${i}">Devious Fighter: end the fight, free Dash or Fall Back of up to 3"</button>${nib('Devious Fighter', s)}</div>` : '';
}
const nzBoss = o => !!o && isTeamOp(o) && !NZGR.includes(o.tpl);
const nzTok = (s, o) => isNz(s) && nzBoss(o) && o.order === 'E' && hasTok(o, 'nzri');
const nzGrab = o => (o.mw < 9 ? 1 : 0) + (hasTok(o, 'nzkw') ? 1 : 0);
const nzAsk = (s, i, k, t, n) => ({ s, n: 'Might Makes Right', h: `<h3>${esc(pname(s))}: remove the Riled token?${nib('Might Makes Right', s)}</h3><p class="sm">${esc(t)}</p><div class="d3b"><button class="pri" data-a="f:nzri" data-s="${s}" data-v="${i}" data-k="${k}" data-r="r">🎲 Roll D${n}</button><span class="sm mut">or real dice:</span>${Array.from({ length: n }, (_, j) => `<button class="mini" data-a="f:nzri" data-s="${s}" data-v="${i}" data-k="${k}" data-r="${j + 1}">${j + 1}</button>`).join('')}</div>` });
/* the operative of side i was attacked or has attacked: it gains a Riled token, unless it has used one in this action */
function nzGain(s, o, i, t) {
  if (!isNz(s) || !nzBoss(o) || o.inc || hasTok(o, 'nzri') || ((t || {}).nzU || {})[i]) return;
  tokGive(o, 'nzri');
  log(`${o.name}: Riled token gained`);
}
/* Hack and Klobber count as Fight actions: no more than two of them together in an activation */
const nzFt = a => a.acts.filter(x => /^(fgt|ua:nzhk|ua:nzkb)$/.test(x[0])).length;
const nzSucc = () => {
  const A = atkEval();
  return A ? A.C + A.N : 0;
};
/* Orks Is Never Beaten: dice retained without rolling, and a fail that Punishing has saved */
let nzBusy = 0; // working out the attack dice asks for all rules again, this one included
function nzNever() {
  if (nzBusy) return {};
  nzBusy = 1;
  try {
    const A = atkEval(),
      R = D().res;
    if (!A) return {};
    const n = R.a.filter(x => x.auto).length,
      p = rl(D().aw, 'pun') && A.C > 0 && failVals(0).length > 0;
    return Object.assign({}, n ? { as1: 1, asn: n } : {}, p ? { n3: 'any' } : {});
  } finally {
    nzBusy = 0;
  }
}

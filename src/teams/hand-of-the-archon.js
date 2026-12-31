/* teams/hand-of-the-archon: Hand of the Archon: datacards, ploys, equipment; Pain tokens and invigorations, Combat Drugs, Poison, Devious Scheme, Cunning */
addTeam('hand-of-the-archon', {
  ctl: [{ n: 'Brutal Display', foeTok: 'habd', zero: 1 }],
  brief: 1,
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Cruel Drukhari raiders. Injuring and killing enemies gives them Pain tokens, which they spend on wounds, AP, dashes and re-rolls.',
    size: 9,
    sel: '1 Archsybarite and 8 others: each one of the list once, any number of Agents. No more than two darklight weapons (blast pistol, blaster, dark lance).',
    loMax: [[['Blast pistol', 'Blaster', 'Dark lance'], 2, 'no more than two darklight weapons (blast pistol, blaster, dark lance)']],
    ops: [
      {
        k: 'haar', n: 'Kabalite Archsybarite', apl: 2, mv: 7, sv: 4, w: 9, base: 25, lead: 1, must: 1, lo: [[['Blast pistol'], ['Venom blade']], [['Splinter pistol'], ['Venom blade', 'Agoniser', 'Power weapon']], [['Splinter rifle'], ['Array of blades']]], wp: [['Blast pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing 2'], ['Splinter pistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'], ['Splinter rifle', 'R', 4, 3, 2, 4, 'Lethal 5+'], ['Agoniser', 'M', 4, 3, 3, 5, 'Brutal, Lethal 5+, Shock'], ['Array of blades', 'M', 3, 3, 3, 4, ''], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'], ['Venom blade', 'M', 4, 3, 4, 5, 'Lethal 4+']],
        ab: [
          ['Cunning', 'You gain 1CP in the Gambit step if you pass at your first opportunity while it is in the killzone. Gambits of the mission pack do not count for this.'],
          ['Torturous Vision', 'Once in each of its activations, if it has no Pain token when it selects the enemy operative for Shoot or Fight, it gains one.'],
        ],
      },
      { k: 'haag', n: 'Kabalite Agent', apl: 2, mv: 7, sv: 4, w: 8, base: 25, multi: 1, wp: [['Splinter rifle', 'R', 4, 3, 2, 4, 'Lethal 5+'], ['Array of blades', 'M', 3, 3, 3, 4, '']], ab: [['Sadistic Competition', 'Once per Turning Point, when one of your operatives gains a Pain token, an Agent without one can gain one, too.']] },
      {
        k: 'hadu', n: 'Kabalite Crimson Duellist', apl: 2, mv: 7, sv: 4, w: 8, base: 25, wp: [['Splinter pistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'], ['Razorflail', 'M', 4, 2, 4, 5, 'Brutal, Tangle']],
        ab: [
          ['Brutal Display', 'Once per Turning Point, when it incapacitates an enemy operative within its control range: another enemy operative visible to and within 6" of either of them cannot control markers or perform Pick Up Marker and mission actions until the next Turning Point.'],
          ['Crimson Duellist', 'It can perform two Fight actions in its activation.'],
        ],
      },
      {
        k: 'hady', n: 'Kabalite Disciple of Yaelindra', apl: 2, mv: 7, sv: 4, w: 8, base: 25, wp: [['Stinger pistol', 'R', 4, 3, 3, 5, 'Range 8", Lethal 5+, Stinger'], ['Array of blades', 'M', 3, 3, 3, 4, '']],
        ab: [['Torment Grenade (1AP)', 'An enemy operative visible to and within 6" of it and each other operative within 1" of that one roll a D6, +1 with a Save stat of 4+ or worse. On a 3+ it suffers D3 damage and gains a Poison token. An operative with this token suffers D3 damage whenever it is activated. Not within enemy control range.']],
      },
      {
        k: 'hael', n: 'Kabalite Elixicant', apl: 2, mv: 7, sv: 4, w: 8, base: 25, wp: [['Splinter rifle', 'R', 4, 3, 2, 4, 'Lethal 5+'], ['Stim-needler', 'R', 4, 3, 0, 0, 'Range 3", Lethal 3+, Stun'], ['Array of blades', 'M', 3, 3, 3, 4, '']],
        ab: [
          ['Combat Drugs', 'When it is selected for the battle, all your operatives have one of three drugs. Painbringer: each attack dice that inflicts 3 or more damage inflicts 1 less on a D6 of 6. Adrenalight: in each Ready step one operative with this drug gains a Pain token. Hypex: being injured does not change the Move stat.'],
          ['Administer Drug (1AP)', 'One of your operatives visible to and within 3" of it regains up to 2D3 lost wounds, or gets another Combat Drug for the battle. Not within enemy control range.'],
        ],
      },
      {
        k: 'hafl', n: 'Kabalite Flayer', apl: 2, mv: 7, sv: 4, w: 8, base: 25, wp: [['Pain sculptors', 'M', 4, 3, 4, 5, 'Ceaseless, Flay']],
        ab: [['Insensible to Pain', 'Each attack dice that would inflict 3 or more damage on it inflicts 1 less.']],
      },
      { k: 'hagu', n: 'Kabalite Gunner', apl: 2, mv: 7, sv: 4, w: 8, base: 25, lo: [[['Blaster', 'Shredder'], ['Array of blades']]], wp: [['Blaster', 'R', 4, 3, 4, 5, 'Piercing 2'], ['Shredder', 'R', 4, 3, 4, 5, 'Rending, Torrent 2"'], ['Array of blades', 'M', 3, 3, 3, 4, '']] },
      { k: 'hahg', n: 'Kabalite Heavy Gunner', apl: 2, mv: 7, sv: 4, w: 8, base: 25, lo: [[['Dark lance', 'Splinter cannon'], ['Array of blades']]], wp: [['Dark lance', 'R', 4, 3, 6, 7, 'Heavy (Dash only), Piercing 2'], ['Splinter cannon (focused)', 'R', 5, 3, 3, 5, 'Heavy (Dash only), Lethal 5+'], ['Splinter cannon (sweeping)', 'R', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Torrent 1"'], ['Array of blades', 'M', 3, 3, 3, 4, '']] },
      {
        k: 'hask', n: 'Kabalite Skysplinter Assassin', apl: 2, mv: 7, sv: 4, w: 8, base: 25, wp: [['Razorwing', 'R', 4, 4, 1, 2, 'Saturate, Seek, Silent'], ['Shardcarbine', 'R', 4, 2, 2, 2, 'Devastating 2, Lethal 5+'], ['Array of blades', 'M', 3, 3, 3, 4, '']],
        ab: [
          ['Merciless Hunter', 'It can perform two Shoot actions in its activation if it does not perform Mark, exactly one of them with the razorwing.'],
          ['Omen', 'Select an enemy operative or another operative of yours together with the equipment. The enemy operative has to re-roll its attack and defence dice results of 6. Your operative can re-roll its attack and defence dice results of 1.'],
          ['Mark (1AP)', 'One enemy operative visible to it: until the end of the Turning Point its ranged weapons have Seek Light against that operative, which cannot be obscured. Not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Power From Pain', 'After an action of your operative in which an enemy operative was injured or incapacitated, it gains a Pain token (two if the incapacitated one has a Wounds stat of 12 or more). Tokens are spent on invigorations: one per activation or counteraction, and Stimulated Senses once in addition.'],
      ['Dark Animus', 'Invigoration, in its activation before or after an action: +1 APL until the start of its next activation.'],
      ['Accelerated Rejuvenation', 'Invigoration, in its activation or counteraction before or after an action: it regains up to D3+1 lost wounds.'],
      ['Vitalised Surge', 'Invigoration, after it has incapacitated an enemy operative: an immediate free Dash, even if another action prevents it.'],
      ['Stimulated Senses', 'Invigoration, after rolling its attack or defence dice: re-roll any of the dice with one result, for example all 2s. Possible in addition to another invigoration.'],
      ['Rifles', 'Splinter rifles have Accurate 1 in an activation in which the operative has not performed Charge, Fall Back or Reposition before.'],
    ],
    ploys: [
      ['Blade Artists', 'S', 'Melee weapons of your operatives have Rending.'],
      ['From Darkness, Death', 'S', 'When you activate an operative you can select an enemy operative for which it is no valid target. The first time it shoots at or fights that one in this activation, one normal success becomes a critical one.'],
      ['Merciless Sadists', 'S', 'When your operative shoots at or fights an enemy operative that was wounded at the start of the action, its weapons have Balanced.'],
      ['Denizens of Night', 'S', 'When your operative is shot at more than 2" away from enemy operatives, with Heavy or Light terrain intervening or with its base partly underneath Vantage terrain, you can re-roll one defence dice.'],
      ['Cruel Deception', 'F', 'Fall Back costs it 1 less AP in this activation.', 'In the activation of one of your operatives, before or after an action.'],
      ['Heinous Arrogance', 'F', 'You skip that activation.', 'When it is your turn to activate an operative.'],
      ['Devious Scheme', 'F', 'The next time your opponent uses that ploy it costs 1 additional CP. You cannot use Devious Scheme again before that has happened.', 'After your opponent has used a Firefight Ploy that did not cost 0CP.'],
      ['Prey On the Wounded', 'F', 'Re-roll any of your attack dice.', 'After rolling your attack dice against an enemy operative that was wounded at the start of the action (not when retaliating).'],
    ],
    eq: [
      ['Chain Snare', 'When an enemy operative would perform Fall Back within control range of your operative, and no other enemy operative is there: roll 2D6 (one if it has the higher Wounds stat). With a 4+ it cannot do so in this activation, no AP are spent, and this rule is used up for the Turning Point.'],
      ['Toxin Coating', 'Twice per Turning Point, when one of your operatives fights or retaliates: its melee weapon has Lethal 5+.'],
      ['Wicked Blades', 'Arrays of blades have +1 Atk.'],
      ['Refined Poison', 'Twice per Turning Point, for one Shoot action with a shardcarbine, splinter cannon, splinter pistol, splinter rifle or stinger pistol: +1 Normal Dmg.'],
    ],
  },
  tokens: [
    { k: 'hapt', n: 'Pain', t: 'Spent on invigorations: +1 APL, wounds, a free Dash or re-rolls.', sym: 'drop', col: '#ff5d8f', on: 'own', c: 'A', lv: ['none', '1', '2', '3', '4', '5', '6', '7', '8'], start: 0 },
    { k: 'hada', n: 'Dark Animus', t: '+1 APL until the start of its next activation.', sym: 'star', col: '#ffb13d', on: 'own', c: 'A' },
    { k: 'hadr', n: 'Combat Drug', t: 'The Elixicant has given it another Combat Drug.', sym: 'D', col: '#9be36b', on: 'own', c: 'A', ab: 1, get: (s, o) => (o.haD ? 1 : 0) },
    { k: 'haof', n: 'Omen', t: 'It can re-roll its attack and defence dice results of 1.', sym: 'wing', col: '#8fd0ff', on: 'own', c: 'A', ab: 1 },
    { k: 'haom', n: 'Omen', t: 'It has to re-roll its attack and defence dice results of 6.', sym: 'wing', col: '#8fd0ff', on: 'foe', bad: 1, c: 'A', ab: 1 },
    { k: 'habd', n: 'Brutal Display', t: 'It cannot control markers or perform Pick Up Marker and mission actions in this Turning Point.', sym: 'mine', col: '#ff7a5c', on: 'foe', bad: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'hapo', n: 'Poison', t: 'It suffers D3 damage whenever it is activated.', sym: 'poison', col: '#7fe05a', on: 'foe', bad: 1, c: 'A', ab: 1 },
    { k: 'hapi', n: 'Poison', t: 'It suffers D3 damage whenever it is activated.', sym: 'poison', col: '#7fe05a', on: 'own', bad: 1, c: 'A', ab: 1 },
    { k: 'hamk', n: 'Mark', t: 'The Skysplinter Assassin has Seek Light against it, and it cannot be obscured.', sym: 'aim', col: '#7fd6ff', on: 'foe', bad: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'hasc', n: 'Sadistic Competition', t: 'Used in this Turning Point.', sym: 'skull', col: '#ff5d8f', on: 'own', used: 1, c: 'A', ab: 1, get: (s, o) => (onceTP(s, 'hasc') === g().tp && opTpl(s, 'haag') === o ? 1 : 0) },
  ],
  MOM: {
    'Cruel Deception': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Heinous Arrogance': { at: 'pick' },
    'Devious Scheme': { at: 'any', if: s => ((g().haN || [])[s] ? 'Only when its effect has ended' : haLast(s) ? '' : 'After your opponent has used a Firefight Ploy that did not cost 0CP') },
    'Prey On the Wounded': { at: 'roll', by: 'a', if: () => ((dOp(1) || {}).w < (dOp(1) || {}).mw ? '' : 'Only against a wounded enemy operative') },
  },
  RRPLOY: { 'Prey On the Wounded': ['hapw', 'hand-of-the-archon', () => !!dOp(1) && dOp(1).w < dOp(1).mw] },
  XR: {
    Tangle: 'Each of its blocks can block two unresolved successes.',
    Stinger: 'When it incapacitates an enemy operative, each other operative visible to and within 2" of that one suffers D3 damage. An operative that is incapacitated by this causes it again.',
    Flay: 'The first time it strikes with a critical success in a fight, one of your operatives within 6" gains a Pain token.',
  },
  UACT: { hady: [['hatg', 'Torment Grenade']], hael: [['haad', 'Administer Drug'], ['haan', 'Administer Drug: another drug']], hask: [['hamr', 'Mark']] },
  UTX: { haan: 'One of your operatives visible to and within 3" of it gets another Combat Drug for the battle.', haad: 'One of your operatives visible to and within 3" of it regains up to 2D3 lost wounds.' },
  UAX: {
    hatg: { do: (a, o) => (harmAsk('hatg', a.s, o), '') },
    haad: { why: a => (didAct(a, 'ua:haan') ? 'only once in an activation' : ''), to: a => ownOps(a.s).filter(x => x.w < x.mw), do: (a, o, x) => (d3Add(a, { k: 'haad', d: 3, n: 2, id: x.id, lab: `Administer Drug: 2D3 for ${x.name}` }), x.name) },
    haan: { why: a => (didAct(a, 'ua:haad') ? 'only once in an activation' : ''), do: a => (opsAsk(a.s, 'Administer Drug', { max: 1 }), '') },
    hamr: Object.assign(markUa('hamk', 'Seek Light against it, it cannot be obscured', null), { why: a => (a.acts.filter(x => x[0] === 'sht').length > 1 ? 'not after two Shoot actions' : '') }),
  },
  LASTACT: { 'Vitalised Surge': { team: 'hand-of-the-archon', ploy: 1, live: 1, only: ['dash'], no: [], t: () => 'one free Dash.' } },
  HARM: {
    hatg: { n: 'Torment Grenade', i: 'ta|hand-of-the-archon|hady|0', t: 'The selected enemy operative and each other operative within 1" of it take a poison test: 3+ on the D6, +1 with a Save stat of 4+ or worse.', who: 'all', many: 1, d: 6, act: 1, hit: (p, s, o, r) => (r + (haSv(s, o) >= 4 ? 1 : 0) < 3 ? 'no effect' : (harmAsk('hapt', p.s, opAt(p.s, p.op), { c: [s, o.id], fix: 1 }), 'poisoned')) },
    hapt: { n: 'Torment Grenade', i: 'ta|hand-of-the-archon|hady|0', t: 'It suffers D3 damage and gains a Poison token.', who: 'all', d: 3, hit: (p, s, o, r) => { const w0 = o.w; tokGive(o, s === p.s ? 'hapi' : 'hapo'); const t = harmDo(p, s, o, r); haHurt(p.s, opAt(p.s, p.op), s, o, w0); return t; } },
    hapd: { n: 'Poison', i: 'ta|hand-of-the-archon|hady|0', t: 'It has a Poison token: D3 damage when it is activated.', who: 'all', d: 3 },
    hast: { n: 'Stinger', i: 'ta|hand-of-the-archon|hady|0', t: 'Each other operative visible to and within 2" of the incapacitated one suffers D3 damage.', who: 'all', many: 1, d: 3, hit: (p, s, o, r) => { const w0 = o.w, t = harmDo(p, s, o, r); haHurt(p.s, opAt(p.s, p.op), s, o, w0); return t + (o.inc ? ': its neighbours within 2" suffer it, too' : ''); } },
  },
  OPSQ: {
    'Sadistic Competition': { t: 'Which Agent without a Pain token gains one?', max: 1, if: (s, o) => o.tpl === 'haag' && !haP(o), do: (s, o) => (onceDo(s, 'hasc'), tokOn(o, 'hapt', '1 Pain token')) },
    'Brutal Display': { t: 'Another enemy operative visible to and within 6" of the Crimson Duellist or of the incapacitated one:', who: 'foe', max: 1, do: (s, o) => (onceDo(s, 'habd'), tokOn(o, 'habd', 'no markers and mission actions in this Turning Point')) },
    Flay: { t: 'Which of your operatives within 6" of the Flayer gains a Pain token?', max: 1, do: (s, o) => haGain(s, o, 1) },
    Adrenalight: { t: 'Which operative with this Combat Drug gains a Pain token?', max: 1, if: (s, o) => haDrug(s, o) === 'Adrenalight', do: (s, o) => haGain(s, o, 1) },
    Omen: { t: 'Which enemy operative or other operative of yours was selected together with the equipment?', who: 'any', max: 1, if: (s, o) => o.tpl !== 'hask' || !g().ops[s].includes(o), do: (s, o) => (g().ops[s].includes(o) ? tokOn(o, 'haof', 'it can re-roll its results of 1') : tokOn(o, 'haom', 'it has to re-roll its results of 6')) },
    'Administer Drug': { t: 'Which operative visible to and within 3" of the Elixicant gets another Combat Drug?', max: 1, opts: (s, o) => HADR.filter(x => x !== haDrug(s, o)).map(x => [x, x]), do: (s, o, p, v) => ((o.haD = v), v) },
  },
  rules: [
    { n: 'Rifles', m: 's', r: 'a', wp: '^splinter rifle', if: rifleOk, fx: { wr: { acc: 1 } } },
    { n: 'Blade Artists', m: 'f', r: 'ad', ploy: 1, fx: { wr: { ren: 1 } } },
    { n: 'From Darkness, Death', k: 'hafd', m: 'sf', r: 'a', ploy: 1, act: 1, per: 'act', ask: 'you selected this enemy operative when this activation began (your operative was no valid target for it)', fx: { n2c: 1 } },
    { n: 'Merciless Sadists', m: 'sf', r: 'a', ploy: 1, if: c => !!c.x && c.x.w < c.x.mw, fx: { wr: { bal: 1 } } },
    { n: 'Denizens of Night', m: 's', r: 'd', ploy: 1, ask: 'it is more than 2" from enemy operatives, and Heavy or Light terrain is intervening or its base is partly underneath Vantage terrain', fx: { rr: ['hadn', 'one'] } },
    { n: 'Toxin Coating', key: 'hatc', k: 'hatc', m: 'f', r: 'ad', eq: 1, per: 'tp', x: 2, if: c => !(c.w.r.leth && c.w.r.leth <= 5), ask: c => `use it for this fight (${2 - tpN(c.s, 'hatc')} left in this Turning Point)`, fx: { wr: { leth: 5 } } },
    { n: 'Wicked Blades', m: 'f', r: 'ad', eq: 1, wp: '^array of blades', fx: { atk: 1 } },
    { n: 'Refined Poison', key: 'harp', k: 'harp', m: 's', r: 'a', eq: 1, per: 'tp', x: 2, wp: '^(shardcarbine|splinter (cannon|pistol|rifle)|stinger pistol)', ask: c => `use it for this action (${2 - tpN(c.s, 'harp')} left in this Turning Point)`, fx: { dmg: [1, 0] } },
    { n: 'Tangle', m: 'f', r: 'ad', op: ['hadu'], wp: '^razorflail', fx: { bl2: 1 } },
    { n: 'Insensible to Pain', m: 'sf', r: 'ad', op: ['hafl'], fx: { less: [3, 1, 1] } },
    { n: 'Combat Drugs', m: 'sf', r: 'ad', if: c => haDrug(c.s, c.o) === 'Painbringer', fx: { drn: ['Painbringer', 3, 6] } },
    { n: 'Omen', key: 'haom', m: 's', r: 'a', if: c => hasTok(c.x, 'haom'), fx: { f6d: 1 } },
    { n: 'Omen', key: 'haom', m: 's', r: 'd', if: c => hasTok(c.x, 'haom'), fx: { f6: 1 } },
    { n: 'Omen', key: 'haom', m: 'f', r: 'ad', if: c => hasTok(c.x, 'haom'), fx: { f6: 1 } },
    { n: 'Mark', m: 's', r: 'a', op: ['hask'], if: c => hasTok(c.x, 'hamk'), fx: { wr: { seekl: 1 }, noobd: 1 } },
  ],
  btns: [
    { k: 'hada', n: 'Dark Animus', if: (a, o, s) => haInv(a, o, s) && ownAct(a) && !hasTok(o, 'hada'), lab: 'Dark Animus: +1 APL until its next activation (1 Pain token)', do: (a, o, v, s) => (haPay(a, o, s), tokOn(o, 'hada', '+1 APL')) },
    { k: 'haar', n: 'Accelerated Rejuvenation', if: (a, o, s) => haInv(a, o, s) && o.w < o.mw, lab: 'Accelerated Rejuvenation: D3+1 wounds (1 Pain token)', die: 3, do: (a, o, v, s, r) => (haPay(a, o, s), `${heal(o, r + 1)} wounds regained`) },
    { k: 'havs', n: 'Vitalised Surge', if: (a, o, s) => haInv(a, o, s) && a.haK === o.id, lab: 'Vitalised Surge: free Dash (1 Pain token)', do: (a, o, v, s) => (haPay(a, o, s), delete a.haK, freeAct(a, 'dash', 'Vitalised Surge'), '') },
    { k: 'havr', n: 'Vitalised Surge', foe: 1, if: (a, o, s) => !a.atk && !a.int && !!haRet(a, s), lab: 'Vitalised Surge: free Dash for the operative that has retaliated (1 Pain token)', do: (a, o, v, s) => { const x = haRet(a, s); haPay(a, x, s); delete a.haK; tmFree(s, x, 'Vitalised Surge', {}); return x.name; } },
    fbStop('hacs', 'Chain Snare', s => ownOps(s), (a, s) => { a.haFb = 1; onceDo(s, 'hacs'); }, { if: (a, s) => eqHas(s, 'Chain Snare') && onceTP(s, 'hacs') !== g().tp && !a.haFb }),
  ],
  hints: [
    { n: 'Merciless Hunter', op: ['hask'], if: a => ownAct(a) && !didAct(a, 'ua:hamr'), t: 'two Shoot actions, exactly one of them with the razorwing, if it does not perform Mark.' },
    { n: 'Hypex', if: (a, o) => haDrug(a.s, o) === 'Hypex' && o.w < o.mw / 2, t: 'being injured does not change its Move stat.' },
  ],
  hooks: {
    sel: i => (isT(i, 'hand-of-the-archon') && (S.cfg.p[i].roster || []).some(r => r.tpl === 'hael') ? ruleSel(HADR.map(x => [x, nib('Combat Drugs', i)]), (S.cfg.p[i].y || {}).hadr || HADR[0], `data-fr="y:hadr" data-i="${i}"`, 'Combat Drugs', nib('Combat Drugs', i)) : ''),
    ready: () =>
      [0, 1].filter(isHa).forEach(s => {
        if (g().tp === 1 && opTpl(s, 'hask')) opsAsk(s, 'Omen');
        if (ownOps(s).some(o => haDrug(s, o) === 'Adrenalight')) opsAsk(s, 'Adrenalight');
      }),
    gbPass: (s, first) => {
      if (!isHa(s) || !first || !opTpl(s, 'haar')) return;
      g().cp[s]++;
      log(`${pname(s)}: Cunning, 1CP gained`);
    },
    start: (a, o) => {
      if (ownAct(a)) tokGive(o, 'hada', 0);
      if (ownAct(a)) [0, 1].filter(isHa).forEach(s => hasTok(o, s === a.s ? 'hapi' : 'hapo') && !harmAsk('hapd', s, null, { c: [a.s, o.id], fix: 1 }));
    },
    apl: (a, o) => (hasTok(o, 'hada') ? [['F', 'Dark Animus', 1, 'until the start of its next activation']] : []),
    noMove: (s, o) => (isHa(s) && haDrug(s, o) === 'Hypex' ? 'Hypex' : ''),
    aim: a => {
      const o = actOp();
      if (!isHa(a.s) || !ownAct(a) || !o || o.tpl !== 'haar' || a.haTv || haP(o)) return;
      a.haTv = 1;
      log(`${o.name}: Torturous Vision, ${haGain(a.s, o, 1)}`);
    },
    shot: (att, o, as, ds, A, X) => {
      if (as !== ds && isHa(as) && att && isTeamOp(att) && X) haHurt(as, att, ds, o, o.w + (X.dmg || 0));
    },
    fought: (F, A0, D0) => {
      const d = D();
      if (isHa(d.as) && A0 && D0 && isTeamOp(A0)) haHurt(d.as, A0, d.ds, D0, D0.w + F.dmg[1]);
      [[A0, 0, d.as], [D0, 1, d.ds]].forEach(([o, i, s]) => o && isHa(s) && o.tpl === 'hafl' && F.log.some(l => l.s === i && l.k === 'c') && opsAsk(s, 'Flay'));
    },
    fired: (a, d, t) =>
      fgtKills(a, d, t).forEach(([s, o]) => {
        if (isHa(s) && o.tpl === 'hadu' && !o.inc && onceTP(s, 'habd') !== g().tp && foeOps(s).length) opsAsk(s, 'Brutal Display');
      }),
    inc: (s, o) => {
      const [f, x] = killer(s, o) || [],
        a = g().act;
      if (f == null || !isHa(f) || !x || !a) return;
      a.haK = x.id;
      if (D().mode === 'shoot' && /^stinger pistol/i.test(D().aw.n || '')) harmAsk('hast', f, x, { not: o.id });
    },
    did: (a, o, k) => void (k !== 'fgt' && k !== 'sht' ? delete a.haK : 0),
    twice: (a, o, k) => isHa(a.s) && ownAct(a) && ((k === 'fgt' && o.tpl === 'hadu') || (k === 'sht' && o.tpl === 'hask' && !didAct(a, 'ua:hamr'))),
    wpWhy: (a, o, x) => {
      if (o.tpl !== 'hask' || !ownAct(a)) return '';
      const L = a.acts.filter(y => y[0] === 'sht').slice(0, a.acts.some(y => y[0] === 'sht' && !y[6]) ? -1 : undefined),
        w = (L[0] || [])[6];
      return !w || w === x[0] || /^razorwing/i.test(w) !== /^razorwing/i.test(x[0]) ? '' : 'Merciless Hunter: exactly one of the two actions with the razorwing';
    },
    less: (a, o, k, c) => (k === 'fb' && isHa(a.s) && fpOn(a, 'Cruel Deception') ? [Math.max(0, c - 1)] : null),
    actWhy: (a, o, k) => (k === 'fb' && a.haFb ? 'Chain Snare' : hasTok(o, 'habd') && MISO.test(k) ? 'Brutal Display' : ''),
    reroll: (grp, add, side, s, o) => {
      const a = g() && g().act;
      if (FRM || !a || !o || !isHa(s) || !isTeamOp(o)) return;
      if ((haP(o) && !(a.haS || [])[s]) || ((D().res || {}).ru || {})[grp + ':hass']) add('hass', 'Stimulated Senses', 'val', 'Costs 1 Pain token: any dice of one result.');
      if (hasTok(o, 'haof')) add('haof', 'Omen', 'val', 'Any dice results of 1.', { v: 1 });
    },
    rrDone: (k, grp, s, o) => {
      const a = g() && g().act;
      if (k !== 'hass' || !a || !o || (a.haS || [])[s]) return;
      a.haS = (a.haS || [0, 0]).slice();
      a.haS[s] = 1;
      tokGive(o, 'hapt', haP(o) - 1);
    },
    d3: d3Hook({ haad: (a, x, r) => `Administer Drug: ${x.name} regains ${heal(x, r)} wounds` }),
    ploy: (s, n, back) => {
      const G = g();
      if (!isHa(s)) return;
      if (n === 'Heinous Arrogance') back ? (G.turn = s) : passTurn(s);
      if (n === 'Devious Scheme') {
        G.haN = (G.haN || [0, 0]).slice();
        G.haN[s] = back ? 0 : haLast(s);
      }
    },
    paid: (s, x, cp, back) => {
      const G = g(),
        f = 1 - s;
      if (x.t !== 'F' || !isHa(f)) return;
      G.haL = (G.haL || [0, 0]).slice();
      G.haN = (G.haN || [0, 0]).slice();
      if (back) {
        if (G.haU && G.haU[0] === x.n) G.haN[f] = x.n;
        G.haL[f] = 0;
      } else {
        G.haU = G.haN[f] === x.n ? [x.n] : null;
        if (G.haU) G.haN[f] = 0;
        G.haL[f] = cp > 0 ? [G.tp, x.n] : 0;
      }
    },
    ployUp: (s, x) => (isHa(1 - s) && (g().haN || [])[1 - s] === x.n ? 1 : 0),
  },
});
/* ================= CODE ================= */
/* o.tok.hapt = number of Pain tokens;   a.haG = [number of the action, tokens gained by it];   a.haI[s], a.haS[s] = invigoration, Stimulated Senses used in this activation;   a.haK = id of the operative that has just incapacitated an enemy;
   o.haD = Combat Drug given by the Elixicant;   G.haL[s] = [Turning Point, name] of the last Firefight Ploy of the opponent;   G.haN[s] = name of the ploy that costs 1 more after Devious Scheme (G.haU = it has just been paid) */
const isHa = s => isT(s, 'hand-of-the-archon') && !gbNpo(s);
const HADR = ['Painbringer', 'Adrenalight', 'Hypex'];
const haP = o => +(((o || {}).tok || {}).hapt || 0);
const haSv = (s, o) => +String((tplOf(s, o) || {}).sv || o.sv || 4).replace(/\D/g, '') || 4;
const haLast = s => {
  const l = (g().haL || [])[s];
  return l && l[0] === g().tp ? l[1] : 0;
};
/* the Combat Drug of an operative; '' = the Elixicant was not selected */
function haDrug(s, o) {
  if (!g() || s > 1 || !isHa(s) || !o || !isTeamOp(o)) return '';
  return o.haD || (g().ops[s].some(x => x.tpl === 'hael') ? (S.cfg.p[s].y || {}).hadr || HADR[0] : '');
}
function haGain(s, o, n) {
  tokGive(o, 'hapt', Math.min(8, haP(o) + n));
  if (onceTP(s, 'hasc') !== g().tp && !(g().pend || []).some(p => p.key === 'Sadistic Competition') && ownOps(s).some(x => x.tpl === 'haag' && !haP(x))) opsAsk(s, 'Sadistic Competition');
  return `${n} Pain token${n > 1 ? 's' : ''}`;
}
/* an action of the operative o has inflicted damage on the enemy operative x, which had w0 wounds before: one token for each action, two if x is incapacitated and has 12 or more wounds */
function haHurt(s, o, f, x, w0) {
  const a = g().act;
  if (!a || !o || o.inc || f === s || a.id != o.id || a.s !== s) return;
  const v = x.inc || x.w <= 0 ? (x.mw >= 12 ? 2 : 1) : x.w < x.mw / 2 && w0 >= x.mw / 2 ? 1 : 0,
    n = a.acts.length,
    b = a.haG && a.haG[0] === n ? a.haG[1] : 0;
  if (v <= b) return;
  a.haG = [n, v];
  log(`${o.name}: Power From Pain, ${haGain(s, o, v - b)}`);
}
const haInv = (a, o, s) => isHa(s) && isTeamOp(o) && !a.atk && !a.int && haP(o) > 0 && !(a.haI || [])[s];
function haPay(a, o, s) {
  a.haI = (a.haI || [0, 0]).slice();
  a.haI[s] = 1;
  tokGive(o, 'hapt', haP(o) - 1);
}
/* the operative of player s that has incapacitated the active one while retaliating */
const haRet = (a, s) => {
  const x = a.haK && opAt(s, a.haK);
  return x && !x.inc && haP(x) > 0 && !(a.haI || [])[s] ? x : null;
};

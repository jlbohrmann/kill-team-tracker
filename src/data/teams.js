/* data/teams: Stored team data TD (operatives, weapons, ploys, equipment) and the weapon rule parser */
/* ================= TEAM DATA (Werte abgeglichen mit den offiziellen Team-Regeln von Warhammer Community, Stand Dez. 2026; Texte eigene Zusammenfassungen) ================= */
const PP = ['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'],
  PS = ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'];
const HBP = ['Heavy bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'],
  BP = ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'],
  FI = ['Fists', 'M', 4, 3, 3, 4, ''];
const ABR = ['Auto bolt rifle', 'R', 4, 3, 3, 4, 'Torrent 1"'],
  BR = ['Bolt rifle', 'R', 4, 3, 3, 4, 'Piercing Crits 1'],
  SBH = ['Stalker bolt rifle (heavy)', 'R', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'],
  SBM = ['Stalker bolt rifle (mobile)', 'R', 4, 3, 3, 4, ''];
const AP = ['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'],
  HF = ['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
  GB = ['Gun butt', 'M', 3, 4, 2, 3, ''],
  CS4 = ['Chainsword', 'M', 4, 4, 4, 5, ''];
const TD = {
  'angel-of-death': {
    upd: 'Aug. 2026',
    arch: ['Seek & Destroy', 'Security'],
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
        opt: 'Hand flamer or Heavy bolt pistol with Chainsword, Power fist, Power weapon or Thunder hammer; or Plasma pistol with Chainsword.',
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
        opt: 'Auxiliary grenade launcher plus Auto bolt rifle, Bolt rifle or Stalker bolt rifle.',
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
      { k: 'iw', n: 'Intercessor Warrior', apl: 3, mv: 6, sv: 3, w: 14, base: 32, multi: 1, wp: [ABR, BR, SBH, SBM, FI], ab: [] },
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
  'plague-marines': {
    upd: 'Oct. 2026',
    arch: ['Seek & Destroy', 'Security'],
    size: 6,
    def: { dr: 1 },
    tok: ['poison'],
    sel: '1 Plague Marine Champion and 5 different operatives from Bombardier, Fighter, Heavy Gunner, Icon Bearer, Malignant Plaguecaster, Warrior.',
    ops: [
      {
        k: 'champ',
        n: 'Plague Marine Champion',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        wp: [PP, PS, ['Plague sword', 'M', 5, 3, 4, 5, 'Severe, Poison, Toxic']],
        ab: [
          [
            "Grandfather's Blessing",
            'Whenever an enemy operative that has one of your Poison tokens loses one or more wounds within 7" of this operative, this operative regains up to the same number of lost wounds. No more than 3 per Turning Point, and only if this operative is not incapacitated.',
          ],
        ],
      },
      {
        k: 'bomb',
        n: 'Plague Marine Bombardier',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        gren: ['krak', 'f:Blight Grenades'],
        wp: [['Boltgun', 'R', 4, 3, 3, 4, ''], FI],
        ab: [['Grenadier', "This operative can use blight and krak grenades, even if you did not select them as equipment. Doing so doesn't count towards their limited uses. When it does, improve the Hit stat of that weapon by 1, and blight grenades have the Toxic weapon rule."]],
      },
      {
        k: 'fight',
        n: 'Plague Marine Fighter',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Flail of Corruption', 'M', 5, 3, 4, 5, 'Brutal, Severe, Shock, Poison']],
        ab: [['Flail (1AP)', 'Inflict D3+2 damage on each other operative (friendly ones too) visible to and within 2" of this operative; roll separately for each. If the D3 result is a 3 and it is an enemy operative, it also gains one of your Poison tokens. Counts as a Fight action. Not with a Conceal order.']],
      },
      {
        k: 'hg',
        n: 'Plague Marine Heavy Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Plague spewer', 'R', 5, 2, 3, 3, 'Range 7", Saturate, Severe, Torrent 2", Poison'], FI],
        ab: [],
      },
      {
        k: 'icon',
        n: 'Plague Marine Icon Bearer',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Plague knife', 'M', 5, 3, 3, 4, 'Severe, Poison']],
        ab: [
          ['Icon Bearer', 'When determining control of a marker, treat this operative\'s APL stat as 1 higher. This is not a change to its APL stat, so actual changes are added to it.'],
          ['Icon of Contagion', 'Whenever this operative is within your opponent\'s territory, the Contagion Strategy Ploy costs you 0CP.'],
        ],
      },
      {
        k: 'mp',
        n: 'Malignant Plaguecaster',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [
          ['Entropy', 'R', 4, 3, 3, 7, 'Psychic, Range 7", Saturate, Severe, Poison'],
          ['Plague wind', 'R', 6, 3, 2, 3, 'Psychic, Saturate, Severe, Torrent 1", Poison'],
          ['Corrupted staff', 'M', 4, 3, 3, 4, 'Psychic, Severe, Shock, Stun, Poison'],
        ],
        ab: [
          [
            'Poisonous Miasma (1AP)',
            'PSYCHIC. Select one enemy operative that is visible to and within 7" of this operative, or that is a valid target for it. It gains one of your Poison tokens; if it already has one, inflict 3 damage on it instead. Not while within control range of an enemy operative.',
          ],
          [
            'Putrescent Vitality (1AP)',
            'PSYCHIC. Select one friendly operative visible to and within 3" of this operative and roll 2D6. If the total is 7, it regains 7 lost wounds; otherwise it regains lost wounds equal to the highest D6. Once per Turning Point, not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'war',
        n: 'Plague Marine Warrior',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        def: { dcrit5: 1 },
        wp: [
          ['Boltgun', 'R', 4, 3, 3, 4, 'Toxic'],
          ['Plague knife', 'M', 4, 3, 3, 4, 'Severe, Poison'],
        ],
        ab: [['Repulsive Fortitude', 'Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.']],
      },
    ],
    fac: [
      [
        'Astartes',
        'During its activation, each friendly Plague Marine can perform either two Shoot actions or two Fight actions. With two Shoot actions, a bolt pistol, boltgun or PSYCHIC weapon must be selected for at least one of them. The same PSYCHIC ranged weapon cannot be selected more than once per activation. Each friendly Plague Marine can counteract regardless of its order.',
      ],
      ['Poison', 'If a weapon with Poison inflicts damage with any successes in the Resolve Attack Dice step, the target (excluding friendly Plague Marines) gains one of your Poison tokens if it doesn\'t already have one. Whenever an operative with one of your Poison tokens is activated, inflict 1 damage on it.'],
      ['Toxic', 'Whenever the operative uses this weapon against an enemy operative that had one of your Poison tokens at the start of the action, add 1 to both Dmg stats of the weapon.'],
      ['Disgustingly Resilient', 'Whenever an attack dice inflicts damage of 3 or more on a friendly Plague Marine, roll one D6: on a 4+, subtract 1 from that damage.'],
    ],
    ast: { one: '^(bolt pistol|boltgun)$|psychic', t: 'a bolt pistol, a boltgun or a PSYCHIC weapon', once: 'psychic' },
    ploys: [
      ['Contagion', 'S', 'Enemy operatives near poisoned enemies or Icon Bearers: reduced Move, worse Hit.'],
      ['Lumbering Death', 'S', 'Weapons gain Ceaseless if the operative has moved no more than 3".'],
      ['Cloud of Flies', 'S', 'Marker that makes shots from distance at Plague Marines obscured.'],
      ['Nurglings', 'S', "An enemy operative's APL −1 until its next activation."],
      ['Virulent Poison', 'F', 'An enemy operative near the active operative gains Poison.'],
      ['Sickening Resilience', 'F', 'Disgustingly Resilient reduces by 1 more (min. 2).'],
      ['Poisonous Demise', 'F', 'When incapacitated, nearby enemy operatives gain Poison or suffer damage.'],
      ['Curse of Rot', 'F', "In melee, the enemy's 3s inflict damage on it."],
    ],
    eq: [
      ['Plague Bells', 'Plague Marines ignore stat changes from being injured.'],
      ['Plague Rounds', 'Boltguns and Bolt pistols gain Poison and Severe.'],
      ['Blight Grenades', 'Twice per battle: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison.'],
      ['Poison Vents', 'Enemy operatives activated within 3" gain Poison on a 3 on a D3 (or suffer D3 damage).'],
    ],
    xw: { 'f:Blight Grenades': ['Blight grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Saturate, Severe, Poison'] },
  },
  goremonger: {
    upd: 'Oct. 2026',
    arch: ['Seek & Destroy', 'Recon'],
    size: 8,
    def: { cap8: 1 },
    gore: 1,
    sel: '1 Blood Herald and 7 from Aspirant, Bloodtaker, Impaler, Inciter, Skullclaimer, Stalker. Other than Aspirants, each only once.',
    ops: [
      {
        k: 'her',
        n: 'Blood Herald',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 11,
        base: 32,
        lead: 1,
        wp: [
          ['Icon of Khorne', 'R', 4, 2, 4, 4, 'Range 8", Saturate'],
          ['Chainblade', 'M', 4, 3, 4, 5, 'Rending'],
        ],
        ab: [
          ["Khorne's Favour", 'Once during each of this operative\'s activations, before or after it performs an action, if its Gore Tank is empty, you can increase it.'],
          ['Impending Apotheosis', 'Once per battle, when an attack dice inflicts Normal Dmg on this operative, you can ignore that damage.'],
        ],
      },
      {
        k: 'asp',
        n: 'Aspirant',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        multi: 1,
        wp: [AP, ['Chainglaive', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          [
            'Obsessive Bloodlust',
            'Once per Turning Point, when a friendly operative with this rule ends the Fight action and is no longer within control range of enemy operatives, it can immediately perform a free Charge action of no more than 2", even if it has already charged this activation. This doesn\'t prevent it from performing Charge, Dash or Reposition afterwards in that activation.',
          ],
        ],
      },
      {
        k: 'bt',
        n: 'Bloodtaker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Ritual blade', 'M', 4, 3, 3, 5, 'Ritual']],
        ab: [
          ['Ritual', 'Weapon rule of the ritual blade: the first time in each sequence that you inflict damage with it on an operative within this operative\'s control range, you can increase this operative\'s Gore Tank. This is in addition to the increase for incapacitating an operative.'],
          ['Transfusion Ritual (1AP)', 'Decrease this operative\'s Gore Tank to increase the Gore Tank of one other friendly Goremonger within 8" of it. Not while within control range of an enemy operative, and not if its Gore Tank is empty.'],
        ],
      },
      {
        k: 'imp',
        n: 'Impaler',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [
          AP,
          ['Fleshskewer (ranged)', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1, Stun, Drag'],
          ['Fleshskewer (stab)', 'M', 4, 3, 3, 4, ''],
        ],
        ab: [
          [
            'Drag',
            'Weapon rule of the ranged fleshskewer. At the start of the Resolve Attack Dice step, before inflicting damage, you can move the target up to x", where x is your number of unblocked successes multiplied by 2. It must end as close as possible to this operative for the distance you choose. Move in straight-line increments, each rounded up to the nearest inch; ignore vertical distance when it drops. Then you can discard any of your unblocked successes.',
          ],
          ['Gore-Fuel (1AP)', 'Decrease this operative\'s Gore Tank. Until it uses any profile of its fleshskewer, all profiles of it have the Severe weapon rule. Not while within control range of an enemy operative, and not if its Gore Tank is empty.'],
        ],
      },
      {
        k: 'inc',
        n: 'Inciter',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [
          ['Dual autopistols (focused)', 'R', 4, 3, 2, 2, 'Range 8", Ceaseless, Devastating 1, Rending'],
          ['Dual autopistols (point-blank)', 'M', 4, 3, 3, 4, 'Ceaseless, Rending'],
        ],
        ab: [
          ['Dash and Spray (1AP)', 'Perform a free Dash action and a free Shoot action, in any order. Only dual autopistols (focused) can be selected for that Shoot action. Not with a Conceal order and not while within control range of an enemy operative.'],
          ['Incite the Hunt', 'Whenever this operative incapacitates an enemy operative from more than 2" away, before that enemy operative is removed, you can increase the Gore Tank of one friendly Goremonger within 8" of it.'],
          ['Bleeding', 'Whenever this operative damages an enemy operative with either profile of its dual autopistols but doesn\'t incapacitate it, that enemy operative gains one of your Bleeding tokens. During a friendly Goremonger\'s activation or counteraction, before or after an action, if it is within 8" of an enemy operative with a Bleeding token, you can remove the token to increase that Goremonger\'s Gore Tank.'],
        ],
      },
      {
        k: 'sk',
        n: 'Skullclaimer',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Great chainaxe', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [
          ['Brutish', 'Whenever an attack dice would inflict Critical Dmg on this operative, you can choose for it to inflict Normal Dmg instead.'],
          ['Claim Skull', 'Once per Turning Point, if this operative incapacitates an enemy operative with its great chainaxe, you gain 1CP.'],
        ],
      },
      {
        k: 'st',
        n: 'Stalker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Pickrippers', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          ['Climbing Picks', 'Whenever this operative is climbing up, you can treat the vertical distance as 2", however far it actually climbs.'],
          ['Rooftop Stalker', 'This operative\'s melee weapons have Relentless in two cases: when it fights during an activation in which it dropped from Vantage terrain at least 2" higher than the killzone floor, or when it fights against an enemy operative that is on such Vantage terrain.'],
        ],
      },
    ],
    fac: [
      ['Runes of Khorne', 'Each friendly Goremonger cannot lose more than 8 wounds per Shoot action.'],
      [
        'Gore Tanks',
        'Each friendly Goremonger has a Gore Tank with three levels: full, half, empty. It starts the battle at half. Whenever a friendly Goremonger incapacitates an operative within its control range, or visible to and within 2" of it, you can increase its Gore Tank by one level. Whenever it uses a Sanguavitae rule, its Gore Tank decreases by one level.',
      ],
      [
        'Sanguavitae',
        'Each of these rules decreases the Gore Tank by one level. Rejuvenate: regain D3+1 lost wounds. Mania: +1 APL until the start of the next activation. Fury: two Fight actions this activation, the second one free. Rake: after its Charge move, inflict D3 damage on one enemy operative within control range. Surge: +1" Move for this Charge or Reposition. Rage: +1 Atk for melee weapons for this Fight action. The same rule no more than once and no more than two rules per activation or counteraction; not Mania and Fury in the same activation. Mania, Fury and Rake cannot be used when counteracting.',
      ],
    ],
    ploys: [
      ['Enhanced Violence', 'S', 'Melee weapons gain Balanced (half tank) or Relentless (full tank).'],
      ['Augmented Endurance', 'S', 'When being shot at, re-roll one (half) or any number (full) of defence dice.'],
      ['Gory Tenacity', 'S', 'Halve the first damage in melee (min. 2).'],
      ['Hunt for Blood', 'S', 'An operative with a Conceal order changes to Engage and performs a free Charge (max. 3").'],
      ['Unbridled Aggression', 'F', 'After a Charge, melee weapons gain Severe.'],
      ['Gorethirst', 'F', 'Counteract with an operative with a Conceal order (it becomes Engage; only Charge, Shoot or Fight).'],
      ['Destructive Demise', 'F', 'When incapacitated, inflict D3 (empty), D3+1 (half) or D3+2 (full) damage on a nearby enemy operative.'],
      ['Lacerate Flesh', 'F', 'With an empty tank: fill the tank, then at the end empty it or suffer D3 damage.'],
    ],
    eq: [
      [
        'Gory Totem',
        'Before the battle, place a Totem marker wholly within your territory (more than 2" from other markers, except the Cadaver). Enemy operatives within 3" of the marker cannot re-roll attack dice when shooting, fighting or retaliating.',
      ],
      [
        'Bloody Cadaver',
        'Before the battle, place a Cadaver marker wholly within your territory; Goremongers can pick it up. In the Ready step of each Strategy phase, the Gore Tank of the Goremonger controlling it increases (not while within control range of an enemy operative).',
      ],
      ['Chaos Sigil', "Once per Turning Point: a shooter's Piercing against Goremongers is worsened by 1.", { tp: 1 }],
      ['Wrist Chains', 'Once per Turning Point: use certain melee weapons to shoot at a range of 2".', { tp: 1, thr: ['Chainblade', 'Chainglaive', 'Great chainaxe', 'Pickrippers'] }],
    ],
  },
  sanctifiers: {
    upd: 'Feb. 2026',
    arch: ['Seek & Destroy', 'Security'],
    size: 11,
    tok: ['blaze'],
    sermon: 1,
    sel: '1 Confessor, 1 Cherub and 9 from Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary (2 slots), Persecutor, Preacher (up to 4), Reliquant, Salvationist. Other than Preachers, each only once; an option with Brazier of holy fire at most once.',
    ops: [
      {
        k: 'conf',
        n: 'Sanctifier Confessor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 10,
        base: 32,
        lead: 1,
        wp: [['Mace of Censure', 'M', 4, 3, 5, 5, 'Brutal, Shock']],
        ab: [
          ['Lead the Procession', 'From the second Turning Point, when this operative is the ORATOR and performs Charge, Fall Back or Reposition during its activation, before it moves you can note each other friendly Sanctifier that benefits from the SERMON and is visible to it (either way). After that action, each of them can immediately perform a free Charge, Fall Back or Reposition action of no more than 3", in an order of your choice. Each must end that move where it still benefits from the SERMON.'],
          [
            'Commanding Declamation',
            'Whenever an enemy operative visible to and within 6" of this operative would perform an action during its activation or counteraction, you can roll one D6. If the result is higher than its APL stat, it cannot perform that action during that activation or counteraction: the AP spent are not refunded, and a counteraction ends. After that success you cannot use this rule again during the battle.',
          ],
        ],
      },
      {
        k: 'cher',
        must: 1,
        n: 'Sanctifier Cherub',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 5,
        base: 25,
        solo: 1,
        wp: [['Incentiviser', 'M', 3, 5, 1, 3, 'Shock']],
        ab: [
          ['Cherub', 'When determining control of an objective marker, treat this operative\'s APL stat as 1 lower (this is not a change to its APL stat). While it has a Conceal order and is in cover, it cannot be selected as a valid target, whatever other rules say (e.g. Seek, Vantage), unless the shooter is within 2". It can only use the weapons on its datacard, and Incentivise is its only unique action.'],
          ['Fly', 'When this operative performs Charge, Fall Back or Reposition, you can remove it and set it up again instead of moving it: wholly within a horizontal distance equal to its Move stat from where it was (no additional 2" for a Charge), in a location it can be placed. Only a Charge may end within control range of an enemy operative.'],
          [
            'Incentivise (1AP)',
            'SUPPORT. Select one other friendly Sanctifier (excluding Confessor, Death Cult Assassin, Miraculist and ORATOR) visible to and within 2" of this operative. Until the end of that operative\'s next activation, add 1 to its APL stat. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'cfl',
        n: 'Sanctifier Conflagrator',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [
          ['Twin hand flamers (focused)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 2", Blaze'],
          ['Twin hand flamers (twin torrent)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 0", Twin Torrent, Blaze'],
          ['Gun butts', 'M', 4, 4, 2, 3, ''],
        ],
        ab: [
          [
            'Twin Torrent',
            'Select up to two different valid targets that are not within control range of friendly operatives and shoot both in turn (roll separately). Torrent 0": no secondary targets.',
          ],
          ['Sanctification Rack', 'This operative can perform the Sanctification Orb action (see faction equipment), even if you did not select it. Doing so doesn\'t count towards the limit of once per Turning Point.'],
        ],
      },
      {
        k: 'dca',
        n: 'Death Cult Assassin',
        apl: 3,
        mv: 6,
        sv: 5,
        w: 8,
        base: 25,
        wp: [
          ['Throwing knives', 'R', 4, 3, 2, 5, 'Range 6", Silent'],
          ['Ritual blades', 'M', 4, 2, 4, 6, ''],
        ],
        ab: [
          ['Bladed Stance', 'Whenever this operative is fighting or retaliating, you can resolve one of your successes before the normal order. That success must be used to block.'],
          ['Trained Assassin (1AP)', 'Changes its order. Not while within control range of an enemy operative.'],
        ],
      },
      {
        k: 'drill',
        n: 'Drill Abbot',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Great hammer', 'M', 4, 4, 4, 4, 'Brutal, Shock']],
        ab: [
          ['Schola Progenium Disciplinarian', 'Whenever a friendly Sanctifier is within 6" of this operative, you can ignore any changes to its stats from being injured (including its weapons\' stats).'],
          ['Null Skull', 'Whenever an enemy operative is within 4" of this operative, its APL stat cannot be added to: remove all positive changes to it.'],
        ],
      },
      {
        k: 'mira',
        n: 'Miraculist',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 7,
        base: 25,
        wp: [
          ['Holy light', 'R', 4, 2, 4, 3, 'Range 8", Devastating 3, Limited 1, Piercing 1, Saturate, Blaze'],
          ['Wreathe in fire', 'R', 4, 2, 4, 4, 'Blast 1", Limited 1, Wreathed, Blaze'],
          ['Burning hands', 'M', 1, 2, 7, 8, 'Brutal, Limited 1, Blaze'],
          ['Fists', 'M', 2, 5, 1, 2, ''],
        ],
        ab: [['Miracle', 'The first time this operative would be incapacitated during the battle, it is not: it has 1 wound remaining and cannot be incapacitated for the rest of the action. Discard all remaining attack dice (yours too, if it is fighting or retaliating). Then it can immediately perform a free Dash action, or a free Fall Back action of no more than 3".']],
      },
      {
        k: 'miss',
        n: 'Missionary',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 8,
        base: 25,
        slots: 2,
        opt: 'Ministorum flamer + Brazier; Ministorum flamer + Gun butt + Holy relic; Meltagun + Chainsword + Holy relic; Plasma gun + Chainsword + Brazier. Brazier only once per battle.',
        wp: [
          ['Brazier of holy fire', 'R', 4, 2, 4, 4, 'Range 4", Saturate, Torrent 1", Blaze'],
          ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
          ['Ministorum flamer', 'R', 4, 2, 4, 4, 'Range 8", Saturate, Torrent 2", Blaze'],
          ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'],
          ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
          ['Brazier of holy fire (melee)', 'M', 4, 4, 4, 4, 'Shock, Blaze'],
          CS4,
          GB,
        ],
        ab: [
          ['Holy Relic', 'If equipped with a holy relic, this operative always benefits from the SERMON.'],
          ['Spread the Word', 'Whenever this operative is more than 6" from other friendly operatives, its weapons have Severe.'],
        ],
      },
      {
        k: 'pers',
        n: 'Persecutor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [
          ['Hand flamer', 'R', 4, 3, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
          ['Eviscerator', 'M', 4, 4, 5, 6, 'Brutal'],
        ],
        ab: [
          ['Merciless Castigation', 'The first time this operative performs the Fight action during each of its activations, if neither it nor the enemy operative is incapacitated, it can immediately perform a free Fight action afterwards, only against the same enemy operative and only if that is still possible.'],
          ['Fanatical Retribution', 'If this operative is incapacitated during the Fight action, you can strike the enemy operative with one of your unresolved successes before this operative is removed.'],
        ],
      },
      {
        k: 'prea',
        n: 'Preacher',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        multi: 4,
        wp: [HF, CS4],
        ab: [['Defend the Faith', 'Whenever this operative controls an objective marker, it benefits from the SERMON.']],
      },
      {
        k: 'reli',
        n: 'Reliquant',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [HF, GB],
        ab: [
          ['Cult Icon', 'When determining control of a marker within 4" of this operative that at least one friendly Sanctifier contests, treat the total APL stat of the friendly Sanctifiers contesting it as 1 higher. This is not a change to an APL stat.'],
          [
            'Imperial Cult Devotion',
            'Once per Turning Point, when a ready friendly Sanctifier is incapacitated while visible to and within 6" of this operative, it can perform one free action (excluding Fight) before it is removed. You can change its order to do so.',
          ],
        ],
      },
      {
        k: 'salv',
        n: 'Salvationist',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Soulstave', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Conversion Field', 'Whenever an operative more than 6" from this operative is shooting a friendly Sanctifier within 6" of this operative, improve the Save stat of that Sanctifier by 1.'],
          ['Medikit (1AP)', 'Select one friendly Sanctifier within this operative\'s control range. It regains up to 2D3 lost wounds. Not while within control range of an enemy operative.'],
        ],
      },
    ],
    fac: [
      [
        'Blaze',
        'If a weapon with Blaze inflicts damage with any critical successes, the target gains one of your Blaze tokens if it doesn\'t already have one. Whenever an operative with a Blaze token is activated, inflict D3 damage on it. Then its controlling player selects one: roll one D6 and remove the token on a 3+; or subtract 1 from its APL stat until the end of that activation to remove the token.',
      ],
      [
        'Ministorum Sermon',
        'STRATEGIC GAMBIT. Select one friendly Sanctifier to be the ORATOR until you use this gambit again. If a friendly Confessor hasn\'t been incapacitated, you must select it. A friendly Sanctifier benefits from the SERMON whenever it is within 3" of the ORATOR (6" if the ORATOR is a Confessor). If it is activated there, it benefits until the end of that activation, even if it moves away. While it benefits, Normal and Critical Dmg of 4 or more inflicts 1 less damage on it.',
      ],
    ],
    ploys: [
      ['The Emperor Protects', 'S', 'Sermon operatives: re-roll any defence dice of one result.'],
      ['Fervent Brawl', 'S', 'Melee weapons gain Ceaseless for Sermon operatives.'],
      ['Zealous Persecution', 'S', 'Melee weapons gain Lethal 5+ after a Charge.'],
      ['Rally the Flock', 'S', 'Sermon operatives perform a free Dash or short Fall Back towards the ORATOR (not in TP1).'],
      ['Rosarius', 'F', 'Ignore the damage of one normal success against a Sanctifier.'],
      ['Ardent Eradication', 'F', 'Re-roll attack dice near an ORATOR.'],
      ['Redeemed Through Fire', 'F', 'When a Sanctifier with a Blaze weapon is incapacitated, nearby enemy operatives gain Blaze.'],
      ['Unwavering Devotion', 'F', 'Another Sanctifier takes the attack for the ORATOR or Miraculist.'],
    ],
    eq: [
      ['Sanctification Orbs', 'Once per Turning Point: throw an orb; nearby enemy operatives test for Doused tokens.', { tp: 1 }],
      ['Purity Seals', 'Once per Turning Point, when a friendly Sanctifier is shooting or fighting (not retaliating) and you roll two or more fails: discard one of them to retain another as a normal success.', { tp: 1 }],
      ['Ecclesiarchy Texts', "In each Strategy phase roll 3D6: if lower than the ORATOR's wounds, gain 1CP."],
      [
        'Imperial Cult Symbols',
        "Once per Turning Point: change one of a shooter's critical successes against a Sermon Sanctifier to a normal success.",
        { tp: 1 },
      ],
    ],
  },
};
const tdOf = s => {
  if (!S.cfg || !S.cfg.p[s]) return null;
  if (s == 1 && pve()) return null;
  return TD[S.cfg.p[s].team] || null;
};
const tplOf = (s, o) => {
  if (o && o.tpx) return o.tpx;
  if (o && o.card) return npoTpl(o.card);
  const t = tdOf(s);
  return t && o && o.tpl ? t.ops.find(x => x.k === o.tpl) : null;
};
function parseWR(str) {
  const r = {},
    x = [];
  (str || '')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .forEach(t => {
      let m;
      if ((m = t.match(/^Accurate (\d)/))) r.acc = +m[1];
      else if ((m = t.match(/^Lethal (\d)\+/))) r.leth = +m[1];
      else if ((m = t.match(/^Devastating (\d)/))) r.dev = +m[1];
      else if ((m = t.match(/^Piercing Crits (\d)/))) r.prcc = +m[1];
      else if ((m = t.match(/^Piercing (\d)/))) r.prc = +m[1];
      else if ((m = t.match(/^Limited (\d)/))) r.lim = +m[1];
      else if ((m = t.match(/^Torrent ([0-3])"/))) r.tor = m[1] + '"';
      else if ((m = t.match(/^Blast ([123])"/))) r.blast = m[1] + '"';
      else if (/^Heavy/.test(t)) r.heavy = 1;
      else {
        const map = {
          Balanced: 'bal',
          Ceaseless: 'cea',
          Relentless: 'rel',
          Punishing: 'pun',
          Rending: 'ren',
          Severe: 'sev',
          Saturate: 'sat',
          Seek: 'seek',
          'Seek Light': 'seekl',
          Brutal: 'bru',
          Shock: 'sho',
          Stun: 'stun',
          Hot: 'hot',
          Silent: 'sil',
        };
        if (map[t]) r[map[t]] = 1;
        else x.push(t);
      }
    });
  return { r, x };
}
function wpObj(w) {
  const p = parseWR(w[6]);
  return { n: w[0], atk: w[2], hit: w[3], nd: w[4], cd: w[5], r: p.r, x: p.x, hx: heavyOf(w[6]), thr: (w[7] || {}).thr };
}

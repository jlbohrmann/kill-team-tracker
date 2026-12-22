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
        lead: 1,
        wp: [PP, PS, ['Power fist', 'M', 5, 3, 5, 7, 'Brutal']],
        ab: [
          [
            'Heroic Leader',
            'Once per Turning Point, one of these: use a Firefight Ploy for 0CP if he is the specified operative (not Command Re-roll); use Combat Doctrine when activating an Angels of Death operative (pay CP as normal, not if already used this TP); or Adjust Doctrine for 0CP. The last two only if he is in the killzone and not within control range of an enemy operative.',
          ],
          ['Iron Halo', 'Once per battle, ignore the damage from one normal success.'],
        ],
      },
      {
        k: 'asg',
        n: 'Assault Intercessor Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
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
            'Once per battle each, while he is in the killzone: Combat Doctrine with Assault costs 0CP, and Combat Doctrine with Tactical costs 0CP.',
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
            'Once per battle each, while he is in the killzone: Combat Doctrine with Devastator costs 0CP, and Combat Doctrine with Tactical costs 0CP.',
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
        wp: [HBP, ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [['Grenadier', "Frag and krak grenades don't count towards their uses, and their Hit stat is improved by 1."]],
      },
      {
        k: 'aiw',
        n: 'Assault Intercessor Warrior',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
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
      { k: 'iw', n: 'Intercessor Warrior', apl: 3, mv: 6, sv: 3, w: 14, multi: 1, wp: [ABR, BR, SBH, SBM, FI], ab: [] },
      {
        k: 'es',
        n: 'Eliminator Sniper',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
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
            "When he is shot at, Saturate doesn't apply. He has the Stealthy Chapter Tactic; if you already selected Stealthy, he can use both options (retain two cover saves, one normal and one critical).",
          ],
          [
            'Optics (1AP)',
            'Until the start of his next activation, enemy operatives he shoots at are not obscured. Not while within control range of an enemy operative.',
          ],
        ],
      },
    ],
    fac: [
      [
        'Chapter Tactics',
        'Select a primary and a secondary Tactic, e.g. Aggressive (Rending in melee), Stealthy (extra cover save), Hardy (defence 5+ is a critical success), Sharpshooter (bolt weapons gain Accurate 1 and Severe).',
      ],
      [
        'Astartes',
        'Two Shoot or two Fight actions per activation. With two Shoot actions, at least one must use a bolt weapon; shooting a Bolt sniper rifle or Heavy bolter twice costs 1 additional AP for the second shot. Can counteract regardless of order.',
      ],
    ],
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
      ],
      ['Chapter Reliquaries', 'Wrath of Vengeance costs 0CP with an Engage order.'],
      [
        'Tilting Shields',
        'Once per Turning Point, when he fights or retaliates, after the enemy rolls their attack dice (before re-rolls): the enemy can only retain unmodified 6s as critical successes in this sequence (no Lethal, Rending or Severe).',
      ],
      ['Auspex', 'Once per Turning Point when shooting: enemy operatives within 8" are not obscured.'],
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
        lead: 1,
        wp: [PP, PS, ['Plague sword', 'M', 5, 3, 4, 5, 'Severe, Poison, Toxic']],
        ab: [
          [
            "Grandfather's Blessing",
            'Whenever an enemy operative with one of your Poison tokens within 7" of him loses wounds, he regains the same number (max. 3 per Turning Point, only while he is not incapacitated).',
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
        wp: [['Boltgun', 'R', 4, 3, 3, 4, ''], FI],
        ab: [['Grenadier', "Blight and krak grenades don't count towards their uses, Hit improved by 1, Blight gains Toxic."]],
      },
      {
        k: 'fight',
        n: 'Plague Marine Fighter',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [BP, ['Flail of Corruption', 'M', 5, 3, 4, 5, 'Brutal, Severe, Shock, Poison']],
        ab: [['Flail (1AP)', 'Damage to all other visible operatives within 2"; enemy operatives can gain Poison.']],
      },
      {
        k: 'hg',
        n: 'Plague Marine Heavy Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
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
        wp: [BP, ['Plague knife', 'M', 5, 3, 3, 4, 'Severe, Poison']],
        ab: [
          ['Icon Bearer', 'Counts as APL +1 when controlling markers.'],
          ['Icon of Contagion', 'Contagion costs 0CP in enemy territory.'],
        ],
      },
      {
        k: 'mp',
        n: 'Malignant Plaguecaster',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [
          ['Entropy', 'R', 4, 3, 3, 7, 'Psychic, Range 7", Saturate, Severe, Poison'],
          ['Plague wind', 'R', 6, 3, 2, 3, 'Psychic, Saturate, Severe, Torrent 1", Poison'],
          ['Corrupted staff', 'M', 4, 3, 3, 4, 'Psychic, Severe, Shock, Stun, Poison'],
        ],
        ab: [
          [
            'Poisonous Miasma (1AP)',
            'PSYCHIC. One enemy operative visible within 7" (or a valid target) gains Poison; if it already has one, it suffers 3 damage instead. Not while within control range of an enemy operative.',
          ],
          [
            'Putrescent Vitality (1AP)',
            'PSYCHIC. One friendly operative visible within 3": roll 2D6; on exactly 7 it regains 7 wounds, otherwise as many as the higher D6. Once per Turning Point, not while within control range of an enemy operative.',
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
        def: { dcrit5: 1 },
        wp: [
          ['Boltgun', 'R', 4, 3, 3, 4, 'Toxic'],
          ['Plague knife', 'M', 4, 3, 3, 4, 'Severe, Poison'],
        ],
        ab: [['Repulsive Fortitude', 'When being shot at, defence dice results of 5+ are critical successes.']],
      },
    ],
    fac: [
      [
        'Astartes',
        'Two Shoot or two Fight actions per activation. With two Shoot actions, at least one must use a Bolt pistol, Boltgun or a PSYCHIC weapon; the same PSYCHIC ranged weapon at most once per activation. Can counteract regardless of order.',
      ],
      ['Poison', 'An operative with a Poison token suffers 1 damage whenever it is activated.'],
      ['Toxic', '+1 to both Dmg stats against targets with your Poison token.'],
      ['Disgustingly Resilient', 'Whenever an attack dice would inflict 3+ damage, roll a D6: on a 4+, that damage is reduced by 1.'],
    ],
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
    xw: [['Blight grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Saturate, Severe, Poison, Limited 2']],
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
        lead: 1,
        wp: [
          ['Icon of Khorne', 'R', 4, 2, 4, 4, 'Range 8", Saturate'],
          ['Chainblade', 'M', 4, 3, 4, 5, 'Rending'],
        ],
        ab: [
          ["Khorne's Favour", 'Once per activation: if the Gore Tank is empty, increase the tank.'],
          ['Impending Apotheosis', 'Once per battle, ignore the damage from one normal success.'],
        ],
      },
      {
        k: 'asp',
        n: 'Aspirant',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        multi: 1,
        wp: [AP, ['Chainglaive', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          [
            'Obsessive Bloodlust',
            'Once per Turning Point after a fight with no enemy operatives within control range: free Charge (max. 2").',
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
        wp: [AP, ['Ritual blade', 'M', 4, 3, 3, 5, 'Ritual']],
        ab: [
          ['Ritual', 'Damage in melee can increase the Gore Tank.'],
          ['Transfusion Ritual (1AP)', 'Spend a Gore Tank level to increase that of a nearby Goremonger.'],
        ],
      },
      {
        k: 'imp',
        n: 'Impaler',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [
          AP,
          ['Fleshskewer (ranged)', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1, Stun, Drag'],
          ['Fleshskewer (stab)', 'M', 4, 3, 3, 4, ''],
        ],
        ab: [
          [
            'Drag',
            'At the start of the Resolve step (before damage): drag the target up to x" as close as possible to him, x = unblocked successes × 2, in straight increments. Then you can discard unblocked successes (inflict no damage).',
          ],
          ['Gore-Fuel (1AP)', 'Spend a Gore Tank level: Fleshskewer gains Severe until it is used.'],
        ],
      },
      {
        k: 'inc',
        n: 'Inciter',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [
          ['Dual autopistols (focused)', 'R', 4, 3, 2, 2, 'Range 8", Ceaseless, Devastating 1, Rending'],
          ['Dual autopistols (point-blank)', 'M', 4, 3, 3, 4, 'Ceaseless, Rending'],
        ],
        ab: [
          ['Dash and Spray (1AP)', 'Free Dash and free shot with the focused pistols.'],
          ['Incite the Hunt', 'After a kill at range, a nearby Goremonger can increase its Gore Tank.'],
          ['Bleeding', 'Damaged enemy operatives gain Bleeding tokens, which Goremongers use for their Gore Tank.'],
        ],
      },
      {
        k: 'sk',
        n: 'Skullclaimer',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [AP, ['Great chainaxe', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [
          ['Brutish', 'Can treat critical damage he suffers as normal damage.'],
          ['Claim Skull', 'Once per Turning Point: a kill with the Great chainaxe gains 1CP.'],
        ],
      },
      {
        k: 'st',
        n: 'Stalker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [AP, ['Pickrippers', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          ['Climbing Picks', 'When climbing, the height counts as 2".'],
          ['Rooftop Stalker', 'Melee weapons gain Relentless when he fights from Vantage terrain or against an enemy operative on it.'],
        ],
      },
    ],
    fac: [
      ['Runes of Khorne', 'Goremongers lose no more than 8 wounds per Shoot action.'],
      [
        'Gore Tanks',
        'Each operative has a tank (empty, half, full) and starts at half. It increases when nearby enemy operatives are incapacitated and decreases through Sanguavitae.',
      ],
      [
        'Sanguavitae',
        'For one tank level: Rejuvenate (regain D3+1 wounds), Mania (APL +1), Fury (second Fight for free), Rake (D3 damage after a Charge), Surge (+1" Move), Rage (+1 Atk in melee).',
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
      ['Chaos Sigil', "Once per Turning Point: a shooter's Piercing against Goremongers is worsened by 1."],
      ['Wrist Chains', 'Once per Turning Point: use certain melee weapons to shoot at a range of 2".'],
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
        lead: 1,
        wp: [['Mace of Censure', 'M', 4, 3, 5, 5, 'Brutal, Shock']],
        ab: [
          ['Lead the Procession', 'When he moves as the ORATOR, nearby Sermon operatives can also move.'],
          [
            'Commanding Declamation',
            'When an enemy operative visible within 6" would perform an action: roll a D6. If the result is higher than its APL, it cannot perform that action during this activation (the AP are lost, a counteract ends). Cannot be used again after the first success in this battle.',
          ],
        ],
      },
      {
        k: 'cher',
        n: 'Sanctifier Cherub',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 5,
        wp: [['Incentiviser', 'M', 3, 5, 1, 3, 'Shock']],
        ab: [
          ['Cherub', 'Counts as lower APL for markers; hard to hit in cover with a Conceal order.'],
          ['Fly', 'Can be freely relocated when performing Charge, Fall Back and Reposition.'],
          [
            'Incentivise (1AP)',
            'SUPPORT. Another Sanctifier visible within 2" (not Confessor, Death Cult Assassin, Miraculist or ORATOR) has APL +1 until the end of its next activation. Not while within control range of an enemy operative.',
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
          ['Sanctification Rack', 'Sanctification Orb with no limit per Turning Point.'],
        ],
      },
      {
        k: 'dca',
        n: 'Death Cult Assassin',
        apl: 3,
        mv: 6,
        sv: 5,
        w: 8,
        wp: [
          ['Throwing knives', 'R', 4, 3, 2, 5, 'Range 6", Silent'],
          ['Ritual blades', 'M', 4, 2, 4, 6, ''],
        ],
        ab: [
          ['Bladed Stance', 'Can resolve one success first and must use it to block.'],
          ['Trained Assassin (1AP)', 'Changes its order.'],
        ],
      },
      {
        k: 'drill',
        n: 'Drill Abbot',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [['Great hammer', 'M', 4, 4, 4, 4, 'Brutal, Shock']],
        ab: [
          ['Schola Progenium Disciplinarian', 'Nearby Sanctifiers ignore injury modifiers.'],
          ['Null Skull', 'Enemy operatives within 4" cannot have their APL increased.'],
        ],
      },
      {
        k: 'mira',
        n: 'Miraculist',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 7,
        wp: [
          ['Holy light', 'R', 4, 2, 4, 3, 'Range 8", Devastating 3, Limited 1, Piercing 1, Saturate, Blaze'],
          ['Wreathe in fire', 'R', 4, 2, 4, 4, 'Blast 1", Limited 1, Wreathed, Blaze'],
          ['Burning hands', 'M', 1, 2, 7, 8, 'Brutal, Limited 1, Blaze'],
          ['Fists', 'M', 2, 5, 1, 2, ''],
        ],
        ab: [['Miracle', 'Survives the first time it would be incapacitated with 1 wound and performs a free Dash or Fall Back.']],
      },
      {
        k: 'miss',
        n: 'Missionary',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 8,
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
          ['Holy Relic', 'Always benefits from the Sermon.'],
          ['Spread the Word', 'Weapons gain Severe if he is more than 6" from other friendly operatives.'],
        ],
      },
      {
        k: 'pers',
        n: 'Persecutor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [
          ['Hand flamer', 'R', 4, 3, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
          ['Eviscerator', 'M', 4, 4, 5, 6, 'Brutal'],
        ],
        ab: [
          ['Merciless Castigation', 'After the first Fight per activation, a free second Fight.'],
          ['Fanatical Retribution', 'If he is incapacitated in melee, he strikes back with his unresolved successes.'],
        ],
      },
      {
        k: 'prea',
        n: 'Preacher',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        multi: 4,
        wp: [HF, CS4],
        ab: [['Defend the Faith', 'Benefits from the Sermon while controlling a marker.']],
      },
      {
        k: 'reli',
        n: 'Reliquant',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [HF, GB],
        ab: [
          ['Cult Icon', 'Improves marker control nearby.'],
          [
            'Imperial Cult Devotion',
            'Once per Turning Point: a nearby incapacitated friendly operative performs a free action before being removed.',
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
        wp: [['Soulstave', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Conversion Field', 'Improves the save of nearby friendly operatives against shots from more than 6".'],
          ['Medikit (1AP)', 'Regain up to 2D3 wounds for one Sanctifier within control range.'],
        ],
      },
    ],
    fac: [
      [
        'Blaze',
        'Inflicting damage with a critical success gives the target a Blaze token. Whenever it is activated, it suffers D3 damage; then its controlling player chooses: roll a D6 and remove the token on a 3+, or APL −1 until the end of the activation to remove it.',
      ],
      [
        'Ministorum Sermon',
        'Strategic Gambit that selects an ORATOR. Sanctifiers within 3" (6" for the Confessor) suffer 1 less damage from attacks with a Dmg stat of 4+.',
      ],
    ],
    ploys: [
      ['The Emperor Protects', 'S', 'Sermon operatives: re-roll all defence dice of one result.'],
      ['Fervent Brawl', 'S', 'Melee weapons gain Ceaseless for Sermon operatives.'],
      ['Zealous Persecution', 'S', 'Melee weapons gain Lethal 5+ after a Charge.'],
      ['Rally the Flock', 'S', 'Sermon operatives perform a free Dash or short Fall Back towards the ORATOR (not in TP1).'],
      ['Rosarius', 'F', 'Ignore the damage of one normal success against a Sanctifier.'],
      ['Ardent Eradication', 'F', 'Re-roll attack dice near an ORATOR.'],
      ['Redeemed Through Fire', 'F', 'When a Sanctifier with a Blaze weapon is incapacitated, nearby enemy operatives gain Blaze.'],
      ['Unwavering Devotion', 'F', 'Another Sanctifier takes the attack for the ORATOR or Miraculist.'],
    ],
    eq: [
      ['Sanctification Orbs', 'Once per Turning Point: throw an orb; nearby enemy operatives test for Doused tokens.'],
      ['Purity Seals', 'Once per Turning Point: treat one fail when shooting or fighting as a normal success.'],
      ['Ecclesiarchy Texts', "In each Strategy phase roll 3D6: if lower than the ORATOR's wounds, gain 1CP."],
      [
        'Imperial Cult Symbols',
        "Once per Turning Point: change one of a shooter's critical successes against a Sermon Sanctifier to a normal success.",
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
      else if ((m = t.match(/^Torrent ([123])"/))) r.tor = m[1] + '"';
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
  return { n: w[0], atk: w[2], hit: w[3], nd: w[4], cd: w[5], r: p.r, x: p.x, hx: heavyOf(w[6]) };
}

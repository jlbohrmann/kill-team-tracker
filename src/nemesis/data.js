/* nemesis/data: Nemesis Dossier: sizes, allegiances, weapons, traits, behaviours, and small helpers of these modes */
/* ===== Nemesis Dossier (Kill Team: Nemesis Operatives, Mai 2026) – Daten ===== */
const NEMURL = 'the-rules/nemesis-operatives/';
const NAMBPDF = 'https://assets.warhammer-community.com/eng_ambull_mission_pack-fxyqry76tu-hy0r3phikw.pdf';
const NARCPDF = 'https://assets.warhammer-community.com/eng_the_archivist_mission_pack-izuueemzxv-hjug8aifii.pdf';
const NSZ = {
  S: { n: 'Small', ctl: 4, mv: 6, sv: 4, w: 35, ws: 2 },
  M: { n: 'Medium', ctl: 5, mv: 6, sv: 4, w: 50, ws: 2 },
  L: { n: 'Large', ctl: 6, mv: 6, sv: 4, w: 75, ws: 3 },
};
/* normal team size -> operatives beside the Nemesis (small, medium, large) */
const NTAB = {
  5: [4, 3, 2],
  6: [4, 3, 2],
  7: [5, 4, 2],
  8: [5, 4, 3],
  9: [6, 5, 3],
  10: [7, 5, 3],
  11: [7, 6, 4],
  12: [8, 6, 4],
  13: [9, 7, 4],
  14: [9, 7, 5],
};
const NALG = {
  AELDARI: [
    'Aeldari',
    'Arrogant Superiority',
    'When it shoots or fights a ready enemy operative and has two or more fails, it can discard one of them to re-roll another.',
  ],
  CHAOS: ['Chaos', 'Let the Galaxy Burn', 'While it is wholly within enemy territory, its weapons have Balanced.'],
  IMPERIUM: [
    'Imperium',
    'Defenders of the Imperium',
    'When it is shot at while wholly within its own territory, it can retain one defence dice as a normal success without rolling it (in addition to a cover save).',
  ],
  VOTANN: [
    'Leagues of Votann',
    'Acquisition at All Costs',
    'When it shoots or fights an enemy operative contesting an objective marker or an area important for victory (such as a flank), its weapons have Balanced.',
  ],
  NECRON: ['Necrons', 'Living Metal', 'In the Ready step of each Strategy phase, it regains up to D3+1 lost wounds.'],
  ORK: [
    'Orks',
    'Waaagh!',
    "When fighting, its weapons have Balanced. Its ranged weapons' Hit stat is worsened by 1, its melee weapons have Severe.",
  ],
  TAU: [
    'T’au Empire',
    'Supporting Fire',
    'While it is within 3" of another friendly T\'AU EMPIRE operative, its ranged weapons have Accurate 1.',
  ],
  TYRANID: ['Tyranids', 'Will of the Hive Mind', 'Stat changes from being injured (including weapon stats) are ignored.'],
};
/* weapons: id, name, R/M, atk, hit, dmg, crit dmg, rules, how often it can be selected, alternatives; with two profiles: pr = [[suffix, atk, hit, dmg, crit dmg, rules], ...] */
const NWP = [
  ['autocannon', 'Autocannon', 'R', 5, 3, 5, 6, '', 1, 'Deathspitter, Missile pod'],
  ['burst', 'Burst cannon', 'R', 5, 3, 3, 4, 'Ceaseless, Torrent 1"', 1, 'Scatter laser, Devourer'],
  ['ionraker', 'Cyclic ion raker', 'R', 5, 3, 4, 5, 'Heavy (Reposition only), Piercing 1, Torrent 2"', 2, ''],
  ['flamestorm', 'Flamestorm cannon', 'R', 6, 2, 3, 3, 'Range 8", Heavy (Reposition only), Torrent 2"', 2, 'Flamespurt'],
  ['havoc', 'Havoc launcher', 'R', 4, 3, 4, 6, 'Blast 2"', 1, 'Grotzooka, Spore mine launcher'],
  ['hbolter', 'Heavy bolter', 'R', 5, 3, 4, 5, 'Piercing Crits 1, Torrent 1"', 1, ''],
  ['hflamer', 'Heavy flamer', 'R', 5, 2, 3, 3, 'Range 8", Saturate, Torrent 2"', 1, 'Incendine combustor, Liquifier gun, Skorcha'],
  [
    'gatling',
    'Heavy onslaught gatling cannon',
    'R',
    6,
    3,
    4,
    5,
    'Heavy (Reposition only), Torrent 2"',
    2,
    'Avenger chaincannon, Enmitic exterminator',
  ],
  ['phosphor', 'Heavy phosphor blaster', 'R', 5, 3, 4, 5, 'Saturate, Severe', 1, ''],
  ['hrail', 'Heavy rail rifle', 'R', 5, 3, 6, 7, 'Heavy (Reposition only), Piercing 2', 2, 'Doomsday blaster, Gauss destructor'],
  ['hstubber', 'Heavy stubber', 'R', 5, 3, 4, 5, 'Torrent 1"', 1, 'Big shoota'],
  ['lascannon', 'Lascannon', 'R', 4, 3, 6, 7, 'Heavy (Reposition only), Piercing 2', 1, 'Bright lance, Dark lance'],
  [
    'macro',
    'Macro plasma incinerator',
    'R',
    0,
    0,
    0,
    0,
    '',
    2,
    '',
    [
      ['standard', 5, 3, 4, 6, 'Blast 2", Heavy (Reposition only), Piercing 1'],
      ['supercharge', 5, 3, 5, 6, 'Blast 2", Heavy (Reposition only), Lethal 5+, Piercing 1'],
    ],
  ],
  ['melta', 'Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2', 1, 'Fusion blaster, Heat lance'],
  [
    'missile',
    'Missile launcher',
    'R',
    0,
    0,
    0,
    0,
    '',
    1,
    '',
    [
      ['frag', 4, 3, 3, 5, 'Blast 2"'],
      ['krak', 4, 3, 5, 7, 'Piercing 1'],
    ],
  ],
  ['mmelta', 'Multi-melta', 'R', 4, 3, 6, 3, 'Devastating 4, Heavy (Reposition only), Piercing 2', 1, ''],
  [
    'pcannon',
    'Plasma cannon',
    'R',
    0,
    0,
    0,
    0,
    '',
    1,
    '',
    [
      ['standard', 4, 3, 4, 6, 'Blast 2", Heavy (Reposition only), Piercing 1'],
      ['supercharge', 4, 3, 5, 6, 'Blast 2", Heavy (Reposition only), Hot, Lethal 5+, Piercing 1'],
    ],
  ],
  [
    'pgun',
    'Plasma gun',
    'R',
    0,
    0,
    0,
    0,
    '',
    1,
    '',
    [
      ['standard', 4, 3, 4, 6, 'Piercing 1'],
      ['supercharge', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
    ],
  ],
  ['rokkit', 'Rokkit launcha', 'R', 6, 4, 4, 5, 'Blast 1"', 1, ''],
  ['shuriken', 'Shuriken cannon', 'R', 5, 3, 4, 5, 'Rending, Torrent 1"', 1, ''],
  ['splinter', 'Splinter cannon', 'R', 5, 3, 3, 5, 'Lethal 5+, Torrent 1"', 1, ''],
  ['starcannon', 'Starcannon', 'R', 4, 3, 5, 6, 'Lethal 5+, Piercing 1', 1, 'Heavy venom cannon, Kustom mega-blasta'],
  ['strangle', 'Stranglethorn cannon', 'R', 5, 3, 3, 5, 'Blast 2", Lethal 5+', 1, ''],
  ['thermal', 'Thermal spear', 'R', 5, 3, 6, 3, 'Devastating 4, Heavy (Reposition only), Piercing 2', 2, 'Fusion collider'],
  [
    'twinned',
    'Twinned weapon',
    'R',
    0,
    0,
    0,
    0,
    '',
    1,
    '',
    null,
    'Another ranged weapon gains Ceaseless; if it is a Burst cannon, +1 Atk instead.',
  ],
  ['chain', 'Chain weapon', 'M', 4, 3, 5, 6, 'Brutal, Rending', 1, ''],
  ['ccw', 'Close combat weapon', 'M', 3, 4, 4, 5, '', 0, ''],
  ['dreadsaw', 'Dread saw', 'M', 5, 3, 4, 5, 'Rending', 1, ''],
  ['fleshmower', 'Fleshmower', 'M', 5, 2, 4, 5, 'Brutal', 1, ''],
  ['paired', 'Paired weapon', 'M', 0, 0, 0, 0, '', 1, '', null, 'Another melee weapon gains +1 Atk.'],
  ['pfist', 'Power fist', 'M', 4, 3, 6, 8, 'Brutal, Shock', 1, 'Crushing claw'],
  ['pscourge', 'Power scourge', 'M', 6, 3, 3, 5, 'Lethal 5+', 1, 'Lasher tendrils'],
  ['ptalon', 'Power talon', 'M', 4, 3, 5, 6, 'Lethal 5+, Rending', 1, ''],
  ['pweapon', 'Power weapon', 'M', 4, 3, 5, 7, 'Lethal 5+', 1, 'Ghostglaive'],
  ['scything', 'Scything talons', 'M', 5, 3, 4, 6, 'Ceaseless', 1, 'Macro-scalpels'],
  ['thammer', 'Thunder hammer', 'M', 4, 3, 6, 8, 'Shock, Stun', 1, ''],
];
const NWPI = {};
NWP.forEach(w => (NWPI[w[0]] = w));
const NTR = [
  ['armoured', 'Armoured', 'When it is shot at with a weapon whose normal Dmg is 3 or less, its save is improved by 1.'],
  [
    'blitz',
    'Blitz',
    'If it performs the Charge action during its activation, its melee weapons have Severe and Shock until the end of the activation.',
  ],
  ['duellist', 'Duellist', 'When fighting or retaliating, it can resolve one success before the normal order. That success must block.'],
  [
    'focused',
    'Focused Targeting',
    'If it shoots during its activation without having performed another action first, its ranged weapons have Punishing.',
  ],
  [
    'crl',
    'Close-range Lethality',
    'If it shoots the closest valid target within 8", its ranged weapons have Lethal 5+. If the weapon already has it, it also gains Severe.',
  ],
  [
    'fury',
    'Fury',
    "Its melee weapons have Ceaseless; those with Ceaseless have Relentless instead. Its ranged weapons' Hit stat is worsened by 1.",
  ],
  ['implacable', 'Implacable', 'Changes to its weapon stats from being injured are ignored.'],
  [
    'crushing',
    'Crushing Impact',
    'When it finishes the move of a Charge action, one enemy operative within its control range suffers D3+3 damage.',
  ],
  ['shielded', 'Shielded', 'Once per battle, it can ignore the damage inflicted on it by one attack dice.'],
  ['shrouded', 'Shrouded', 'When it is shot at from more than 8", attack dice cannot be re-rolled.'],
  ['tenacious', 'Tenacious', 'Changes to its Move stat from being injured are ignored.'],
  ['tough', 'Tough', 'Whenever an attack dice inflicts 4 or more damage on it, roll a D6: on a 5+, that damage is reduced by 1.'],
  [
    'violent',
    'Violent Demise',
    'When it is incapacitated, before it is removed, each other operative within 3" suffers D6+1 damage (unless Heavy terrain is wholly intervening).',
  ],
];
const NTRI = {};
NTR.forEach(t => (NTRI[t[0]] = t));
const NCORE = [
  ['xdef', 'Extra Defence', 'Whenever an operative is shooting this operative, collect and roll one additional defence dice, unless this operative is injured.'],
  [
    'bulky',
    'Bulky',
    'It cannot be placed on Vantage terrain higher than 2" from the killzone floor. Whenever it would perform the Fight action, the distance requirements of its control range can be changed to 1" horizontally and 4" vertically until the end of that action. It can move through other operatives (excluding NEMESIS operatives). Ignore all changes to its APL; for a player operative, APL changes don\'t affect the 5AP you can spend per Turning Point either.',
  ],
  [
    'tower',
    'Towering Size',
    'In the Firefight phase, you cannot select Conceal as its order. It cannot be in cover or obscured by Light terrain, by terrain parts less than 3" tall or by terrain that isn\'t wholly intervening. It can be shot while within control range of operatives friendly to it. It can move through terrain parts less than 2" tall, but not through Accessible terrain (excluding hatchways) unless that is also less than 2" tall. If it would finish a move in a terrain feature less than 2" tall, temporarily remove that feature and return it when the operative leaves; an equipment terrain feature is removed from the battle instead.',
  ],
];
/* Verhalten laut Nemesis Dossier (Gegner = Spieler-Operatoren) */
const BEHN = {
  nB: {
    n: 'Brawler',
    can: 'fight or charge',
    ord: 'Engage if it is a NEMESIS NPO or fights or charges during this activation, otherwise Conceal.',
    acts: [
      'Fight',
      'Charge the closest player operative, shortest route',
      'Reposition towards the closest player operative, in cover if possible (a Dash afterwards can complete this)',
      'Dash towards the closest player operative, in cover if possible',
    ],
    tgt: 'Fight target: the one it is more likely to incapacitate → the one that is ready.',
  },
  nM: {
    n: 'Marksman',
    can: 'shoot',
    ord: 'Engage if it is a NEMESIS NPO or shoots during this activation, otherwise Conceal.',
    acts: [
      "Fall Back, ideally to where there is a valid target that isn't obscured, otherwise wherever it benefits the mission most",
      'Shoot',
      "Reposition, ideally towards a valid target that isn't obscured, otherwise wherever it benefits the mission (a Dash afterwards can complete this)",
      "Dash, ideally towards a valid target that isn't obscured, otherwise wherever it benefits the mission",
    ],
    tgt: 'Shoot target: the one it is more likely to incapacitate → not obscured → not in cover → closest → ready.',
  },
  nBT: {
    n: 'Battler',
    can: 'fight, charge or shoot',
    ord: 'Engage if it is a NEMESIS NPO or fights, charges or shoots during this activation, otherwise Conceal.',
    acts: [
      'Fight',
      'Charge the closest player operative, shortest route',
      'Reposition towards the closest player operative, in cover if possible (a Dash afterwards can complete this)',
      'Shoot',
      'Dash towards the closest player operative, in cover if possible',
    ],
    tgt: 'Fight target: the one it is more likely to incapacitate → the one that is ready. Shoot target: the one it is more likely to incapacitate → not obscured → not in cover → closest → ready.',
  },
  nG: {
    n: 'Guardian',
    can: 'fight, charge or shoot',
    ord: 'Engage if it is a NEMESIS NPO or fights, charges or shoots during this activation, otherwise Conceal.',
    acts: [
      'Fight',
      'Shoot',
      'Charge the closest player operative within 4", shortest route',
      "Reposition, ideally towards a valid target that isn't obscured, otherwise wherever it benefits the mission (a Dash afterwards can complete this)",
      "Dash, ideally towards a valid target that isn't obscured, otherwise wherever it benefits the mission",
    ],
    tgt: 'Shoot target: the one it is more likely to incapacitate → not obscured → not in cover → closest → ready. Fight target: the one it is more likely to incapacitate → the one that is ready.',
  },
  ARC: {
    n: 'Archivist',
    can: 'fight or shoot',
    ord: 'Engage if it fights or shoots during this activation, otherwise Conceal.',
    acts: [
      'Fight',
      'Shoot the closest player operative',
      'Charge the closest operative with fewer than 10 wounds',
      'Reposition towards the closest player operative, in cover if possible (a Dash afterwards can complete this)',
      'Shoot the closest NPO',
      'Dash towards the closest player operative, in cover if possible',
    ],
    tgt: 'It attacks player operatives and other NPOs. If in doubt, the option that is worst for the players.',
  },
};

/* ===== Nemesis Dossier: modes Joint Ops (njo) and Nemesis/Adversary Ops (nvs) ===== */
PACKS.nemo = { n: 'Nemesis Ops', url: NEMURL, kill: KT_A, prim: false, cards: false, crit: [], tac: null };
const nem = () => ML(S.cfg.mode) === 'njo' || ML(S.cfg.mode) === 'nvs';
const njo = () => ML(S.cfg.mode) === 'njo',
  nvs = () => ML(S.cfg.mode) === 'nvs',
  cpve = () => ML(S.cfg.mode) === 'pve';
const behOf = k => BEH[k] || BEHN[k] || { n: String(k || ''), ord: '', acts: [], tgt: '' };
const fpt = v => {
  v = +v || 0;
  const i = Math.floor(v),
    h = v - i > 0.01;
  return h ? (i ? i + '½' : '½') : String(i);
};
const nShuf = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const nDeck = n => ({ pile: nShuf(Array.isArray(n) ? n.slice() : Array.from({ length: n }, (_, i) => i + 1)), disc: [] });
const nLink = (a, t) => lnk(NEMURL + (a ? '#' + a : ''), t || 'Nemesis Operatives on Wahapedia');
const modeOpts = c => Object.entries(MODES).map(([k, { n }]) => `<option value="${k}" ${c === k ? 'selected' : ''}>${esc(n || k)}</option>`).join('');

/* core/registries: Lists of game modes and mission packs, kill team list, Wahapedia links */
/* ===== Registries (future-proof): modes, packs, killzones. Built-in modes map to themselves; an added mode says which built-in flow it follows (like). See EXTENDING.md ===== */
const MODES = {
  pvp: { like: 'pvp', secret: true, secretItems: ['ops', 'equip', 'tac'] },
  pve: { like: 'pve' },
  njo: { like: 'njo' },
  nvs: { like: 'nvs', secret: true, secretItems: ['ops', 'equip', 'strat'] },
};
const ML = m => {
  const d = MODES[m];
  return (d && d.like) || m;
};
const PACKLIST = ['ao26', 'ao25', 'ao24', 'prelim'],
  KZ3D = ['volkus'];
const WH = 'https://wahapedia.ru/kill-team3/';
const TEAMS = [
  [
    'Imperium',
    [
      ['Angels of Death', 'angel-of-death'],
      ['Battleclade', 'battleclade'],
      ['Celestian Insidiants', 'celestian-insidiants'],
      ['Death Korps', 'death-korps'],
      ['Deathwatch', 'deathwatch'],
      ['Elucidian Starstrider', 'elucidian-starstrider'],
      ['Exaction Squad', 'exaction-squad'],
      ['Hunter Clade', 'hunter-clade'],
      ['Imperial Navy Breacher', 'imperial-navy-breacher'],
      ['Inquisitorial Agent', 'inquisitorial-agent'],
      ['Kasrkin', 'kasrkin'],
      ['Legion of the Damned', 'legion-of-the-damned'],
      ['Novitiates', 'novitiates'],
      ['Phobos Strike Team', 'phobos-strike-team'],
      ['Ratlings', 'ratlings'],
      ['Sanctifiers', 'sanctifiers'],
      ['Scout Squad', 'scout-squad'],
      ['Spectre Squad', 'spectre-squad'],
      ['Tempestus Aquilons', 'tempestus-aquilons'],
      ['Wolf Scouts', 'wolf-scouts'],
    ],
  ],
  [
    'Chaos',
    [
      ['Blooded', 'blooded'],
      ['Chaos Cult', 'chaos-cult'],
      ['Fellgor Ravager', 'fellgor-ravager'],
      ['Gellerpox Infected', 'gellerpox-infected'],
      ['Goremongers', 'goremonger'],
      ['Legionary', 'legionary'],
      ['Murderwing', 'murderwing'],
      ['Nemesis Claw', 'nemesis-claw'],
      ['Plague Marines', 'plague-marines'],
      ['Warpcoven', 'warpcoven'],
    ],
  ],
  [
    'Aeldari',
    [
      ['Blades of Khaine', 'blades-of-khaine'],
      ['Corsair Voidscarred', 'corsair-voidscarred'],
      ['Exodite Dragon Masters', 'exodite-dragon-masters'],
      ['Hand of the Archon', 'hand-of-the-archon'],
      ['Mandrakes', 'mandrakes'],
      ['Void-dancer Troupe', 'void-dancer-troupe'],
    ],
  ],
  [
    'Xenos',
    [
      ['Brood Brother', 'brood-brother'],
      ['Canoptek Circle', 'canoptek-circle'],
      ['Farstalker Kinband', 'farstalker-kinband'],
      ['Hearthkyn Salvager', 'hearthkyn-salvager'],
      ['Hernkyn Yaegir', 'hernkyn-yaegir'],
      ['Hierotek Circle', 'hierotek-circle'],
      ['Kommandos', 'kommandos'],
      ['Nobz Mob', 'nobz-mob'],
      ['Pathfinders', 'pathfinders'],
      ['Raveners', 'raveners'],
      ['Vespid Stingwings', 'vespid-stingwings'],
      ['Wrecka Krew', 'wrecka-krew'],
      ['Wyrmblade', 'wyrmblade'],
      ['XV26 Stealth Battlesuits', 'xv26-stealth-battlesuits'],
    ],
  ],
];
const TEAM = {};
TEAMS.forEach(([g, l]) => l.forEach(([n, s]) => (TEAM[s] = n)));
const teamUrl = s => (s && TEAM[s] ? WH + 'kill-teams/' + s : WH + 'nav.html');

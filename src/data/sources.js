/* data/sources: where the rules come from: version and link of every official document, second full text, date of the last check (for the monthly check, not shown). The only place with such links */
/* The texts of the app are our own words. Every info box names its document by the key here (srcLine);
   the line is only shown for rules that are looked up in the Rules tab. Monthly check: `python3 tools/sources.py` compares
   this table with the current official downloads; how to go on from there: EXTENDING.md, "Sources". */
/* second full text, for reading more; another website = another address and the last column but one, no website = url: '' */
const WEB = { n: 'Wahapedia', url: 'https://wahapedia.ru/kill-team3/' };
/* the official downloads: page and address of the files */
const GWDL = 'https://www.warhammer-community.com/en-gb/downloads/kill-team/';
const GWFILE = 'https://assets.warhammer-community.com/';
/* key: [title, date of the official version, its file, page of the second full text, last time our texts were compared with it] */
const SOURCES = {
  /* core rules, terrain and weapon rules. The Core Book is no free download, its update log is */
  core: ['Core Book with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_core_rules_update_log-jkflhrcqzs-zcnt2bj4j3.pdf', 'the-rules/core-rules/', '2026-12-26'],
  equip: ['Universal Equipment', '2026-12-02', 'eng_02-12_kt_key_downloads_universal_equipment-nyrjml8iwn-h7nplz9nod.pdf', 'the-rules/universal-equipment', '2026-12-26'],
  /* mission packs, by the key in PACKS */
  prelim: ['Core Book with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_core_rules_update_log-jkflhrcqzs-zcnt2bj4j3.pdf', 'the-rules/the-missions', '2026-12-23'],
  joint: ['Core Book with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_core_rules_update_log-jkflhrcqzs-zcnt2bj4j3.pdf', 'the-rules/the-missions', '2026-12-23'],
  ao24: ['Approved Ops 2024 with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_approved_ops_update_log-rceka2kege-xjccqr1ikd.pdf', 'the-rules/the-missions', '2026-12-23'],
  ao25: ['Approved Ops 2025 with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_approved_ops_update_log-rceka2kege-xjccqr1ikd.pdf', 'the-rules/approved-ops-2025', '2026-12-23'],
  ao26: ['Approved Ops 2026, Tournament Companion', '2026-12-09', 'eng_09-12_kill_team_approved_ops_2026_key_downloads_tournament_companion-vhztk7wb6x-msxmxtfjb5.pdf', 'the-rules/approved-ops-2026', '2026-12-23'],
  nemo: ['Nemesis Dossier with update log', '2026-08-26', 'eng_mission_packs_update_log-51t6hsixc0-buxngu8xav.pdf', 'the-rules/nemesis-operatives/', '2026-12-23'],
  ambull: ['Ambull mission pack', '2026-05-06', 'eng_ambull_mission_pack-fxyqry76tu-hy0r3phikw.pdf', 'the-rules/nemesis-operatives/', '2026-12-23'],
  archivist: ['Archivist mission pack', '2026-05-06', 'eng_the_archivist_mission_pack-izuueemzxv-hjug8aifii.pdf', 'the-rules/nemesis-operatives/', '2026-12-23'],
  /* killzones, by the key in KZ */
  volkus: ['Core Book with update log', '2026-12-02', 'eng_02-12_kt_key_downloads_core_rules_update_log-jkflhrcqzs-zcnt2bj4j3.pdf', 'the-rules/killzones/', '2026-12-26'],
  /* kill teams, by their key in TEAMS (also the name of the page). No check date = the app has no rules of this team yet */
  'angel-of-death': ['Angels of Death team rules', '2026-08-26', 'eng_26-08_killteam_angels_of_death_online_rules-1rwlnicmkz-qjtykwlybg.pdf', 'kill-teams/angel-of-death', '2026-12-23'],
  battleclade: ['Battleclade team rules', '2026-08-26', 'eng_battleclade_online_rules-crotgv4bz2-4lvylnxlku.pdf', 'kill-teams/battleclade', '2026-12-31'],
  'celestian-insidiants': ['Celestian Insidiants team rules', '2026-12-02', 'eng_02-12_kt_team_rules_celestian_insidiants-u9semoghkr-rkv7lkdmaf.pdf', 'kill-teams/celestian-insidiants', '2026-12-31'],
  'death-korps': ['Death Korps team rules', '2026-04-29', 'eng_29-04_kill_team_team_rules_death_korps-t7f9rdqq5a-uzoyjhayvf.pdf', 'kill-teams/death-korps', '2026-12-25'],
  deathwatch: ['Deathwatch team rules', '2026-12-02', 'eng_02-12_kt_team_rules_deathwatch-qxpeepdfhx-ztib6txakz.pdf', 'kill-teams/deathwatch', '2026-12-28'],
  'elucidian-starstrider': ['Elucidian Starstriders team rules', '2026-12-02', 'eng_02-12_kt_team_rules_elucidian_starstriders-3u1zcpujoa-gepamoltkb.pdf', 'kill-teams/elucidian-starstrider', '2026-12-31'],
  'exaction-squad': ['Exaction Squad team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_exaction_squad-k74wxsnlnw-zyou5llnox.pdf', 'kill-teams/exaction-squad', '2026-12-31'],
  'hunter-clade': ['Hunter Clade team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_hunter_clade-il3f52n0it-vhedoh7wxc.pdf', 'kill-teams/hunter-clade', '2026-12-31'],
  'imperial-navy-breacher': ['Imperial Navy Breachers team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_imperial_navy_breachers-e8pz95sg80-n949wv0uht.pdf', 'kill-teams/imperial-navy-breacher', '2026-12-31'],
  'inquisitorial-agent': ['Inquisitorial Agents team rules', '2026-12-02', 'eng_02-12_kt_team_rules_inquisitorial_agents_online_rules-zkyu3ofz96-omof4qhenj.pdf', 'kill-teams/inquisitorial-agent', '2026-12-31'],
  kasrkin: ['Kasrkin team rules', '2026-04-29', 'eng_29-04_kt_teamrules_kasrkin-9s2gsy4iq7-hexyjwjqrx.pdf', 'kill-teams/kasrkin', '2026-12-31'],
  'legion-of-the-damned': ['Legion of the Damned team rules', '2026-12-09', 'eng_09-12_kill_team_team_rules_legion_of_the_damned-wj2pzgsick-ozvjapek9i.pdf', 'kill-teams/legion-of-the-damned', '2026-12-28'],
  novitiates: ['Novitiates team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_novitiates-fbgjxsr6jr-n9u67y9fqg.pdf', 'kill-teams/novitiates', '2026-12-31'],
  'phobos-strike-team': ['Phobos Strike Team team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_phobos_strike_team-znmntb2b4z-ggsfs2pgba.pdf', 'kill-teams/phobos-strike-team', '2026-12-28'],
  ratlings: ['Ratlings team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_ratlings-mcwb10vhdu-5taehpo65u.pdf', 'kill-teams/ratlings', '2026-12-31'],
  sanctifiers: ['Sanctifiers team rules', '2026-02-25', 'eng_25-02_kt_teamrules_sanctifiers-3vpsecfbfe-vclbyfaed7.pdf', 'kill-teams/sanctifiers', '2026-12-23'],
  'scout-squad': ['Scout Squad team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_scout_squad-ypsc7zp9g9-laxgtgda9k.pdf', 'kill-teams/scout-squad', '2026-12-28'],
  'spectre-squad': ['Spectre Squad team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_spectre_squad-tjajenyi2s-jtwwg4lnyv.pdf', 'kill-teams/spectre-squad', '2026-12-31'],
  'tempestus-aquilons': ['Tempestus Aquilons team rules', '2026-08-26', 'eng_tempestus_aquilons_online_rules-ulwuv6xiox-urjoo7nn95.pdf', 'kill-teams/tempestus-aquilons', '2026-12-28'],
  'wolf-scouts': ['Wolf Scouts team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_wolf_scouts-peqm4j54jo-qebzpvsikv.pdf', 'kill-teams/wolf-scouts', '2026-12-28'],
  blooded: ['Blooded team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_blooded-gdy0cjfayg-voc72l44ot.pdf', 'kill-teams/blooded', '2026-12-31'],
  'chaos-cult': ['Chaos Cult team rules', '2026-12-02', 'eng_02-12_kt_team_rules_chaos_cult-klbi4z9dd8-w1mltgicbg.pdf', 'kill-teams/chaos-cult', '2026-12-31'],
  'fellgor-ravager': ['Fellgor Ravagers team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_fellgor_ravagers-fqibsrozih-vevv8hkwbg.pdf', 'kill-teams/fellgor-ravager', '2026-12-31'],
  'gellerpox-infected': ['Gellerpox Infected team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_gellerpox_infected-evq8uo0plg-qpmkhqzr3n.pdf', 'kill-teams/gellerpox-infected', '2026-12-31'],
  goremonger: ['Goremongers team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_goremongers-koq98fxysa-7cc5ewsb8n.pdf', 'kill-teams/goremonger', '2026-12-23'],
  legionary: ['Legionaries team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_legionaries-6yndlnh6ss-sj6tq9mwfg.pdf', 'kill-teams/legionary', '2026-12-28'],
  murderwing: ['Murderwing team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_murderwing-zxllmaqp3f-lgnyy66vvq.pdf', 'kill-teams/murderwing', '2026-12-28'],
  'nemesis-claw': ['Nemesis Claw team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_nemesis_claw-ybccnd9qcw-2c6utdqxa5.pdf', 'kill-teams/nemesis-claw', '2026-12-28'],
  'plague-marines': ['Plague Marines team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_plague_marines-g24es2y2sf-w099ltpkoa.pdf', 'kill-teams/plague-marines', '2026-12-23'],
  warpcoven: ['Warpcoven team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_warpcoven-i14kodeunw-u2jzvy7oef.pdf', 'kill-teams/warpcoven', '2026-12-28'],
  'blades-of-khaine': ['Blades of Khaine team rules', '2026-04-29', 'eng_29-04_killl_team_team_rules_blades_of_khaine-p7jsqt6jno-y4kh2lus1f.pdf', 'kill-teams/blades-of-khaine', '2026-12-31'],
  'corsair-voidscarred': ['Corsair Voidscarred team rules', '2026-01-28', 'eng_28-01_kill_team_team_rules_corsair_voidscarred-3war9i1i61-vjohvdpcb9.pdf', 'kill-teams/corsair-voidscarred', '2026-12-31'],
  'exodite-dragon-masters': ['Exodite Dragon Masters team rules', '2026-12-02', 'eng_02-12_kt_team_rules_exodite_dragon_masters-keb0dy4o25-yphc7eh2ct.pdf', 'kill-teams/exodite-dragon-masters', '2026-12-31'],
  'hand-of-the-archon': ['Hand of the Archon team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_hand_of_the_archon-1pzipa9jpj-tgfmqz67em.pdf', 'kill-teams/hand-of-the-archon', '2026-12-31'],
  mandrakes: ['Mandrakes team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_mandrakes-4r3ce9lvn0-2y6g3camgx.pdf', 'kill-teams/mandrakes', '2026-12-31'],
  'void-dancer-troupe': ['Void-Dancer Troupe team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_void-dancer_troupe-ssx3dictyj-wqetugnbsb.pdf', 'kill-teams/void-dancer-troupe', '2026-12-31'],
  'brood-brother': ['Brood Brothers team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_brood_brothers-zwwvkzz8wq-qhbgw1izoi.pdf', 'kill-teams/brood-brother', '2026-12-30'],
  'canoptek-circle': ['Canoptek Circle team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_canoptek_circle-bycd4gthzi-muwxpurwyi.pdf', 'kill-teams/canoptek-circle', '2026-12-29'],
  'farstalker-kinband': ['Farstalker Kinband team rules', '2026-07-22', 'eng_22-07_kill_team_team_rules_farstalker_kinband-d5j2c72vs0-mulu2ghc6b.pdf', 'kill-teams/farstalker-kinband', '2026-12-30'],
  'hearthkyn-salvager': ['Hearthkyn Salvagers team rules', '2026-04-29', 'eng_29-04_kill_team_team_rules_hearthkyn_salvagers-7ih6r2u7u4-sof3ovjopi.pdf', 'kill-teams/hearthkyn-salvager', '2026-12-30'],
  'hernkyn-yaegir': ['Hernkyn Yaegirs team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_hernkyn_yaegirs-d0yqfyo42x-eyptbnkebb.pdf', 'kill-teams/hernkyn-yaegir', '2026-12-30'],
  'hierotek-circle': ['Hierotek Circle team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_hierotek_circle-hvibgju874-tpilpli4bp.pdf', 'kill-teams/hierotek-circle', '2026-12-29'],
  kommandos: ['Kommandos team rules', '2026-06-17', 'eng_17-06_kill_team_team_rules_kommandos_online_rules-ova8v1kjds-ds3ouz4k04.pdf', 'kill-teams/kommandos', '2026-12-31'],
  'nobz-mob': ['Nobz Mob team rules', '2026-12-09', 'eng_09-12_kill_team_team_rules_nobz_mob-vlroswi1qu-kypyw8wxyg.pdf', 'kill-teams/nobz-mob', '2026-12-31'],
  pathfinders: ['Pathfinders team rules', '2026-12-02', 'eng_02-12_kill_team_team_rules_pathfinders-ug3fvofagp-lttqfgjtmo.pdf', 'kill-teams/pathfinders', '2026-12-30'],
  raveners: ['Raveners team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_raveners-h8bosc0ksi-2kdh46uw2b.pdf', 'kill-teams/raveners', '2026-12-25'],
  'vespid-stingwings': ['Vespid Stingwings team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_vespid_stingwings-nlzpwv7uek-hi7rw05vox.pdf', 'kill-teams/vespid-stingwings', '2026-12-28'],
  'wrecka-krew': ['Wrecka Krew team rules', '2026-06-17', 'eng_17-06_kill_team_team_rules_wrecka_krew_online_rules-1o31d0dshf-1p2z1ugswl.pdf', 'kill-teams/wrecka-krew', '2026-12-31'],
  wyrmblade: ['Wyrmblade team rules', '2025-12-17', 'eng_17-12_killteam_wyrmblade_online_rules-nzx8yswdj0-9lcmzodiqo.pdf', 'kill-teams/wyrmblade', '2026-12-30'],
  'xv26-stealth-battlesuits': ['XV26 Stealth Battlesuits team rules', '2026-10-28', 'eng_28-10_kill_team_team_rules_xv26_stealth_battlesuits-mb2kbsidpq-tuh1yilji3.pdf', 'kill-teams/xv26-stealth-battlesuits', '2026-12-30'],
};
const srcDay = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
/* k = key in SOURCES, also with a place on the page of the second text ("core:#Fight") or on another page of the rules there ("core:killzones/#Guard") */
function srcRef(k, web) {
  const [key, at = ''] = String(k).split(/:(.*)/s),
    [t, day, file, page] = SOURCES[key] || ['Official downloads', '', '', '', ''],
    abs = (base, x) => (/^https?:/.test(x) ? x : base + x);
  return [
    web ? '' : xlnk(file ? abs(GWFILE, file) : GWDL, t + (day ? ', ' + srcDay(day) : '')),
    WEB.url ? xlnk(abs(WEB.url, /^[^#]/.test(at) ? 'the-rules/' : page || '') + at, WEB.n) : '',
  ]
    .filter(Boolean)
    .join(' · ');
}
/* the last line of an info box. Sources are only shown in the Rules tab and in the boxes opened from there (Herbert, 29 Dec 2026): srcOn(true, f) runs f with them */
let SRCON = false;
function srcOn(on, f) {
  const old = SRCON;
  SRCON = on;
  try {
    return f();
  } finally {
    SRCON = old;
  }
}
const srcLine = (...k) => (!SRCON ? '' : `<p class="hint isrc">Source: ${k.map(srcRef).join('<br>')}</p>`);
/* the same for the topics of the Rules tab itself: only the second full text */
const srcWeb = k => (!SRCON || !WEB.url ? '' : `<p class="hint isrc">Source: ${srcRef(k, 1)}</p>`);
/* Kill teams that tournaments with the Classified format allow, by their key in TEAMS: the table CLASSIFIED ROTATION of the document `ao26`. All other official teams are
   "no longer Classified" (label Legacy). tools/sources.py compares this list with the document as well */
const CLASSIFIED = [
  'chaos-cult', 'inquisitorial-agent', 'blades-of-khaine', 'scout-squad', 'nemesis-claw', 'mandrakes', 'brood-brother', 'hernkyn-yaegir',
  'tempestus-aquilons', 'vespid-stingwings', 'plague-marines', 'angel-of-death', 'ratlings', 'wrecka-krew', 'goremonger', 'sanctifiers', 'battleclade', 'raveners',
  'deathwatch', 'canoptek-circle', 'wolf-scouts', 'xv26-stealth-battlesuits', 'celestian-insidiants', 'murderwing', 'spectre-squad', 'exodite-dragon-masters',
  'nobz-mob', 'legion-of-the-damned',
];

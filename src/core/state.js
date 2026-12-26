/* core/state: State S, save/load, undo history, helpers */
/* ================= STATE ================= */
const SK = 'kt-tracker-v1',
  LK = 'kt-lib-v1';
const uid = () => Math.random().toString(36).slice(2, 9);
const defP = i => ({
  name: 'Player ' + (i + 1),
  team: '',
  custom: '',
  tacArch: '',
  tac: '',
  tacCustom: '',
  equip: {},
  roster: [],
  ploys: [],
});
const defS = () => ({
  v: 1,
  view: 'setup',
  tab: 'kz',
  cfg: { mode: 'pvp', pack: PACKLIST[0], kz: 'volkus', layout: '', crit: '', mission: 'breach', p: [defP(0), defP(1)], npo: [] },
  g: null,
  hist: [],
  redo: [],
  tut: { on: false, i: 0, ex: false },
});
/* the page itself: S is complete after start() (core/boot), when all packs are known */
let S = defS(),
  LIB = {};
const ls = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
function save() {
  ls.set(SK, S);
}
function saveLib(i) {
  const p = S.cfg.p[i];
  if (!p.team || p.team === 'custom') return;
  LIB[p.team] = { roster: p.roster, ploys: p.ploys, free0: p.free0 };
  ls.set(LK, LIB);
}

const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* the battle ends after this Turning Point (Joint Ops of the Core Book: when the mission is won or lost) */
const lastTP = () => (cpve() ? Infinity : 4);
const pve = () => ML(S.cfg.mode) === 'pve' || ML(S.cfg.mode) === 'njo';
const PK = () => PACKS[(MODES[S.cfg.mode] || {}).pack || (pve() ? 'joint' : ML(S.cfg.mode) === 'nvs' ? 'nemo' : S.cfg.pack)] || PACKS[PACKLIST[0]];
const col = s => (s === 2 ? 'var(--tp)' : s == 1 && pve() ? 'var(--npo)' : sideOpen() ? 'var(--pw)' : !!s !== swapped() ? 'var(--p1)' : 'var(--p0)');
const pname = s =>
  s === 2
    ? nThirdName()
    : s == 1 && pve()
      ? ML(S.cfg.mode) === 'njo' && nmId() === 'amb1'
        ? 'Sentries'
        : 'NPOs'
      : S.cfg.p[s].name || 'Player ' + (s + 1);
const tname = s => {
  if (s === 2) return nThirdName();
  if (s == 1 && pve()) return ML(S.cfg.mode) === 'njo' ? nTeamName(1) : 'Joint Ops · ' + MISSIONS[S.cfg.mission][0];
  const p = S.cfg.p[s];
  return p.team === 'custom' ? p.custom || 'Custom team' : TEAM[p.team] || 'No team selected';
};
const lnk = (path, t) => `<a href="${esc(WH + path)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`;
const GWDL = 'https://www.warhammer-community.com/en-gb/downloads/kill-team/';
const xlnk = (url, t) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`;
const GWPDF = {
  'angel-of-death': 'https://assets.warhammer-community.com/eng_26-08_killteam_angels_of_death_online_rules-1rwlnicmkz-qjtykwlybg.pdf',
  'plague-marines': 'https://assets.warhammer-community.com/eng_28-10_kill_team_team_rules_plague_marines-g24es2y2sf-w099ltpkoa.pdf',
  goremonger: 'https://assets.warhammer-community.com/eng_28-10_kill_team_team_rules_goremongers-koq98fxysa-7cc5ewsb8n.pdf',
  sanctifiers: 'https://assets.warhammer-community.com/eng_25-02_kt_teamrules_sanctifiers-3vpsecfbfe-vclbyfaed7.pdf',
  raveners: 'https://assets.warhammer-community.com/eng_28-10_kill_team_team_rules_raveners-h8bosc0ksi-2kdh46uw2b.pdf',
  'death-korps': 'https://assets.warhammer-community.com/eng_29-04_kill_team_team_rules_death_korps-t7f9rdqq5a-uzoyjhayvf.pdf',
};

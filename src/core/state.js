/* core/state: State S, save/load, undo history, helpers */
/* ================= STATE ================= */
const SK = 'kt-tracker-v1',
  LK = 'kt-lib-v1',
  FK = 'kt-fav-v1';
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
  LIB = {},
  /* favourite kill teams (keys), on this device: they stay with "New game" and "Reset everything" */
  FAVS = [];
/* the device does not take the game (storage full or blocked): a message that stays until it works again or is closed */
let NOSAVE = false;
function noSave(bad) {
  if (bad === NOSAVE) return;
  NOSAVE = bad;
  const el = $('nosave');
  el.hidden = !bad;
  el.innerHTML = bad
    ? `<span><b>The game is not being saved.</b> The storage of this device is full or blocked. Keep this page open${$('x-file') ? ' and save a backup in the Menu' : ''}.</span><button data-a="nosave" aria-label="Close the message">OK</button>`
    : '';
}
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
      noSave(false);
    } catch (e) {
      noSave(true);
    }
  },
};
/* "New game" after a battle: all settings as in a new app. Only the rosters remembered for each kill team (LIB), the favourites and the tutorial progress stay */
function newCfg() {
  const T = tutS();
  T.on = false;
  S = Object.assign(defS(), { tut: T, sim: S.sim && Object.assign(S.sim, { on: false }) });
  OPEN.clear();
}
/* "Start new game" in the setup, after another game: what the setup does not show is reset (it is selected during the first steps) */
function cfgNext() {
  if (!lateSel()) return;
  Object.assign(S.cfg, { crit: '', npo: [], p: [defP(0), defP(1)] });
}
function save() {
  if (OFM) return; // ofRun saves
  ls.set(SK, S);
}
function favTap(k) {
  FAVS = FAVS.includes(k) ? FAVS.filter(x => x !== k) : FAVS.concat(k);
  ls.set(FK, FAVS);
}
function saveLib(i) {
  const p = S.cfg.p[i];
  if (!p.team || p.team === 'custom') return;
  LIB[p.team] = { roster: p.roster, ploys: p.ploys, free0: p.free0 };
  if (!OFM) ls.set(LK, LIB);
}

const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* the battle ends after this Turning Point (Joint Ops of the Core Book: when the mission is won or lost) */
const lastTP = () => (cpve() ? Infinity : 4);
const pve = () => ML(S.cfg.mode) === 'pve' || ML(S.cfg.mode) === 'njo';
/* mission pack of this game: its key, and the pack */
const pkKey = () => {
  const k = (MODES[S.cfg.mode] || {}).pack || (pve() ? 'joint' : ML(S.cfg.mode) === 'nvs' ? 'nemo' : S.cfg.pack);
  return PACKS[k] ? k : PACKLIST[0];
};
const PK = () => PACKS[pkKey()];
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
/* link to another website */
const xlnk = (url, t) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`;

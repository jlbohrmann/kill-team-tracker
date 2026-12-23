/* ================= TESTING MODE (⋯ menu) ================= */
/* A short real game: ends after Turning Point 2, any operatives in any number. It runs through the same steps and checks as every game;
   S.test only changes lastTP(), the team size hints and where the game is saved (ls.set in core/state: TSK instead of SK, rosters not at all),
   so the real game stays in the storage as it is.
   To remove it: delete this file, its line in tools/build.py, the button in menu.html, the CSS in app.css and every place found by
   grep -rnE "S\.test|TSK|lastTP|testOn" src, plus tools/test-testing.cjs. */
let TKEEP = null; /* the real game while testing */
const testCopy = x => JSON.parse(JSON.stringify(x));
/* on the screen: bar and menu text; also after a reload */
function testOn() {
  const on = !!S.test;
  /* remembered rosters are full teams: not offered here, a newly chosen team starts empty */
  if (on) LIB = Object.fromEntries(Object.entries(LIB).map(([k, v]) => [k, Object.assign({}, v, { roster: [] })]));
  document.body.classList.toggle('testing', on);
  $('testbar').hidden = !on;
  $('x-test').textContent = on ? 'Leave testing mode' : 'Start testing mode';
}
function testCfg() {
  const C = testCopy(S.cfg);
  C.secret = false;
  C.ok = [false, false];
  /* the kill teams stay, but nothing that was selected in secret; two operatives each as a start */
  C.p = C.p.map((p, i) => {
    const team = TD[p.team] ? p.team : ['angel-of-death', 'plague-marines'][i],
      ops = TD[team].ops,
      ct = p.ct1 && p.ct2 ? [p.ct1, p.ct2] : ['Hardy', 'Aggressive'];
    return Object.assign(defP(i), {
      name: p.name,
      team,
      ct1: ct[0],
      ct2: ct[1],
      roster: [ops.find(o => o.lead), ops.find(o => !o.lead)].filter(Boolean).map(o => ({ id: uid(), name: o.n + (o.multi || o.slots ? ' 1' : ''), w: o.w, apl: o.apl, tpl: o.k })),
    });
  });
  C.npo = C.npo.length ? C.npo.slice(0, 2) : ['tb', 'tm'].map(card => ({ id: uid(), card, name: '' }));
  if (Array.isArray(C.nnpo)) C.nnpo = C.nnpo.slice(0, 2);
  return C;
}
function testSwitch() {
  hideInfo();
  if (S.test) {
    S = TKEEP ? TKEEP.S : Object.assign(defS(), ls.get(SK) || {});
    LIB = TKEEP ? TKEEP.LIB : ls.get(LK) || {};
    TKEEP = null;
    try {
      localStorage.removeItem(TSK);
    } catch (e) {}
  } else {
    save();
    TKEEP = { S, LIB };
    S = Object.assign(defS(), { test: 1, cfg: testCfg() });
  }
  SS_OPEN = null;
  ktMigrate();
  testOn();
  K.build(true);
  toTop();
  render();
  toast(S.test ? 'Testing mode started. Your game is kept.' : S.g ? 'Testing mode left. Your game continues.' : 'Testing mode left.');
}
$('top').insertAdjacentHTML(
  'afterend',
  '<div id="testbar" hidden><span><b>Testing mode</b> · ends after Turning Point 2, any operatives. Your own game is kept.</span><button data-x="testing">Leave testing mode</button></div>',
);
document.addEventListener('click', e => {
  if (!e.target.closest('[data-x=testing]')) return;
  $('appmenu').open = false;
  testSwitch();
});

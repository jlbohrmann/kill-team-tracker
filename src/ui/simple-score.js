/* ui/simple-score: Simple score (Menu): names, kill teams, CP and VP on one screen, without guided steps. The guided game stays as it is behind it.
   S.sim = { on, tp, ini, id, p: [{ n name, t team, cp, c Crit Op, k Kill Op, tac Tac Op, pr Primary Op }] } */
const smNew = () => ({ on: true, tp: 1, ini: null, id: uid(), p: [0, 1].map(i => ({ n: 'Player ' + (i + 1), t: '', cp: 3, c: 0, tac: 0, k: 0, pr: '' })) });
const smOn = () => !!(S.sim && S.sim.on) && !tutS().on;
const SMOPS = [
  ['c', 'Crit Op'],
  ['tac', 'Tac Op'],
  ['k', 'Kill Op'],
];
const smTotal = p => p.c + p.tac + p.k + (p.pr ? Math.ceil(p[p.pr] / 2) : 0);
function renderSim() {
  const M = S.sim,
    c = i => `style="--c:var(--p${i})"`,
    num = (i, k, lo, hi) => `<span class="vpa"><button data-sm="n" data-i="${i}" data-k="${k}" data-d="-1" ${M.p[i][k] <= lo ? 'disabled' : ''} aria-label="minus">−</button><b>${M.p[i][k]}</b><button data-sm="n" data-i="${i}" data-k="${k}" data-d="1" ${M.p[i][k] >= hi ? 'disabled' : ''} aria-label="plus">+</button></span>`,
    row = (lab, f) => `<tr><th scope="row">${lab}</th>${[0, 1].map(i => `<td>${f(i)}</td>`).join('')}</tr>`,
    teams = Object.entries(TEAM).filter(([k]) => k && k !== 'custom').sort((a, b) => a[1].localeCompare(b[1]));
  $('sim').innerHTML = `<div class="row" style="justify-content:space-between"><h2 style="margin:0">Simple score</h2><button data-sm="x">Close</button></div>
 <div class="smh">${[0, 1]
   .map(
     i =>
       `<div class="pl" ${c(i)}><input type="text" aria-label="Name of player ${i + 1}" data-smf="n" data-i="${i}" maxlength="24" value="${esc(M.p[i].n)}"><select aria-label="Kill team of player ${i + 1}" data-smf="t" data-i="${i}"><option value="">Kill team</option>${teams.map(([k, n]) => `<option value="${k}" ${M.p[i].t === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><div class="big">${smTotal(M.p[i])}<small>VP</small></div></div>`,
   )
   .join('')}</div>
 <table class="vp vpat smt"><thead><tr><th></th>${[0, 1].map(i => `<th style="color:var(--p${i})">${esc(M.p[i].n)}</th>`).join('')}</tr></thead><tbody>
 ${row('CP', i => num(i, 'cp', 0, 99))}${SMOPS.map(([k, n]) => row(n, i => num(i, k, 0, 6))).join('')}
 ${row('Primary Op', i => `<select data-smf="pr" data-i="${i}" aria-label="Primary Op of player ${i + 1}"><option value="">at the end</option>${SMOPS.map(([k, n]) => `<option value="${k}" ${M.p[i].pr === k ? 'selected' : ''}>${n}${M.p[i].pr === k ? ` +${Math.ceil(M.p[i][k] / 2)}` : ''}</option>`).join('')}</select>`)}
 </tbody></table><p class="hint">Each op scores no more than 6VP. The Primary Op adds half of its VP, rounding up; leave it empty if your mission pack has none.</p>
 <div class="box"><h3>Turning Point ${M.tp} of 4</h3>${
   M.tp < 4
     ? `<p class="ask">Who has the initiative in Turning Point ${M.tp + 1}?</p><div class="row">${[0, 1].map(i => `<button data-sm="tp" data-i="${i}">${esc(M.p[i].n)}</button>`).join('')}</div><p class="hint">Starts it: 1CP for the player with the initiative, 2CP for the other one.</p>`
     : '<p>The last Turning Point. Enter the VP, then finish the game.</p>'
 }</div>
 <div class="row"><button class="pri" data-sm="end">Finish: into the match log</button><button data-sm="new" class="warn">Start again</button></div>`;
}
function smEntry() {
  const M = S.sim;
  return { md: 'Simple score', mp: '', cr: '', tp: M.tp, ov: true, r: '', p: M.p.map(p => ({ n: p.n, t: TEAM[p.t] || '', v: smTotal(p), tac: '' })) };
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sm]');
  if (!b) return;
  const a = b.dataset.sm,
    i = +b.dataset.i;
  if (a === 'open') {
    tutS().on = false;
    S.sim = S.sim ? Object.assign(S.sim, { on: true }) : smNew();
    toTop();
  }
  const M = S.sim,
    p = M && M.p[i];
  if (a === 'x') {
    M.on = false;
    toTop();
  }
  if (a === 'n') p[b.dataset.k] = Math.max(0, p[b.dataset.k] + +b.dataset.d);
  if (a === 'tp') {
    M.tp++;
    M.ini = i;
    p.cp++;
    M.p[1 - i].cp += 2;
  }
  if (a === 'end') {
    mlPut(M.id, smEntry());
    S.sim = Object.assign(smNew(), { on: false });
    toTop();
    render();
    return showInfo('mlog');
  }
  if (a === 'new') {
    if (!b.dataset.sure) {
      b.dataset.sure = 1;
      b.textContent = 'Really set everything to 0?';
      return;
    }
    const nw = smNew();
    nw.p.forEach((q, j) => Object.assign(q, { n: M.p[j].n, t: M.p[j].t }));
    S.sim = nw;
    toTop();
  }
  render();
});
function smField(t) {
  const k = t.dataset && t.dataset.smf;
  if (k) S.sim.p[+t.dataset.i][k] = k === 'n' ? t.value.trim() || 'Player ' + (+t.dataset.i + 1) : t.value;
  return !!k;
}
/* with every letter: on an iPhone a tap on a button does not end the entry, so there is no change event before the page is drawn again */
document.addEventListener('input', e => smField(e.target) && save());
document.addEventListener('change', e => smField(e.target) && render());

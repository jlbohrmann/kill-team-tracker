/* rules/guard: The Guard action for operatives that can perform it in every killzone (Deathwatch Marksman, Incursor Marksman, Wolf Scout Frosteye): unique action "grd" (UACT), o.grd = it is on guard */
/* it ends as soon as the operative performs another action, is activated, or the next Turning Point begins; the rest is told to the players */
UTX.grd =
  'It goes on guard. Once during each enemy activation, after an enemy action, it can interrupt and perform a free Shoot or Fight action. Not with a Conceal order or within control range of an enemy operative.';
/* on guard with a Conceal order as well; it changes to Engage when it interrupts */
const GRDC = ['phma', 'hkdm'];
UAX.grd = {
  why: (a, o) => (o.tpl === 'wffr' ? (!a.stm ? 'only wholly within your STORM' : a.ca ? 'not when counteracting' : '') : o.order === 'C' && !GRDC.includes(o.tpl) ? 'Conceal order' : a.ca ? 'not when counteracting' : ''),
  do: (a, o) => {
    o.grd = 1;
    return 'It is on guard until it performs another action, moves, changes its order, an enemy operative ends an action within its control range, or the next Turning Point begins.';
  },
};
LASTACT.Guard = { ploy: 1, live: 1, only: ['sht', 'fgt'], no: [], t: () => 'one free Shoot or Fight action against any target that is possible as normal. Within control range of an enemy operative it can shoot, too: only at that operative, with Hit worsened by 1.' };
/* point-blank: the free Shoot action on guard within control range */
const grdNow = a => !!a && !!a.int && a.int.n === 'Guard';
/* Guard is only mentioned when the killzone has this action (close quarters) or a rule of an operative allows it, and that operative is still in the game */
const GRDT = ['dwma', 'phma', 'wffr', 'hkdm'];
const grdKz = () => KZ[S.cfg.kz].act.some(x => x[0] === 'guard');
const grdAny = () => [0, 1].some(s => !gbNpo(s) && alive(s).some(o => grdKz() || (isTeamOp(o) && GRDT.includes(o.tpl))));
const grdNot = () => (grdAny() ? 'not Guard, ' : '');
const grdOps = s => (s < 2 && !gbNpo(s) ? ownOps(s).filter(o => o.grd) : []);
const grdHtml = (a, o) =>
  a.int || !a.acts.length || a.atk
    ? ''
    : foeSides(a.s, a.ctrl)
        .filter(s => !(a.grd || []).includes(s) && grdOps(s).length)
        .map(
          s =>
            `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: on guard${ib('kw|guard', 'Guard explain')}</h3><p class="sm">After an action of ${esc(o.name)}, one of them can interrupt with a free Shoot or Fight action.</p><div class="acts">${grdOps(s)
              .map(x => `<button data-a="f:grd" data-s="${s}" data-id="${esc(x.id)}">${esc(x.name)}<i>interrupts</i></button>`)
              .join('')}</div></div>`,
        )
        .join('');
Object.entries({
  foe: grdHtml,
  start: (a, o) => delete o.grd,
  did: (a, o, k) => k !== 'ua:grd' && delete o.grd,
  endtp: () => g().ops.flat().forEach(o => delete o.grd),
  hit: side => (!side && !FRM && D().mode === 'shoot' && g() && grdNow(g().act) && g().act.cr === 1 ? [[1, 'Guard', 'Point-blank: Hit worsened by 1']] : []),
  click: (k, t) => {
    const a = g().act,
      s = +t.dataset.s;
    if (k !== 'grd' || !a || a.int) return false;
    const o = grdOps(s).find(x => x.id == t.dataset.id);
    if (!o || (a.grd || []).includes(s)) return false;
    push();
    (a.grd = a.grd || []).push(s);
    /* no counteraction afterwards in this Turning Point */
    o.ca = true;
    delete o.grd;
    /* Track Target, Dimensional Ambush */
    if (GRDC.includes(o.tpl) && o.order === 'C') {
      o.order = 'E';
      log(o.name + ': Engage order');
    }
    tmFree(s, o, 'Guard', {});
    return true;
  },
}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));

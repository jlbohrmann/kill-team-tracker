/* rules/orks: What the Ork kill teams (Kommandos, Nobz Mob, Wrecka Krew) have in common: Dakka and Waaagh ploys, Just a Scratch, the Bomb Squig, weapons that explode around their own operative (Boom!, Kaboom!) */
const ORK_PLOYS = {
  dakka: ['Dakka! Dakka! Dakka!', 'S', 'Ranged weapons of your operatives have Punishing.'],
  waaagh: ['Waaagh!', 'S', 'Melee weapons of your operatives have Balanced.'],
  scratch: t => ['Just a Scratch', 'F', 'That damage is ignored.', `When an attack dice inflicts Normal Dmg on one of your operatives (${t}).`],
};
const ORK_RULES = {
  dakka: { n: 'Dakka! Dakka! Dakka!', m: 's', r: 'a', ploy: 1, fx: { wr: { pun: 1 } } },
  waaagh: { n: 'Waaagh!', m: 'f', r: 'ad', ploy: 1, fx: { wr: { bal: 1 } } },
};
/* no: keys of the operatives that cannot use it */
const orkScratch = no => ({ at: 'res strike', if: () => (no.includes((dOp(atkVictimSide()) || {}).tpl) ? 'Not for this operative' : rCut(atkVictimSide()) || ((D().res || {}).f || {}).ct ? 'Another rule already lowers the damage' : atkNum('normal') ? '' : 'Only against Normal Dmg') });
const orkScratchDo = (n, back) => n === 'Just a Scratch' && g().act && g().act.atk && !g().act.atk.hand && cutDo(n, 'z', back);
/* ---------- the Bomb Squig of Kommandos and Wrecka Krew ---------- */
const ORK_SQUIG = {
  ab: [
    ['Explosive', 'It can also shoot with its explosives within enemy control range. It selects no target: it is always the primary target itself, never in cover or obscured.'],
    ['Boom!', 'When it is incapacitated in a battle in which it has not used its explosives: roll one or two D6. With a 4+ it performs a free Shoot action with them before it is removed.'],
    ['Stoopid', 'In the Firefight phase it always has an Engage order. It can only Charge, Dash, Fight, Reposition and Shoot, and only use the weapons of its datacard.'],
    ['Expendable', 'It does not count for the Kill Op of your opponent, nor for victory conditions or VP about escaping, surviving or being incapacitated.'],
  ],
  tok: k => ({ k: k + 'ex', wp: 'Explosives', n: 'Explosives', t: 'Limited 1: they cannot be used again in this battle.', sym: 'mine', col: '#ff9a4d', on: 'own', op: [k + 'sq'], used: 1, c: 'W' }),
  hint: k => ({ n: 'Boom!', op: [k + 'sq'], if: (a, o) => !(o.lim || {}).Explosives, t: 'Shoot with the explosives: it is the primary target itself, then every operative within 1" is hit.' }),
};
/* ---------- weapons that explode around the operative. E = { operative: { w weapon, n name of the rule, only: 1 = this weapon only explodes when it is incapacitated } }. Hooks and the entry in LASTACT ---------- */
XR.Explosive = 'It is always the primary target itself, never in cover or obscured, and can shoot within enemy control range.';
LASTACT['Boom!'] = { ploy: 1, ord: 1, only: ['sht'], no: [], t: () => 'a free Shoot action with its bombs: it is the primary target itself.' };
const orkBoom = (is, team, E) => {
  const X = (s, o) => (is(s) && o && isTeamOp(o) && E[o.tpl]) || null,
    left = (o, x) => !!x && !(o.lim || {})[x.w],
    ofW = (x, n) => !!x && (n || '') === x.w,
    boom = a => !!(a && a.int && Object.values(E).some(x => x.n === a.int.n));
  /* the shot that is made now explodes around the operative itself */
  const now = () => {
    const a = g() && g().act,
      o = a && actOp(),
      x = o && X(a.s, o);
    return !!(x && a.atk && a.atk.k === 'sht' && ofW(x, D().aw.n) && (boom(a) || !(x.only || x.near)));
  };
  return {
    last: Object.fromEntries(Object.values(E).filter(x => !LASTACT[x.n]).map(x => [x.n, { team, ploy: 1, ord: 1, only: ['sht'], no: [], t: () => `a free Shoot action with ${x.w}: it is the primary target itself.` }])),
    hooks: {
      only: a => (a && now() && !(a.atk.hit || []).length ? [a.s, a.id] : null),
      shtCr: (a, o) => left(o, X(a.s, o)) && (boom(a) || !(X(a.s, o).only || X(a.s, o).near)),
      cond: c => (!FRM && g() && g().act && now() && D().as === D().ds && D().aop == D().dop ? Object.assign({}, c, { cover: 'none', obs: false, smk: '' }) : null),
      wpWhy: (a, o, w) => {
        const x = X(a.s, o);
        if (!x) return '';
        if (boom(a)) return ofW(x, w[0]) ? '' : `${x.n}: only ${x.w}`;
        if (ofW(x, w[0])) return x.only ? `only with ${x.n}, when it is incapacitated` : x.near && a.cr === 1 ? CRWHY : '';
        return a.cr === 1 && w[1] === 'R' && !x.near && !x.only ? CRWHY : '';
      },
      inc: (s, o) => {
        const x = X(s, o);
        if (left(o, x) && !(o.ork || 0)) {
          o.ork = 1;
          tmAskQ(s, 'orkb', x.n, { op: o.id });
        }
      },
      uninc: (s, o) => delete o.ork,
      ...pendH({
        orkb: {
          h: (p, b) => `<h3 style="color:${col(p.s)}">${esc(p.n)}${nib(p.n, p.s)}</h3><p class="sm">${esc(opAt(p.s, p.op).name)} is incapacitated. It explodes if any D6 is a 4+.</p><div class="acts">${b('2', '🎲 Roll 2D6', 'pri')}${b('1', '🎲 Roll 1D6')}${b('y', 'Real dice: 4+')}${b('n', 'No explosion')}</div>`,
          do: (p, v) => {
            const R = v === '2' ? [d6(), d6()] : v === '1' ? [d6()] : [],
              ok = v === 'y' || R.some(r => r > 3),
              o = opAt(p.s, p.op);
            log(`${p.n}: ${R.length ? R.join(', ') + ', ' : ''}${ok ? 'it explodes' : 'no effect'}`);
            if (ok) tmFree(p.s, o, p.n, {});
          },
        },
      }),
    },
  };
};

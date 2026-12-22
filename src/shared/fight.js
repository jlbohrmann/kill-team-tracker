/* shared/fight: shows a fight one success at a time, used by the example games (FI in example/06-commands.js) and the dice helper (dice/roller.js).
   sides = [attacker, defender], each { n: name, c: colour, w: wounds at the start, m: maximum }
   steps = { s: 0 | 1 (who acts), k: kind, d: damage suffered, t: sentence below, h: wounds the striker regains }
   kinds: 'n' normal strike, 'c' critical strike, 'bn' / 'bc' blocks a normal / critical success, 'dev' Devastating; a string = a remark.
   The wounds left are calculated here. Names and sentences are HTML. */
function fightList(sides, steps) {
  const w = sides.map(x => x.w),
    TX = {
      n: 'strikes with a normal success',
      c: 'strikes with a <b class="fl-c">critical</b> success',
      dev: 'hits with Devastating before the first strike',
    };
  return `<ol class="fl">${steps
    .map(x => {
      if (typeof x === 'string') return `<li class="fl-t">${x}</li>`;
      const a = sides[x.s],
        o = 1 - x.s,
        b = sides[o],
        note = x.t ? `<div class="fl-n">${x.t}</div>` : '';
      if (x.k[0] === 'b')
        return `<li style="--c:${a.c}"><div class="fl-h"><span><b>${a.n}</b> blocks</span></div><div class="fl-n">${b.n} loses one ${x.k === 'bc' ? 'critical' : 'normal'} success, nobody suffers damage.</div>${note}</li>`;
      w[o] = Math.max(0, w[o] - x.d);
      if (x.h) w[x.s] = Math.min(a.m, w[x.s] + x.h);
      return `<li style="--c:${a.c}"><div class="fl-h"><span><b>${a.n}</b> ${TX[x.k]}</span><b class="fl-d">${x.d} damage</b></div><div class="fl-w"><span>${b.n}</span><i><u style="width:${(w[o] / b.m) * 100}%;background:${b.c}"></u></i><span>${w[o] ? `${w[o]} of ${b.m} wounds left` : '<b>incapacitated</b>'}</span></div>${note}</li>`;
    })
    .join('')}</ol>`;
}

/* ui/example-look: What the example missions take from the tracker, so that both always look alike: orders, health bars, tokens, effects, weapon tables, dice, colours of the kinds of rules */
/* The example files have their own scope: they call these functions as KT_UI.x. A change of the look belongs to the function named here, never to a copy in src/example. */
window.KT_UI = (() => {
  /* short key of a token in the example steps (o.tok) -> team ('*' = every team), key and level in TOKT */
  const TOK = {
    poison: ['plague-marines', 'poison'],
    g0: ['goremonger', 'gore', 0],
    g1: ['goremonger', 'gore', 1],
    g2: ['goremonger', 'gore', 2],
    bleed: ['goremonger', 'bleed'],
    blaze: ['sanctifiers', 'blaze'],
    doused: ['sanctifiers', 'doused'],
    orator: ['sanctifiers', 'orator'],
    cad: ['*', 'carry'],
  };
  const tok = c => {
    const t = TOK[c],
      D = t && (TOKT[t[0]] || []).find(x => x.k === t[1]);
    return D ? { D, v: t[2] == null ? 1 : t[2] } : null;
  };
  /* ranged or melee weapon: the datacards of the teams and NPOs know it */
  let WTY = null;
  const wty = (n, r) => {
    if (!WTY) {
      WTY = {};
      Object.values(TD)
        .flatMap(t => t.ops)
        .concat(Object.values(NPOD).map(d => ({ wp: d[9] })))
        .forEach(o => (o.wp || []).forEach(w => (WTY[w[0].toLowerCase()] = w[1])));
    }
    return /Range \d|Torrent|Blast/.test(r) ? 'R' : WTY[n.toLowerCase()] || WTY[n.toLowerCase().replace(/ \(.*\)$/, '')] || (/rifle|gun|pistol|bolter|grenade|launcher|cannon|flamer|spit|volley/i.test(n) ? 'R' : 'M');
  };
  /* kind of source of a rule by the key of its text; '' = it gets no badge (core rules, weapon rules, missions) */
  const KEYC = { tf: 'R', cts: 'R', cdx: 'S', ctx: 'R', ta: 'A', fe: 'E', eq: 'E' };
  const kind = (k, t) => {
    const r = String(k).split('|');
    if (r[0] === 'tp') return ((TD[r[1]] || { ploys: [] }).ploys.find(p => p[0] === r.slice(2).join('|')) || [])[1] || 'S';
    if (r[0] === 'kw') return (KWI[r[1]] && /^[SFRAE]$/.test(catOf(KWI[r[1]][3])) && catOf(KWI[r[1]][3])) || '';
    return KEYC[r[0]] || '';
  };
  return {
    ordSym,
    TSYM,
    tok,
    kind,
    catOf,
    srcB,
    col: c => SRC[c][1],
    dark: s => SIDEC[s === 'npo' ? 3 : +s][1],
    hpBar: o => hpBar({ w: o.w, mw: o.mw, inc: false }),
    /* symbols beside the health bar; pk = attribute that opens the explanation */
    tokBar: (l, pk) =>
      l
        .map(c => [c, tok(c)])
        .filter(x => x[1])
        .map(([c, { D, v }]) => `<button type="button" class="tkb" style="--t:${esc(D.col)}" ${pk(c)} title="${esc(tokName(D, v))}" aria-label="${esc(tokName(D, v))}">${tokSvg(D, v)}</button>`)
        .join(''),
    tokInfo: c => {
      const x = tok(c);
      return x && { n: tokName(x.D, x.v), c: x.D.c || 'R', col: x.D.col, svg: tokSvg(x.D, x.v) };
    },
    /* an effect with the badge of its kind */
    chip: (c, n, sh, bad, attr) => `<${attr ? 'button type="button"' : 'span'} class="fxc${bad ? ' bad' : ''}" style="--s:${SRC[c][1]}" ${attr || ''}>${srcB(c)}<span>${esc(n)}${sh ? ` <b>${esc(sh)}</b>` : ''}</span></${attr ? 'button' : 'span'}>`,
    /* weapons of the example: { n, a, h, d: 'normal/critical', r } */
    wpTable: l => wpTable({ wp: l.map(w => [w.n, wty(w.n, w.r), w.a, w.h, ...String(w.d).split('/'), w.r]) }),
  };
})();

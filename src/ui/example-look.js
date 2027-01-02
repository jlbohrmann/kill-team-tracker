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
    bwm: ['*', 'carry'],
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
  /* datacards of the example missions: always those of the tracker, never a copy.
     { n, base, apl, mv, sv, w, wp: [{ n, a, h, d, r }], ab: [[name, text]], beh: [name, text], ctl } */
  const wex = w => ({ t: w[1], n: w[0], a: w[2], h: w[3], d: w[4] + '/' + w[5], r: w[6] || '' });
  const abs = l => (l || []).map(a => [a[0], esc(a[1])]);
  const behT = (b, nemesis) => [b.n, `${nemesis ? 'Always Engage (NEMESIS NPO).' : esc(b.ord)} It performs the first action that is possible:<ol>${b.acts.map(a => `<li>${esc(a)}</li>`).join('')}</ol>${esc(b.tgt)}`];
  /* wp: names of the selected weapons (without it: all); mod: rules that equipment adds to a weapon; add: weapons from equipment */
  const card = (team, k, o) => {
    const t = TD[team].ops.find(x => x.k === k),
      { wp, mod, add } = o || {},
      l = t.wp.filter(w => !wp || wp.includes(w[0])).map(wex);
    if (wp && l.length !== wp.length) throw new Error('example datacard ' + k + ': unknown weapon');
    l.forEach(w => mod && mod[w.n] && (w.r += (w.r ? ', ' : '') + mod[w.n]));
    return { team, n: t.n, base: t.base + ' mm', apl: t.apl, mv: t.mv, sv: t.sv, w: t.w, wp: l.concat((add || []).map(wex)), ab: abs(t.ab) };
  };
  /* NPO of the Core Book / of the Nemesis Dossier / fixed NPO of a mission pack */
  const npo = (k, wp, base) => {
    const t = npoTpl(k);
    return { n: t.n.replace(/, (.*)/, ' ($1)'), base: base + ' mm', apl: t.apl, mv: t.mv, sv: t.sv, w: t.w, wp: t.wp.filter(w => !wp || wp.includes(w[0])).map(wex), ab: NPOW[k].two ? [['Two actions', esc(NPOW[k].x)]] : [], beh: behT(BEH[NPOC[k][5]]) };
  };
  const nnpo = k => {
    const d = NPOD[k];
    return { n: d[1], base: parseInt(d[12]) + ' mm', apl: d[2], mv: d[3], sv: d[4], w: d[5], wp: d[9].map(wex), ab: abs(d[11]).concat([['Points', fpt(d[6]) + ' of the NPO budget.']]), beh: behT(behOf(d[7])) };
  };
  const core = no => abs(NCORE.filter(c => !(no || []).includes(c[0])).map(c => [c[1], c[2]]));
  const fixed = k => {
    const d = NFIX[k];
    return { nem: d.sz ? 1 : 0, n: d.n, base: d.base + ' mm', apl: d.apl || 2, ctl: d.ctl, mv: d.mv, sv: d.sv, w: d.w, wp: d.wp.map(wex), ab: abs(d.ab).concat(d.sz ? core(['tower']) : []), beh: behT(behOf(d.beh), d.sz) };
  };
  /* Nemesis operative: key of an example of the book or a selection { name, alg, sz, wp, mod, tr }; npo: played by its behaviour */
  const nemesis = (c, base, isNpo) => {
    c = Object.assign({}, typeof c === 'string' ? NPRE[c] : c);
    const P = nemProf(c);
    return Object.assign(
      { nem: 1, alg: c.alg, algN: P.al[1], n: c.name + (c.nick ? ` "${c.nick}"` : ''), base: base + ' mm', apl: isNpo ? 3 : 5, ctl: P.Z.ctl, mv: P.Z.mv, sv: P.Z.sv, w: P.Z.w, wp: P.wp.map(wex) },
      { ab: abs([[P.al[1], P.al[2]]].concat(c.tr.map(x => [NTRI[x][1], NTRI[x][2]]))).concat(core()) },
      isNpo ? { beh: behT(behOf(c.beh), 1) } : {},
    );
  };
  /* text of a rule by its name, as in the info boxes of the tracker: { t, s, h }; ctx as for the tappable words */
  const rule = (n, ctx) => {
    if (!GLN) glBuild();
    const b = glBare(n),
      l = GLN[b] || [],
      x = l.find(y => y.team && ctx.teams.includes(y.team)) || l.find(y => (y.pack && y.pack === ctx.pack) || (y.nm && y.nm === ctx.nm)) || l.find(y => y.any || (y.nem && ctx.nem)),
      e = x ? null : KW.find(y => new RegExp('^(?:' + y[1] + ')$').test(b));
    return x ? infoContent(x.k) : e ? infoContent(kwKey(e)) : null;
  };
  const rgOf = k =>
    k === 'obj'
      ? { obj: 0 }
      : k === 'smoke'
        ? { rg: [1, 'Area of smoke'] }
        : PLEQ[{ mine: 'mines' }[k] || k] || Object.values(TMKT).flat().find(M => M.k === k) || {};
  const facs = team => TD[team].fac.map(f => [f[0], esc(f[1])]);
  return {
    card,
    npo,
    nnpo,
    fixed,
    nemesis,
    rule,
    facs,
    tactic: n => esc(CTX[n]),
    ordSym,
    opsRow: exOpsRow,
    TSYM,
    tok,
    kind,
    catOf,
    srcB,
    col: c => SRC[c][1],
    dark: s => SIDEC[s === 'npo' ? 3 : +s][1],
    hpBar: o => hpBar({ w: o.w, mw: o.mw, inc: false }),
    /* symbols beside the health bar; pk = attribute that opens the explanation */
    dieBox,
    fxBoth,
    afList,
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
    /* the distance that the rule of a marker or equipment uses (plRg in rules/placing); k = its key in the example or 'obj' = an objective marker */
    range: k => plRg(rgOf(k)),
    rangeTxt: k => plRgHtml(rgOf(k)),
    unit: () => K.cmd('unit'),
    wty,
    wpTable: l => wpTable({ wp: l.map(w => [w.n, wty(w.n, w.r), w.a, w.h, ...String(w.d).split('/'), w.r]) }),
  };
})();

/* rules/glossary: Names of ploys, faction rules, abilities, equipment, ops, missions and traits as tappable keywords; which rule a name means in its context */
/* The names come from the data (TD, EQUIP, PACKS, NMIS, NTR ...), so new teams and missions are tappable without extra work.
   GLN: name -> list of { k: key of the info pop-up, team } ; a single word is only tappable where its rule can be meant (see glPick). */
let GLN = null,
  GLRE = null;
const glBare = n => String(n).replace(/ \(\d?AP\)$/, '').replace(/ \(2x\)$/, '').replace(/^(Utility|Explosive): /, '');
/* parts of the Sanguavitae rule and the doctrines are used by their own name */
const GLSANG = ['Rejuvenate', 'Mania', 'Fury', 'Rake', 'Surge', 'Rage'];
/* names of the weapon rules of a team that have their text in XR (dice/team-helpers) */
const xrOf = t => [...new Set(t.ops.flatMap(o => o.wp.flatMap(w => w[6].split(', '))))].filter(n => n in XR);
/* operatives are also called without the name of their team: Sanctifier Confessor = Confessor. Only where no other operative of the team has the short name */
function glShort(l) {
  const first = (n, k) => n.split(' ').slice(0, k).join(' '),
    last = n => n.split(' ').pop(),
    sh = l.map(n => {
      const w = n.split(' ');
      for (let k = w.length - 1; k > 0; k--) if (l.filter(x => x !== n && first(x, k) === first(n, k)).length) return w.slice(k).join(' ');
      return w.length > 1 && l.filter(x => last(x) === last(n)).length > 3 ? w.slice(0, -1).join(' ') : '';
    });
  return sh.map(n => (n && sh.filter(x => x === n).length === 1 && !l.includes(n) ? n : ''));
}
/* a name and its plural */
const glMany = n => (/[a-rt-xz]$/.test(n) ? [n, n + 's'] : [n]);
function glBuild() {
  GLN = {};
  const put = (n, k, x) => {
    n = glBare(n);
    /* has its own entry in KW; another team can have an ability with the name of a Chapter Tactic (Hardy) */
    if (KWEX.test(n) && !(CTX[n] && x && x.team)) return;
    (GLN[n] = GLN[n] || []).push(Object.assign({ k }, x));
  };
  Object.entries(TD).forEach(([team, t]) => {
    t.ploys.forEach(p => put(p[0], 'tp|' + team + '|' + p[0], { team }));
    t.fac.forEach((f, i) => put(f[0], f[0] === 'Chapter Tactics' ? 'cts' : 'tf|' + team + '|' + i, { team }));
    const ab = t.ops.flatMap(o => o.ab.map(a => a[0]));
    /* weapon rules of the team; an ability with the same name says more */
    xrOf(t).forEach(n => ab.includes(n) || put(n, 'xr|' + team + '|' + n, { team }));
    t.eq.forEach(e => put(e[0], 'fe|' + team + '|' + e[0], { team }));
    const seen = {};
    t.ops.forEach((o, i) =>
      o.ab.forEach((a, j) => {
        if (seen[a[0]] === a[1]) return;
        seen[a[0]] = a[1];
        put(a[0], 'ta|' + team + '|' + i + '|' + j, { team });
      }),
    );
  });
  if (TD['angel-of-death']) {
    put('Chapter Tactic', 'cts', { team: 'angel-of-death' });
    Object.keys(CDX).forEach(n => put(n, 'cdx|' + n, { team: 'angel-of-death' }));
  }
  if (TD.goremonger) GLSANG.forEach(n => put(n, 'kw|sang', { team: 'goremonger' }));
  EQUIP.forEach(e => {
    const n = glBare(e[1]);
    put(n, 'eq|' + e[0], { any: 1 });
    put(/s$/.test(n) ? n.slice(0, -1) : n + 's', 'eq|' + e[0], { any: 1 });
  });
  put('Ammo Resupply', 'eq|ammo', { any: 1 });
  put('Utility Grenades', 'eq|smoke', { any: 1 });
  put('Explosive Grenades', 'eq|frag', { any: 1 });
  /* newest pack first: its op is meant when no pack is selected */
  Object.entries(PACKS).reverse().forEach(([pk, P]) => {
    packOps(pk).forEach(n => {
      put(n, 'o|' + pk + '|' + n, { pack: pk, op: n });
      const X = OPX[pk] && OPX[pk][n];
      ((X && X.act) || []).forEach(a => a[0] !== n && put(a[0], 'o|' + pk + '|' + n, { pack: pk, op: n }));
    });
  });
  Object.keys(MISSIONS).forEach(k => {
    put('Mission ' + MISSIONS[k][0], 'ms|' + k, { any: 1 });
    put(MISSIONS[k][0], 'ms|' + k, { ms: k });
  });
  Object.values(KZ).forEach(z => (z.rules || []).forEach((r, i) => /^([A-Z]\w+ Stronghold|Broken vent and gaps)$/.test(r[0]) && put(r[0], 'kz|' + z.n + '|' + i, { any: 1 })));
  NTR.forEach(t => put(t[1], 'nr|' + t[0], { nem: 1 }));
  Object.entries(NALG).forEach(([k, a]) => put(a[1], 'nr|' + k, { nem: 1 }));
  Object.entries(BEHN).forEach(([k, b]) => k !== 'ARC' && put(b.n, 'nr|beh-' + k, { beh: 1, nem: 1 }));
  Object.entries(BEH).forEach(([k, b]) => put(b.n, 'nr|beh-' + k, { beh: 1, pve: 1 }));
  /* abilities of NPOs: only distinctive names; "Small" or "Shield" always stand right before their own text */
  Object.entries(Object.assign({}, NPOD, NFIX)).forEach(([k, d]) =>
    (Array.isArray(d) ? d[11] : d.ab).forEach((a, i) => (/ /.test(a[0]) || a[0] === 'Unrelenting') && !/^(Heavy|Magna)/.test(a[0]) && put(a[0], 'na|' + k + '|' + i, { nem: 1 })),
  );
  Object.entries(NMIS).forEach(([k, M]) => {
    if (!KZ[M.kz || 'volkus']) return;
    put(M.n, 'nm|' + k, { nem: 1, nm: k });
    (M.act || []).forEach(a => put(a[0], 'nm|' + k, { nm: k, own: 1 }));
    (M.rules || []).forEach(r => {
      if (/^(NPOs|NPO activation|Objective Markers|Terrain Features|Threat Principle|Player order|Escape)$/.test(r[0])) return;
      r[0].split('/').forEach(n => put(n, 'nm|' + k, { nm: k, own: 1 }));
      if (r[0] === 'Reserve') ['in reserve', 'outflanking', 'Outflanking'].forEach(n => put(n, 'nm|' + k, { nm: k, own: 1 }));
    });
  });
  /* operatives last: a rule with the same name goes first */
  Object.entries(TD).forEach(([team, t]) => {
    const sh = glShort(t.ops.map(o => o.n));
    t.ops.forEach((o, i) => [o.n, sh[i]].filter((n, j, a) => n && a.indexOf(n) === j && n !== 'Player').forEach(n => glMany(n).forEach(v => put(v, 'dct|' + team + '|' + o.k, { team, opn: 1 }))));
  });
  Object.entries(NPOC).forEach(([k, c]) => c[0] !== 'Guardian' && glMany(c[0]).forEach(v => put(v, 'dcn|' + k, { pve: 1, opn: 1 })));
  Object.entries(NPOD).forEach(([k, d]) => d[1] !== 'Guardian' && glMany(d[1]).forEach(v => put(v, 'nd|' + k, { nem: 1, opn: 1 })));
  Object.entries(NFIX).forEach(([k, d]) => [d.n, d.n.replace(/ Infestation$/, '')].filter((n, j, a) => a.indexOf(n) === j).forEach(n => glMany(n).forEach(v => put(v, 'nd|' + k, { nem: 1, opn: 1 }))));
  const esR = n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
    L = Object.keys(GLN).sort((a, b) => b.length - a.length),
    alt = f => L.filter(f).map(esR).join('|'),
    end = '(?![A-Za-zÄÖÜäöüß])';
  /* names of several words first, then the fixed keywords, then single words. Group 1 = name, last group = single word */
  /* a name can also begin with an apostrophe (’Eavy Armour) */
  const beg = '(?:\\b|(?=’))(',
    more = n => /[ -]/.test(n);
  GLRE = new RegExp(beg + alt(more) + ')' + end + '|' + KW.map(e => '\\b(' + e[1] + ')' + end).join('|') + '|' + beg + alt(n => !more(n)) + ')' + end, 'g');
}
/* names of all Crit Ops and Tac Ops of a pack */
const packOps = pk => {
  const P = PACKS[pk];
  return P ? P.crit.concat(...Object.values(P.tac || {})).map(c => c[0]) : [];
};
/* what is on the screen: teams in the game, Nemesis or co-op, pack, mission. The example game passes its own */
function glCtx(root, x) {
  if (x) return x;
  const G = g(),
    C = S.cfg,
    c = {
      teams: C.p.map(p => p.team).filter(Boolean),
      g: G,
      nem: nem(),
      pve: cpve(),
      pack: C.pack,
      nm: nem() ? (G && G.nm) || nmId() : '',
      ms: cpve() ? C.mission : '',
      /* single-word ops: only the Crit Op and revealed Tac Ops, so a hidden Tac Op is never given away */
      ops: [C.crit].concat([0, 1].map(s => (G && (G.tacRev[s] || G.over) ? tacName(s) : ''))).filter(Boolean),
    };
  /* setup, its steps and the tutorial name the ops to choose from: every op of the pack is meant */
  if (root.id === 'setup' || root.id === 'tut' || (root.id === 'step' && G && /^pre-/.test(G.step))) c.ops = packOps(c.pack);
  /* free mode: also the teams selected there */
  if (freeIs()) {
    c.teams = c.teams.concat(S.free.team.filter(t => TD[t] && !c.teams.includes(t)));
    c.nem = c.nem || S.free.team.includes(FREETM);
  }
  if (root.id === 'info-b' || root.id === 'info-s') {
    const r = String(INFO_CUR).split('|');
    c.self = INFO_CUR;
    c.title = ($('info-t') || {}).textContent;
    if (/^(tp|tf|tr|ta|fe|xr|dct|opt)$/.test(r[0])) c.teams = [r[1]];
    else if (/^(p|xfr|xdc|fx)$/.test(r[0]) && C.p[+r[1]]) c.teams = [C.p[+r[1]].team];
    else if (/^(ctx|cts|cdx|ch)$/.test(r[0])) c.teams = ['angel-of-death'];
    else if (r[0] === 'kw') c.teams = [{ sang: 'goremonger', gore: 'goremonger', bleed: 'goremonger', pois: ['plague-marines', 'raveners'].find(t => c.teams.includes(t)) || 'plague-marines', crush: 'raveners', deto: 'death-korps', concp: ['death-korps', 'tempestus-aquilons'].find(t => c.teams.includes(t)) || 'death-korps', salvo: 'tempestus-aquilons', nfrag: 'vespid-stingwings', nbomb: 'vespid-stingwings', nfall: 'vespid-stingwings', skyt: 'vespid-stingwings', tox: 'plague-marines', serm: 'sanctifiers', orat: 'sanctifiers', blaze: 'sanctifiers', dous: 'sanctifiers' }[r[1]]].concat(c.teams).filter(Boolean);
    else if (r[0] === 'su' && r[1] === 'pack') {
      c.pack = r[2];
      c.ops = packOps(r[2]);
      c.teams = [];
    } else if (r[0] === 'o') {
      c.pack = r[1];
      c.ops = [r[2]];
    } else if (/^(nm|nd|nr|na)$/.test(r[0])) {
      c.nem = !/^beh-[BM]$/.test(r[1]);
      if (r[0] === 'nd' || r[0] === 'na') c.teams = [];
      if (r[0] === 'nm') c.nm = r[1];
    }
    /* general explanations name examples of all teams, whoever is playing (Miracle, Medikit ...) */
    if (/^(su|src|wrs|kw)$/.test(r[0]) && r[1] !== 'pack') (c.own = c.teams), (c.teams = c.teams.concat(Object.keys(TD).filter(t => !c.teams.includes(t))));
  }
  return c;
}
/* the team a piece of text belongs to: marked with data-kwt, or the only side with buttons in the same card */
function glTeam(el, root) {
  const m = el.closest('[data-kwt]');
  if (m) return m.dataset.kwt;
  for (let e = el; e && e !== root; e = e.parentElement) {
    const s = new Set([...e.querySelectorAll('[data-s]')].map(b => b.dataset.s).filter(v => /^[01]$/.test(v)));
    if (s.size === 1) return (S.cfg.p[+[...s][0]] || {}).team;
    if (s.size > 1) return '';
  }
  return '';
}
/* the ability of another team with the name of a Chapter Tactic: only where the Angels of Death are not meant */
function glSame(n, c, el, root) {
  const l = (GLN[n] || []).filter(x => x.team && c.teams.includes(x.team));
  if (!l.length) return '';
  const y = c.teams.includes('angel-of-death') ? l.find(x => x.team === glTeam(el, root)) : l[0];
  return y ? y.k : '';
}
/* key of the info pop-up for a name at this place, or '' if the word is not meant as a rule here */
function glPick(n, c, el, root, before, after) {
  /* names of operatives: only of the kill teams that are meant here */
  const l = (GLN[n] || []).filter(x => !x.opn || (x.team ? (c.own || c.teams).includes(x.team) : (x.nem && c.nem) || (x.pve && c.pve))),
    one = !/ /.test(n);
  if (!l.length) return '';
  let f = l;
  if (one) {
    f = l.filter(x => x.any || (x.team ? c.teams.includes(x.team) : x.op ? x.pack === c.pack && c.ops.includes(x.op) : x.own ? x.nm === c.nm : x.ms ? x.ms === c.ms : (x.nem && c.nem) || (x.pve && c.pve)));
    /* part of a longer name: Intercessor Grenadier, Sanctifier Cherub, Assault Intercessor */
    if (f.some(x => x.team) && (/(Intercessor|Sanctifier|Marine|Cult) $/.test(before) || (/^cdx/.test(f[0].k) && /^( [A-Z]|-)/.test(after)))) return '';
    if (n === 'Farstalker' && /^ Kinband/i.test(after)) return ''; // the team, not its ploy
    if (n === 'Flail' && /^ of/.test(after)) return '';
    if (/^(Defence|Offence)$/.test(n) && /^( (dice|\d)|\/)/.test(after)) return '';
    if (n === 'Guardian' && !/[Bb]ehaviour/.test((el.parentElement || el).textContent)) return '';
  } else {
    const own = l.filter(x => (x.pack && x.pack === c.pack) || (x.nm && x.nm === c.nm));
    if (own.length) f = own;
    else if (l.every(x => x.own)) return '';
  }
  if (f.length > 1 && f.some(x => x.team)) {
    const t = glTeam(el, root),
      y = f.find(x => x.team && x.team === t) || c.teams.map(q => f.find(x => x.team === q)).find(Boolean);
    if (y) return y.k;
  }
  return f.length ? f[0].k : '';
}
/* in a game the name opens the datacard of that operative, with the weapons it has; "Warrior 2" is one name. Several of the same kind without a number: the general datacard */
function glInGame(k, t, after, G, team) {
  const [, tm, tp] = k.split('|'),
    s = [0, 1].filter(i => teamOf(i) === tm),
    nr = (after.match(/^ \d+(?![\d/"])/) || [''])[0],
    l = s.flatMap(i => (G.ops[i] || []).filter(o => o.tpl === tp).map(o => [i, o])),
    o = nr ? l.filter(x => x[1].name.endsWith(nr)) : l;
  return o.length === 1 && (s.length < 2 || team !== '') ? ['xdc|' + o[0][0] + '|' + o[0][1].id, nr && !o[0][1].name.endsWith(t + nr) ? t : t + nr] : [k, t];
}
/* info button for a rule known by its name, for buttons and check boxes whose text cannot be tappable. s = player who has it */
function nib(n, s) {
  if (!GLN) glBuild();
  const t = teamOf(s),
    b = glBare(n),
    e = KW.find(x => new RegExp('^(?:' + x[1] + ')$').test(b)),
    x = (GLN[b] || []).find(y => !y.team || y.team === t) || (GLN[b] || [])[0];
  return e && !(/^=ctx/.test(e[0]) && x && x.team === t) ? ib(kwKey(e), n + ' explain') : x ? ib(x.k, n + ' explain') : '';
}
/* pop-ups of the names: tp ploy, tf faction rule (tr: by its name instead of its number), ta ability, cdx doctrine, na NPO ability, kz killzone rule, ms Joint Ops mission, xr weapon rule of a team, wrs all weapon rules */
function glInfo(r) {
  const ty = r[0],
    td = TD[r[1]],
    team = esc(TEAM[r[1]] || r[1] || '');
  if (ty === 'tp') return td && td.ploys.some(p => p[0] === r[2]) ? ployInfo(-1, r[2], r[1]) : null;
  if (ty === 'tf') {
    const f = td && td.fac[+r[2]];
    return f ? { t: f[0], s: 'Faction rule · ' + team, h: `<p>${esc(f[1])}</p>${srcLinks(r[1])}` } : null;
  }
  if (ty === 'tr') {
    const i = td ? td.fac.findIndex(f => f[0] === r[2]) : -1;
    return i < 0 ? null : glInfo(['tf', r[1], i]);
  }
  if (ty === 'ta') {
    const o = td && (td.ops[+r[2]] || td.ops.find(x => x.k === r[2])),
      a = o && o.ab[+r[3]];
    if (!a) return null;
    const w = td.ops.filter(x => x.ab.some(y => y[0] === a[0] && y[1] === a[1])).map(x => x.n);
    return { t: a[0], s: 'Operative ability · ' + team, h: `<p class="hint">${esc(w.join(', '))}</p><p>${esc(a[1])}</p>${srcLinks(r[1])}` };
  }
  if (ty === 'xr') return XR[r[2]] ? { t: r[2], s: 'Weapon rule · ' + team, h: `<p>${esc(XR[r[2]])}</p>${srcLinks(r[1])}` } : null;
  if (ty === 'cdx') return CDX[r[1]] ? { t: r[1], s: 'Combat Doctrine · Angels of Death', h: `<p>${esc(chText('Combat Doctrine', r[1]))}</p>${srcLinks('angel-of-death')}` } : null;
  if (ty === 'na') {
    const d = NPOD[r[1]],
      f = NFIX[r[1]],
      a = (d ? d[11] : f ? f.ab : [])[+r[2]];
    return a ? { t: a[0], s: 'NPO ability · ' + esc(d ? d[1] : f.n), h: `<p>${esc(a[1])}</p>${srcLine('nemo')}` } : null;
  }
  if (ty === 'kz') {
    const zk = Object.keys(KZ).find(k => KZ[k].n === r[1]),
      z = KZ[zk],
      x = z && z.rules[+r[2]];
    return x ? { t: x[0], s: 'Killzone rule · ' + esc(z.n), h: `<p>${esc(x[1])}</p>${srcLine(zk)}` } : null;
  }
  if (ty === 'ms') {
    const m = MISSIONS[r[1]];
    return m ? { t: m[0], s: 'Joint Ops mission · Core Book', h: `${misHtml(m[4]) || `<p>${esc(m[2])}</p>`}<p>NPO wounds: up to ${m[1]} in total.</p>${srcLine('joint')}` } : null;
  }
  if (ty === 'wrs')
    return {
      t: 'Weapon rules',
      s: 'Weapon rule · Core Rules',
      h: `<dl class="idl">${KW.filter(e => /^Weapon rule/.test(e[3] || ''))
        .map(e => [e[2], e[4]])
        .concat(Object.keys(XR).filter(n => !KWEX.test(n)).map(n => [n, XR[n]]))
        .map(e => `<dt>${esc(e[0])}</dt><dd>${esc(e[1])}</dd>`)
        .join('')}</dl>${srcLine(APX)}`,
    };
  return null;
}
/* info key of an action button */
function actKey(k) {
  if (k === 'door') return 'kw|doorf';
  if (k !== 'mis') return KWI[k] ? 'kw|' + k : '';
  const G = g();
  return nem() ? 'nm|' + G.nm : cpve() ? 'ms|' + S.cfg.mission : opInfo(S.cfg.pack, S.cfg.crit) ? opKey(S.cfg.crit) : 'kw|misa';
}

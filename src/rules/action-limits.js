/* rules/action-limits: Which actions, orders and weapons are possible right now, with the reason if not */
/* Core rules: actions that exclude each other within one activation (first action -> actions that are then impossible, both ways) */
const EXCL = {
  rep: ['fb', 'chg'],
  dash: ['chg'],
  fb: ['rep', 'chg'],
  chg: ['rep', 'dash', 'fb'],
  pick: ['place'],
};
const ACTN = { rep: 'Reposition', dash: 'Dash', fb: 'Fall Back', chg: 'Charge', sht: 'Shoot', fgt: 'Fight', pick: 'Pick Up Marker' };
/* Dash and Spray contains a free Dash and a free Shoot */
/* Door Fight is treated as a Fight action */
const sameAct = (x, k) => x === k || (/^(fgt|door)$/.test(x) && /^(fgt|door)$/.test(k));
const didAct = (a, k) => a.acts.some(x => sameAct(x[0], k) || (x[0] === 'ua:das' && (k === 'dash' || k === 'sht')));
const heavyOf = str => {
  const m = /Heavy(?: \((Dash|Reposition) only\))?(?=,|$)/.exec(str || '');
  return m ? (m[1] === 'Dash' ? 'dash' : m[1] ? 'rep' : 'none') : '';
};
/* weapon x = [name, type, atk, hit, dmg, crit, rules] */
function wpWhy(a, o, x) {
  if (!a || x[1] !== 'R') return '';
  if (o.order === 'C' && !/\bSilent\b/.test(x[6] || '')) return 'Conceal order: only Silent weapons';
  const hv = heavyOf(x[6]);
  if (hv) {
    const m = ['rep', 'dash', 'fb', 'chg'].find(k => k !== hv && didAct(a, k));
    if (m) return 'Heavy: not after ' + ACTN[m];
  }
  return '';
}
function shootWhy(a, o) {
  const t = tplOf(a.s, o),
    L = t && t.wp ? t.wp.filter(x => x[1] === 'R') : null;
  if (!L) return o.order === 'C' ? 'Conceal order' : '';
  if (o.order !== 'C' && ['frag', 'krak'].some(k => (g().eq[a.s] || {})[k] > 0)) return '';
  if (!L.length) return 'no ranged weapon';
  const w = L.map(x => wpWhy(a, o, x));
  return w.every(Boolean) ? w[0] : '';
}
/* reason why action k (cost c) is impossible, '' = possible. twice = a rule allows it a second time */
function actWhy(a, o, k, c, apl, twice) {
  if (didAct(a, k) && !twice) return 'already performed';
  if (a.ca && k === 'guard') return 'not when counteracting';
  if (a.gth && !/^(chg|sht|fgt)$/.test(k)) return 'Gorethirst: only Charge, Shoot or Fight';
  if (k === 'chg' && o.order === 'C') return 'Conceal order';
  /* a counteraction is no activation: these restrictions do not apply there, the ones of Heavy weapons do */
  const p = !a.ca && Object.keys(EXCL).find(x => didAct(a, x) && EXCL[x].includes(k));
  if (p) return 'not after ' + ACTN[p];
  if (a.hv && /^(rep|dash|fb|chg)$/.test(k) && k !== a.hv) return 'not after shooting a Heavy weapon';
  if (k === 'sht') {
    const w = shootWhy(a, o);
    if (w) return w;
  }
  if (a.ca && c > 1) return 'only a 1AP action';
  if (actAP() + c > apl) return 'not enough AP';
  return '';
}
/* actions of a counteraction; Wrath of Vengeance allows a second, different one */
const caAP = a => (a.wr ? 2 : 1);
/* the order is chosen before the first action */
const orderLocked = a => a.acts.some(x => !x[3]);
function orderHtml(a, o, noC) {
  const lk = orderLocked(a);
  const b = (v, n, dis) =>
    `<button data-a="order" data-v="${v}" class="${o.order === v ? 'on' : ''}" ${dis || (lk && o.order !== v) ? 'disabled' : ''}>${ordSym(v)} ${n}</button>`;
  return `<p class="sm" style="margin:8px 0 4px">1. Select order: Engage or Conceal (applies until the next activation)</p><div class="seg">${b('E', 'Engage')}${b('C', 'Conceal', noC)}</div><p class="hint">${
    noC
      ? 'Towering Size: no Conceal order.'
      : lk
        ? 'The order is fixed once an action has been performed.'
        : o.order === 'E'
          ? 'Engage: all actions allowed, can counteract.'
          : 'Conceal: no Shoot (except Silent weapons), no Charge, no counteract. Not a valid target while in cover.'
  }</p>`;
}
/* a button with an info button in its corner */
const withInfo = (b, k, n) => (k ? `<span class="pw">${b}${ib(k, n + ' reveal')}</span>` : b);
/* the action buttons of an activation. costOf(k, c) and twiceOf(k) carry team rules */
function actsHtml(a, o, apl, costOf, twiceOf, extra) {
  const gone = [];
  const h = actList()
    .filter(([k]) => actShown(a, o, k))
    .map(([k, n0, c0]) => {
      const c = costOf(k, c0),
        n = actName(a, o, k, n0),
        did = a.acts.some(x => x[0] === k),
        why = (extra && extra(k)) || actWhy(a, o, k, c, apl, twiceOf(k));
      if (why && !did) gone.push([n, why]);
      return withInfo(
        did && why
          ? `<button data-a="undoact" data-k="${k}" class="done" title="Performed. Tap to take it back.">${esc(n)}<i>✓</i></button>`
          : `<button data-a="do" data-k="${k}" data-c="${c}" title="${esc(why)}" ${why ? 'disabled' : ''}>${esc(n)}<i>${c}AP</i></button>`,
        actKey(k),
        n,
      );
    })
    .join('');
  const by = {};
  gone.forEach(([n, w]) => (by[w] = (by[w] || []).concat(n)));
  const l = Object.entries(by).filter(([w]) => w !== 'not enough AP');
  return `<div class="acts">${h}${withInfo('<button data-a="do" data-k="free" data-c="0">Free action<i>0AP</i></button>', 'kw|free', 'Free action')}</div>${
    l.length ? `<p class="hint">Not possible now: ${l.map(([w, n]) => `${esc(n.join(', '))} (${esc(w)})`).join(' · ')}.</p>` : ''
  }`;
}
const doneHtml = a =>
  a.acts.length
    ? `<div class="row sm" style="margin:6px 0"><span>Performed:</span>${a.acts
        .map(
          (x, i) =>
            `<span class="chip">${esc(x[2])}${undoable(x) ? ` <button class="chx" data-a="undoact" data-i="${i}" aria-label="Take back ${esc(x[2])}">✕</button>` : ''}</span>`,
        )
        .join('')}</div>`
    : '';
const cancelBtn = a => (canUnact() ? `<button data-a="unact">${a.ca ? 'Cancel counteraction' : 'Cancel activation'}</button>` : '');
/* Gorethirst: this player may counteract with one operative with a Conceal order */
const gorethirst = s => {
  const G = g();
  return !!(G.gth && G.gth.s === s && G.gth.tp === G.tp);
};

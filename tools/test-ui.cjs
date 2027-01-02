#!/usr/bin/env node
/* Layout check of every screen: setup, all steps of all modes, every operative's activation, dice, side panels, pop-ups, tutorial, example missions,
   on several screen sizes. Teams, modes, packs, missions, NPOs and examples come from the app's own lists, so new ones are checked by themselves.
   node tools/test-ui.cjs                 one OK line, or the list of faults (exit code 1)
     --hints                              also list what is not wrong but could be leaner: duplicates, small targets, long or full screens
     --only TEXT                          only screens whose name matches TEXT (regular expression), e.g. --only "pvp fire"
     --size phone|small|mini|land|tablet|pc    one screen size; --size all for all five (default: phone and pc)
     --shots DIR                          a picture of each fault (first place it was found), fault outlined
     --screens DIR                        a picture of every screen (use with --only and --size)
     --json FILE                          everything found, for a report
     --file F                             page under test, default source/artifact.html
   Fault = page scrolls sideways, text cut off, text outside its box, text squeezed to a word per line, text or controls on top of each other, fields of one row not in line,
   weak contrast (under 4.5:1), selected buttons that look like the others, tap areas under 32 px on phones, "undefined"/"NaN" on the screen. Accepted exceptions: KNOWN below, each with its reason. */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os'), unmarked = require('./selected.cjs');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const has = n => process.argv.includes('--' + n);
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), ONLY = arg('only', ''), SHOTS = arg('shots'), SCREENS = arg('screens');
const SIZES = { phone: [390, 844], small: [360, 640], mini: [320, 568], land: [844, 390], tablet: [820, 1180], pc: [1366, 850] };
const skip = nm => ONLY && !new RegExp(ONLY).test(nm);
const USE = arg('size') === 'all' ? Object.keys(SIZES) : (arg('size') || 'phone,pc').split(',');
/* accepted exceptions: [kind, text in "where", reason] */
const KNOWN = [
  ['controls on top of each other', '#kx-next', 'example missions: the scrolling list of operatives ends above the row with Next'],
  ['controls on top of each other', '#kx-jump', 'the same list'],
  ['controls on top of each other', '#kx-prev', 'the same list'],
  ['text under a control', '#kx', 'the same list'],
  ['text under a control', 'span.dbx > button.die', 'the sign on the corner of a dice changed by a rule stands on top of it on purpose'],
  ['rule name without its text', 'Hunter in: ', 'part of Hunter Clade and Tactual Hunter, not the ability of the Ratling Hardbit'],
  ['rule name without its text', 'Vanguard in: against one of your Vanguard', 'keyword of the Hunter Clade, not the ability of the Phobos Strike Team'],
  ['rule name without its text', 'Assassin in: The Skysplinter Assassin', 'name of an operative of the Hand of the Archon, not the ability of the Brood Brothers'],
  ['rule name without its text', 'Breach in: ', 'the action, named in lists and conditions; it opens its text where it can be used'],
  ['rule name without its text', 'Mark in: Once per battle, when one of your Warriors', 'a mark of the Legionaries, not the token of the same name'],
  ['rule name without its text', 'Melta Mine in: Melta Mine Marker', 'a button; the name beside its question opens the text'],
  ['rule name without its text', 'Farstalker in: TP1: Game started', 'name of the kill team in the log'],
  ['rule name without its text', 'Rifles have', 'the weapons of the Ratlings, not the rule of the Aeldari teams'],
  ['rule name without its text', ' in: Abilities: ', 'its text stands right below'],
  ['rule name without its text', 'Farstalker Kinband', 'name of the team, not its ploy Farstalker'],
  ['rule name without its text', 'Explosives in: Explosives Marker', 'marker of the Phobos Strike Team: its i opens its own text, not the action of the Brood Brothers with this name'],
  ['rule name without its text', 'Custom in: Custom Nemesis', 'the choice of an own Nemesis, not the rule of the Phobos Strike Team'],
  ['rule name without its text', 'Assassin in: would allow the fallen Assassin', 'operative of the Sanctifiers, not the ability of the Brood Brothers'],
  ['rule name without its text', 'Turn in: Turn', 'buttons that turn a piece of equipment'],
  ['rule name without its text', 'Mark in: : select one Mark of Chaos', 'rule of the Legionaries, not the token of the same name'],
  ['rule name without its text', 'Mark in: Select one Mark of Chaos', 'the same'],
  ['rule name without its text', 'Kauyon in: , each of them once per battle', 'its text stands in the same entry'],
  ['rule name without its text', 'ul.fxu > li.fxl.bad > span > b', 'name of a token (“Omen token”), its text stands beside it'],
  ['rule name without its text', 'of your Vanguard ope', 'keyword of the Hunter Clade, not the ability of the Phobos Strike Team'],
  ['rule name without its text', 'Blessing in: Grandfather’s Blessing', 'its text stands in the same box'],
  ['rule name without its text', 'Rifles in: Rifles of the Ratlings', 'the weapons of the Ratlings, not the rule of the Aeldari teams'],
  ['rule name without its text', 'Explosive in: · Explosive Grenades', 'name of the equipment in its own box'],
  ['rule name without its text', 'Explosive in: Explosive: ', 'name of the equipment; the i of its row opens the text'],
  ['rule name without its text', 'Brawler in: Its behaviour: Brawler', 'behaviour of an NPO, explained in the same box, not the ability of this name'],
  ['rule name without its text', 'Mark in: Mark of Chaos', 'rule of the Legionaries in its own box, not the token of the same name'],
  ['rule name without its text', 'Ritual in: Blood Ritual', 'part of the Tac Op Blood Rites, not the ability of this name'],
  ['rule name without its text', 'Guidance in: of 3 or more inflicts', 'part of a longer name, not the ability of this name'],
  ['rule name without its text', 'Warrant of Trade in: Warrant of Trade: ', 'title of a fold-out box that contains the text'],
  ['rule name without its text', 'Kauyon in: , it can use the other option', 'its text stands in the same entry'],
  ['rule name without its text', 'Sanctification in: Gained through a Sanctification Orb', 'name of the equipment, not the rule of the same name'],
  ['rule name without its text', 'Kustom in: Kustom big shoota', 'part of the name of a weapon'],
  ['rule name without its text', 'Shield in: MV4 Shield', 'part of the name of the drone'],
  ['rule name without its text', 'Spot in: Spot token', 'name of the token in its own box'],
  ['rule name without its text', 'Omniscanner in: Omniscanner', 'a button; its question stands above it'],
  ['rule name without its text', 'Cool-Headed in: Cool-Headed: 0 points', 'note on a button; the rule above it opens the text'],
  ['rule name without its text', 'Blooded in: Blooded have', 'name of the kill team, not its rule'],
  ['rule name without its text', 'Coordinate in: ', 'the action of the Nemesis mission, not the ability of this name'],
  ['rule name without its text', 'Trophy in: ', 'part of the Tac Op Trophies in its own box, not the rule of this name'],
  ['rule name without its text', 'Guidance in: Empyreal Guidance', 'name of the rule in its own box, not the ability Guidance'],
  ['rule name without its text', 'Quarry in: Quarry token', 'name of the token in its own box'],
  ['text cut off in a field', 'Blessed sword & praesidium protectiva', 'the longest weapon name; the name stands in full above the field'],
  ['rule name without its text', 'span.olf.fcs > span.fxc', 'effect on the closed line of an operative; “Effects” on the opened line has its text'],
  ['rule name without its text', 'Small in: ', 'size of a Nemesis, not the rule of the Psychic Familiars'],
];
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktui-')), 'page.html');
/* the real fonts from fonts/: the replacement font is wider, so rows break at other places than on the phone */
const FDIR = path.join(__dirname, '..', 'fonts'), FCSS = fs.readFileSync(path.join(FDIR, 'fonts.css'), 'utf8').replace(/url\((.*?\.woff2)\)/g, (m, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(FDIR, f)).toString('base64')})`);
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));

/* ---------- runs in the page: checks what is visible now ---------- */
function lib() {
  const cs = e => getComputedStyle(e), R = e => e.getBoundingClientRect();
  const name = e => (e.id ? '#' + e.id : e.tagName.toLowerCase() + [...e.classList].filter(c => !/^(on|sel|x|done|u|pri)$/.test(c)).slice(0, 2).map(c => '.' + c).join('') + (e.dataset.a ? `[${e.dataset.a}]` : ''));
  const where = e => { const l = []; for (let x = e; x && x !== document.body && l.length < 4; x = x.parentElement) { l.unshift(name(x)); if (x.id) break; } const top = e.closest('#step,#setup,#tut,#score,#top,#side,#info,#kx,#ban'); return (top && !l[0].startsWith('#') ? '#' + top.id + ' … ' : '') + l.join(' > '); };
  const CTRL = 'button,select,input,textarea,summary';
  const isCtl = e => e.matches(CTRL) && !e.matches('.ib');
  const boxed = e => { const s = cs(e); return (parseFloat(s.borderLeftWidth) && parseFloat(s.borderRightWidth) && s.borderLeftColor !== 'rgba(0, 0, 0, 0)') || (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.display !== 'inline'); };
  const rgb = c => { const m = c.match(/[\d.]+/g).map(Number); if (/^color\(srgb/.test(c)) return [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1]; return [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = c => { const f = c.slice(0, 3).map(v => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const over = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  window.__check = root => {
    window.__ev('kwRun()'); /* keywords are marked in the next frame otherwise */
    const out = [], add = (k, e, t) => { const r = R(e); if (!out.some(o => o.k === k && o.e === e)) out.push({ k, w: where(e), t: String(t || e.textContent || e.value || '').replace(/\s+/g, ' ').trim().slice(0, 90), e, b: [r.left + scrollX, r.top + scrollY, r.width, r.height] }); };
    const vis = e => { const r = R(e); return r.width > 0 && r.height > 0 && e.checkVisibility({ visibilityProperty: true }); }; /* also false inside closed <details> */
    if (document.documentElement.scrollWidth > innerWidth + 1) { const e = [...root.querySelectorAll('*')].filter(vis).sort((a, b) => R(b).right - R(a).right)[0]; add('page scrolls sideways', e || root); }
    const all = [...root.querySelectorAll('*')].filter(e => !e.closest('svg,canvas,script,style,option') && vis(e));
    const cl = new Map();
    const clips = e => { if (!e || e === root.parentElement) return []; if (cl.has(e)) return cl.get(e); const s = cs(e), l = clips(e.parentElement).slice(); if (s.overflowX !== 'visible' || s.overflowY !== 'visible') l.push([e, s]); cl.set(e, l); return l; };
    /* texts, one entry per line */
    const T = [];
    for (const e of all) {
      if (e.tagName === 'SELECT' || e.tagName === 'INPUT') continue;
      for (const n of e.childNodes) {
        if (n.nodeType !== 3 || !n.data.trim()) continue;
        if (/\bundefined\b|\bNaN\b|\[object |\bnull\b/.test(n.data)) add('broken text', e, n.data);
        const r = document.createRange(); r.selectNodeContents(n);
        const ln = new Set([...r.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size; if (ln > n.data.trim().split(/[\s\-–/·]+/).length && !e.closest('a')) add('word broken into pieces', e, ln + ' lines: ' + n.data);
        const wd = n.data.trim().split(/\s+/).length; if (wd > 3 && ln > 3 && ln > wd * 0.7) add('text squeezed into a narrow column', e, ln + ' lines for ' + wd + ' words: ' + n.data);
        for (const q of r.getClientRects()) if (q.width > 1 && q.height > 1) T.push({ e, n, l: q.left, r: q.right, t: q.top, b: q.bottom, fs: parseFloat(cs(e).fontSize) });
      }
    }
    for (const x of T) {
      let hidden = false;
      /* from the inside out: what a scroll area hides is not cut off further out */
      for (const [c, s] of clips(x.e).slice().reverse()) {
        const q = R(c), z = c.currentCSSZoom || 1, L = q.left + c.clientLeft * z, W = L + c.clientWidth * z, Y = q.top + c.clientTop * z, H = Y + c.clientHeight * z, sx = /auto|scroll/.test(s.overflowX), sy = /auto|scroll/.test(s.overflowY), cx = s.overflowX !== 'visible', cy = s.overflowY !== 'visible';
        if (cx && !sx && (x.r > W + 1.5 || x.l < L - 1.5)) add(s.textOverflow === 'ellipsis' ? 'text shortened with …' : 'text cut off', c, c.textContent);
        if (cy && !sy && (x.b - x.fs * 0.2 > H + 1 || x.t + x.fs * 0.2 < Y - 1)) add('text cut off', c, c.textContent);
        if (cx) { x.l = Math.max(x.l, L); x.r = Math.min(x.r, W); }
        if (cy) { if (x.t < Y - 1 || x.b > H + 1) x.cut = 1; x.t = Math.max(x.t, Y); x.b = Math.min(x.b, H); }
        if (x.r - x.l < 2 || x.b - x.t < 2) { hidden = true; break; }
      }
      x.hid = hidden;
      if (hidden) continue;
      let b = x.e; while (b && b !== root && !boxed(b)) b = b.parentElement;
      if (b && boxed(b) && !/auto|scroll/.test(cs(b).overflowX)) { const q = R(b); if (x.r > q.right + 1 || x.l < q.left - 1 || (x.b - x.fs * 0.25 > q.bottom + 1 && cs(b).display !== 'inline')) add('text outside its box', b, x.n.data); }
      if (x.fs < 12) add('~small text (under 12 px)', x.e, x.fs + 'px ' + x.n.data);
    }
    const cv = (window.__cv = window.__cv || document.createElement('canvas').getContext('2d'));
    for (const e of all) if (e.matches('input:not([type]),input[type=text],input[type=number]')) { if (e.value && e.scrollWidth > e.clientWidth + 1) add('text cut off in a field', e, e.value); }
      else if (e.tagName === 'SELECT' && e.selectedOptions[0]) { const s = cs(e); cv.font = s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily; const w = cv.measureText(e.selectedOptions[0].text).width; if (w > e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 14) add('~choice cut off in a closed list', e, e.selectedOptions[0].text); }
    /* text on text, text under a control, control on control */
    const V = T.filter(x => !x.hid && !x.e.closest('.hp,[hidden]')), C = all.filter(e => isCtl(e) && cs(e).opacity !== '0' && !clips(e.parentElement).some(([c, s]) => /auto|scroll/.test(s.overflow) && (R(e).left >= R(c).right - 2 || R(e).top >= R(c).bottom - 2 || R(e).bottom <= R(c).top + 2)));
    const sticky = e => { for (let x = e; x && x !== root; x = x.parentElement) if (/sticky|fixed/.test(cs(x).position)) return x; return null; };
    /* half scrolled out of view: sizes are not comparable */
    const S = V.filter(x => !x.cut).sort((a, b) => a.t - b.t);
    S.forEach((a, i) => { for (let j = i + 1; j < S.length && S[j].t < a.b; j++) { const b = S[j]; if (a.e === b.e || a.e.contains(b.e) && cs(b.e).display === 'inline' || b.e.contains(a.e) && cs(a.e).display === 'inline') continue; const w = Math.min(a.r, b.r) - Math.max(a.l, b.l), h = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (w > 2 && h > Math.min(a.b - a.t, b.b - b.t) * 0.45 && sticky(a.e) === sticky(b.e)) add('text on top of text', b.e, a.n.data.trim().slice(0, 40) + ' / ' + b.n.data.trim().slice(0, 40)); } });
    const CR = C.concat(all.filter(e => e.matches('.ib'))).map(e => ({ e, r: R(e) })).sort((a, b) => a.r.top - b.r.top);
    CR.forEach((a, i) => { for (let j = i + 1; j < CR.length && CR[j].r.top < a.r.bottom - 2; j++) { const b = CR[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue; const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left); if (w > 2 && Math.min(a.r.bottom, b.r.bottom) - b.r.top > 2 && sticky(a.e) === sticky(b.e)) { const small = a.e.matches('.ib') ? a : b.e.matches('.ib') ? b : null, big = small === a ? b : a; if (!small) add('controls on top of each other', b.e, a.e.textContent + ' / ' + b.e.textContent); else if (V.some(x => big.e.contains(x.e) && x.r > small.r.left + 1 && x.l < small.r.right - 1 && x.b - 4 > small.r.top && x.t + 4 < small.r.bottom)) add('text on top of text', small.e, 'info button over: ' + big.e.textContent); } } });
    for (const x of V) for (const c of CR) { if (c.r.top > x.b || c.r.bottom < x.t || c.e.contains(x.e)) continue; if (Math.min(x.r, c.r.right) - Math.max(x.l, c.r.left) > 2 && Math.min(x.b, c.r.bottom) - Math.max(x.t, c.r.top) > (x.b - x.t) * 0.45 && sticky(x.e) === sticky(c.e) && !c.e.closest('.pw')) add('text under a control', c.e, x.n.data); }
    /* rows: controls next to each other share a line and a height; fields of one row start on one line; boxes of one column share their edges */
    for (const p of all) {
      const d = cs(p).display; if (!/flex|grid/.test(d) || p.matches(CTRL)) continue;
      const k = [...p.children].filter(e => vis(e) && !/absolute|fixed/.test(cs(e).position)).map(e => ({ e, r: R(e) })); if (k.length < 2) continue;
      for (let i = 0; i < k.length - 1; i++) {
        const a = k[i], b = k[i + 1], v = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (v > Math.min(a.r.height, b.r.height) * 0.5 && (b.r.left >= a.r.right - 2)) {
          const near = (x, y, m = 2) => Math.abs(x - y) <= m;
          const base = near(a.r.top, b.r.top) || near(a.r.bottom, b.r.bottom) || near(a.r.top + a.r.bottom, b.r.top + b.r.bottom, 4);
          if (!base && !/span|\/ \d/.test(cs(a.e).gridRow + cs(b.e).gridRow) && !/baseline/.test(cs(p).alignItems)) add('row not in line', p, (a.e.textContent || a.e.value).trim().slice(0, 40) + ' | ' + (b.e.textContent || b.e.value).trim().slice(0, 40));
          if (isCtl(a.e) && isCtl(b.e) && a.e.tagName === b.e.tagName && !a.e.matches('[type=checkbox]') && Math.abs(a.r.height - b.r.height) > 2) add('buttons of different height in one row', p, a.e.textContent.trim().slice(0, 40) + ' | ' + b.e.textContent.trim().slice(0, 40));
          const f = e => { const l = [...e.querySelectorAll('select,input:not([type=checkbox])')].filter(vis); return a.e.tagName === b.e.tagName && l.length === 1 ? R(l[0]).top : null; };
          const x = f(a.e), y = f(b.e); if (x != null && y != null && Math.abs(x - y) > 2) add('fields of one row not in line', p, a.e.textContent.trim().slice(0, 30) + ' | ' + b.e.textContent.trim().slice(0, 30));
        } else if (b.r.top >= a.r.bottom - 2 && boxed(a.e) && boxed(b.e)) { const q = Math.abs(a.r.left - b.r.left); if (q > 1 && q < 8) add('left edges almost in line', b.e, q.toFixed(1) + ' px: ' + b.e.textContent.trim().slice(0, 50)); }
      }
    }
    for (const [e, t] of window.__unmarked(root)) add('selection not visible', e, t);
    /* names of rules (ploys, abilities, equipment ...): tappable, or an i that opens their text in the same box (for buttons and check boxes) */
    if (!window.__names) {
      const [TD, EQ, NTR, bare] = window.__ev('[TD, EQUIP, NTR, glBare]'), l = new Set();
      Object.values(TD).forEach(t => { t.ploys.concat(t.fac, t.eq, ...t.ops.map(o => o.ab)).forEach(x => l.add(bare(x[0]))); });
      EQ.forEach(x => l.add(bare(x[1]))); NTR.forEach(x => l.add(x[1]));
      window.__names = new RegExp('(?<![\\w-])(' + [...l].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\w-])', 'g');
      window.__title = {};
      /* names of operatives, NPOs and weapons that contain such a word (Assault Intercessor Grenadier, Ritual blades) */
      const [NPOC, NPOD, roster] = window.__ev('[NPOC, NPOD, S.cfg.p.flatMap(p => p.roster || [])]'), w = new Set(roster.map(o => o.name).concat('Tough,', 'Trooper, Tough', 'Drag to rotate'));
      Object.values(TD).forEach(t => t.ops.forEach(o => { w.add(o.n); o.wp.forEach(x => w.add(x[0])); })); Object.values(NPOC).forEach(x => w.add(x[0])); Object.values(NPOD).forEach(x => { w.add(x[1]); (x[9] || []).forEach(y => w.add(y[0])); });
      window.__other = new RegExp([...w].filter(Boolean).sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
    }
    const title = k => (k in window.__title ? window.__title[k] : (window.__title[k] = (() => { try { return (window.__ev('infoContent')(k) || {}).t || ''; } catch (e) { return ''; } })()));
    const opens = (box, n) => [...box.querySelectorAll('[data-a=info][data-k]')].some(e => e.textContent.trim() === n || title(e.dataset.k).includes(n) || (e.dataset.k === 'kw|sang' && window.__ev('GLSANG').includes(n))); /* parts of Sanguavitae share one text */
    for (const x of new Set(T.map(x => x.n))) {
      const e = x.parentElement; if (e.closest('.kw,a,select,#kx-ops .ols>b,h1,h2,#info-t,.legend,svg,[data-a=info],#kx h3,.kx-pc,.ctd>summary,.posb .plq,.fxc[data-pk]')) continue; /* .posb: names of operatives; .fxc[data-pk]: an effect of the example missions, opens its own text */
      const ctl = e.closest('button,label,summary'); let first = 1;
      for (const m of x.data.replace(window.__other, w => '_'.repeat(w.length)).matchAll(window.__names)) {
        const n = m[1]; if (ctl && !first) break; first = 0; /* a button or check box explains its own rule, the text of that one links further */
        if (root.id === 'info' && ((window.__ev('GLN')[n] || []).some(y => y.k === window.__ev('INFO_CUR')))) continue; /* the pop-up that is open */
        if (e.matches('b,dt,h3,h4') && e.textContent.replace(/[:.]?\s*$/, '') === n && (e.parentElement.textContent.length > n.length + 40)) continue; /* its text follows */
        if ((window.__ev('INFO_CUR') && root.id === 'info' && document.querySelector('#info-t').textContent.includes(n))) continue;
        let b = e, ok = false; for (let i = 0; b && b !== root && i < 6 && !ok; i++, b = b.parentElement) { ok = opens(b, n); if (b.matches('.box,.pbox,.fc,li,details')) break; }
        if (!ok) add('rule name without its text', e, n + ' in: ' + x.data.trim().slice(0, 60));
      }
    }
    /* contrast */
    const seen = new Set();
    for (const x of V) { if (seen.has(x.e)) continue; seen.add(x.e); if (x.e.closest('canvas,.legend,.hp') || x.e.closest(':disabled')) continue; let bg = [0, 0, 0, 0], st = [], op = 1; for (let e = x.e; e; e = e.parentElement) { const s = cs(e); op *= +s.opacity; const c = rgb(s.backgroundColor); if (c[3]) st.push(c); if (c[3] === 1) break; if (s.backgroundImage !== 'none') { st = null; break; } } if (!st) continue; bg = [26, 28, 25, 1]; st.reverse().forEach(c => (bg = over(c, bg))); const fgc = rgb(cs(x.e).color); fgc[3] *= op; const a = lum(over(fgc, bg)), b = lum(bg), q = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), big = x.fs >= 24 || (x.fs >= 18.6 && +cs(x.e).fontWeight >= 700); if (q < (big ? 2 : 3)) add('unreadable contrast', x.e, q.toFixed(1) + ':1 ' + x.n.data); else if (q < (big ? 3 : 4.5)) add(op < 1 ? '~weak contrast (dimmed on purpose)' : 'weak contrast (under 4.5:1)', x.e, q.toFixed(1) + ':1 ' + x.n.data); }
    /* hints: duplicates, targets, sideways scrolling, empty boxes */
    for (const e of all) { const s = cs(e); if (/auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 2 && !e.matches('pre,input,select')) add('~hidden sideways', e, [...e.children].filter(c => R(c).right > R(e).right + 2).map(c => c.textContent.trim()).join(', ')); }
    if (innerWidth < 900) for (const e of C) { const r = R(e); if (!e.matches('[type=checkbox]') && (Math.min(r.height, r.width) < (innerWidth <= 350 ? 28 : 32))) add("small target (under 32 px)", e, Math.round(r.width) + '×' + Math.round(r.height) + ' ' + (e.textContent || e.getAttribute('aria-label') || '')); }
    for (const sec of [...document.querySelectorAll('#step,#setup,#side,#kx-side,#info,#score')].filter(e => root.contains(e) && vis(e))) {
      const by = {}; for (const e of sec.querySelectorAll('button[data-a],select[data-f],input[data-f],select[data-g]')) if (vis(e)) { const k = JSON.stringify(e.dataset); (by[k] = by[k] || []).push(e); }
      for (const [k, l] of Object.entries(by)) if (l.length > 1 && !/"a":"(vp|w)"/.test(k)) add('~same control twice on one screen', l[1], l.length + '× ' + (l[0].textContent || l[0].getAttribute('aria-label')).trim().slice(0, 40) + ' ' + k.slice(0, 60));
      const tx = {}; for (const e of sec.querySelectorAll('p,li,h3,h2,dd')) if (vis(e)) { const k = e.textContent.replace(/\s+/g, ' ').trim(); if (k.length > 24) (tx[k] = tx[k] || []).push(e); }
      for (const [k, l] of Object.entries(tx)) if (l.length > 1 && !l[0].contains(l[1])) add('~same text twice on one screen', l[1], l.length + '× ' + k);
    }
    for (const e of all) if (e.matches('.box,.pbox,table,ul,ol') && !e.textContent.trim() && !e.querySelector('canvas,input,select')) add('empty box', e, e.outerHTML.slice(0, 80));
    /* size of the step (or setup, tutorial) and of the open tab: height in screens, controls, words */
    const m = {};
    if (root === document.body) for (const [k, s] of [['', '#step,#setup,#tut'], ['tab ', '#side']]) { const e = [...document.querySelectorAll(s)].find(vis); if (e) m[k] = { h: +(R(e).height / innerHeight).toFixed(1), c: [...e.querySelectorAll('button,select,input')].filter(vis).length, w: e.innerText.split(/\s+/).length }; }
    return { f: out.map(({ e, ...o }) => o), m };
  };
}

/* ---------- runs in the page: makes the screens of one mode, in turn ---------- */
function screens(mode, variant) {
  const ev = window.__ev, $ = s => document.querySelector(s), J = x => JSON.parse(JSON.stringify(x));
  const all = ev('({ TD, NPOC, MISSIONS, NMIS, NPOD, NALG, PACKLIST, PACKS, NWP, NTR })'), teams = Object.keys(all.TD), S = ev('S');
  const pair = i => [teams[(2 * i) % teams.length], teams[(2 * i + 1) % teams.length]];
  const pl = (t, i) => { const d = all.TD[t]; return { name: ['Alexander', 'Maximilian'][i], team: t, custom: '', tacArch: '', tac: '', tacCustom: '', equip: { ammo: 1, mines: 1, smoke: 1, ['f:' + ((d.eq || [])[0] || ['x'])[0]]: 1 }, ploys: [], roster: d.ops.map((o, k) => ({ id: 'r' + i + k, name: o.n, w: o.w, apl: o.apl, tpl: o.k })) }; };
  const nem = i => ({ on: true, pre: '', name: 'Redemptor Dreadnought', nick: 'Ironclad', alg: 'IMPERIUM', sz: 'L', beh: 'nG', wp: [all.NWP[0][0], all.NWP[1][0]], mod: {}, tr: [all.NTR[0][0]] });
  const L = [], add = (n, f, o) => L.push([n, f, o || {}]);
  const base = x => { ev('hideInfo')(); ev('OPEN').delete('pos'); Object.assign(S, { view: 'setup', stab: 'gen', tab: 'rules', g: null, free: null, hist: [], redo: [], dice: null, tut: { on: false, i: 0, ex: false } }); const p = pair(variant); S.cfg = Object.assign(S.cfg, { mode, pack: all.PACKLIST[variant % all.PACKLIST.length], kz: 'volkus', layout: 'ao2' + (4 + (variant % 3)) + '-volkus-' + (1 + (variant % 6)), crit: 'Secure', mission: Object.keys(all.MISSIONS)[variant % Object.keys(all.MISSIONS).length], ok: [true, true], nst: [1, 2], nv: 'strat', nm: 'jo1', amb1: 12, nalg: 'IMPERIUM', p: p.map(pl), npo: Object.keys(all.NPOC).map((c, i) => ({ id: 'n' + i, card: c, name: all.NPOC[c][0], lo: ev('nloDef')(c) })), nem: /^n/.test(mode) ? [nem(0), nem(1)] : [null, null], nnpo: Object.keys(all.NPOD).filter(k => all.NPOD[k][0] === 'IMPERIUM').map((k, i) => ({ k, id: 'q' + i, lo: ev('(nloOf(' + JSON.stringify(k) + ') || [[]]).slice(-1)[0][0]') })), ...x }); [0, 1].forEach(i => { const t = Object.values(all.PACKS.ao26.tac || {}).flat()[i]; S.cfg.p[i].tac = t ? t[0] : ''; }); ev('[0, 1].forEach(ploySync)'); };
  const render = () => ev('render()');
  const tabs = (pre, t, prep) => t.forEach(k => add(`${pre} ${k}`, () => { prep(); S.tab = k; render(); }, { side: 1 }));
  /* setup */
  const setup = x => { base(x); render(); };
  if (!variant) add(`${mode} setup empty`, () => { base({ npo: [], nnpo: [], crit: '', layout: '' }); S.cfg.p = [0, 1].map(ev('defP')); S.stab = 'p0'; render(); });
  ['gen', 'p0', 'p1'].forEach(t => add(`${mode} setup ${t}`, () => { setup(); S.stab = t; render(); }));
  if (!variant) ['gen', 'p0', 'p1'].forEach(t => add(`${mode} setup during a game ${t}`, () => { base(); S.cfg.p.forEach(p => Object.assign(p, { ct1: 'Hardy', ct2: 'Aggressive' })); ev('startGame()'); S.view = 'setup'; S.stab = t; render(); }));
  /* every fold-out list of the setup, one after the other */
  if (!variant) ['gen', 'p0', 'p1'].forEach(t => { for (let i = 0; i < 9; i++) add(`${mode} setup fold-out list ${t} ${i + 1}`, () => { setup(); S.stab = t; render(); const d = document.querySelectorAll('#setup .pks:not([data-k^="tl-"])')[i]; if (!d || !d.checkVisibility()) return false; d.open = true; }); });
  if (mode === 'pvp' && !variant) {
    const two = [0, 1].map(i => ({ n: ['Alexander', 'Maximilian'][i], t: ['tempestus-aquilons', 'xv26-stealth-battlesuits'][i], cp: 12, c: 6, tac: 6, k: 6, pr: 'tac' }));
    [1, 4].forEach(tp => add(`pvp simple score ${tp}`, () => { base(); S.sim = { on: true, tp, ini: 0, id: 'x', p: J(two) }; render(); }));
    add('pvp match log', () => { S.sim = null; base(); render(); ev('l => { GLOG = l; }')([['Approved Ops 2025', 1], ['Joint Ops: Sabotage', 0], ['Nemesis 04: Strongpoint Assault', 1]].map(([md, ov], i) => ({ id: 'e' + i, at: 1798700000000, md, mp: 'Volkus 3', cr: 'Transmission', tp: 3, ov: !!ov, r: '', p: two.map((q, k) => ({ n: q.n, t: 'XV26 Stealth Battlesuits', v: 18 - k, tac: 'Secure Perimeter' })) }))); ev('showInfo')('mlog'); });
  }
  if (mode === 'pvp') add(`${mode} operatives free mode`, () => { base(); S.g = null; S.free = null; const F = ev('freeS')(); F.on = F.seen = 1; ev('freeTeam')(0, S.cfg.p[0].team); F.of.p[0] = J(S.cfg.p[0]); S.tab = 'ops'; ev('OPEN').add('ofc'); render(); }, { side: 1 });
  if (!variant) add(`${mode} setup team list open`, () => { setup(); S.stab = 'p0'; render(); document.querySelectorAll('#setup details').forEach(d => (d.open = true)); });
  if (!variant) ['Classified', 'Legacy', 'fav'].forEach(f => add(`${mode} setup team list filter ${f}`, () => { base({ npo: [], nnpo: [], crit: '', layout: '' }); S.cfg.p = [0, 1].map(ev('defP')); S.stab = 'p0'; ev('tfTap')(f); render(); ev('tfTap')(f); }));
  if (!variant) ['p0', 'p1'].forEach(t => add(`${mode} setup secret ${t}`, () => { setup({ secret: true, ok: [false, false] }); S.stab = t; render(); }));
  if (!variant) tabs(`${mode} before the game, tab`, ['kz', 'ops', 'dice', 'vp', 'ploy', 'rules'], setup);
  /* the game */
  const game = (st, tp = 2, x) => { base(x); ev('startGame()'); const G = S.g; Object.assign(G, { setupWin: 0, init: 0, rollWin: 0, tp, dz: [0, 1] }); if (G.prim) G.prim = ['c', 'k']; ev('enter')(st); S.tab = 'rules'; if (st !== 'init') { G.init = 0; G.turn = 0; } render(); return G; };
  const mis = mode === 'njo' ? Object.keys(all.NMIS).filter(k => ev('NJOM').includes(k)).map(nm => [nm, { nm }]) : mode === 'nvs' ? Object.keys(all.NMIS).filter(k => !ev('NJOM').includes(k)).map(nv => [nv, { nv }]) : mode === 'pve' ? Object.keys(all.MISSIONS).map(mission => [mission, { mission }]) : all.PACKLIST.map(pack => [pack, { pack }]);
  if (!variant) for (const [mn, mx] of mis) for (const st of (() => { base(mx); return ev('ord()'); })()) { if (st === 'fire') continue; for (const tp of st.startsWith('pre') || st === 'end' ? [1] : st === 'gambit' ? [1, 2] : [2]) add(`${mode} ${mn} ${st}${tp > 1 ? ' TP ' + tp : ''}`, () => game(st, tp, mx)); }
  if (!variant) for (const [mn, mx] of mis) add(`${mode} ${mn} fire pick`, () => game('fire', 2, mx));
  const busy = G => { G.ops[0].forEach((o, i) => { o.tok = { poison: 1, blaze: 1 }; ev('apeAdd')(o, 'stun'); if (i % 2) o.w = Math.ceil(o.mw / 3); if (i % 3 === 0) o.order = 'E'; }); [0, 1].forEach(s => { const o = G.ops[s][1] || G.ops[s][0]; o.tok = o.tok || {}; ev('tokDefs')(s, o).forEach(D => { if (!D.get && !D.f) o.tok[D.k] = 1; }); }); /* one operative per side with every token it can have */ S.cfg.p.forEach((p, s) => p.ploys.forEach(x => { if (G.used[s]) G.used[s][x.id] = 1; })); if (G.eq) G.vp.c[0][0] = 2; };
  add(`${mode} fire pick, all effects`, () => { busy(game('fire')); render(); });
  add(`${mode} fire counteract`, () => { const G = game('fire'); G.ops[0].forEach(o => { o.st = 'X'; o.order = 'E'; }); render(); });
  const click = (s, i = 0) => { const e = document.querySelectorAll(s)[i]; if (!e) throw Error('no ' + s); if (e.disabled) throw Error('disabled ' + s); e.click(); };
  for (const s of [0, 1]) { base(); ev('startGame()'); J(S.g.ops[s]).forEach((o, i) => add(`${mode} fire act ${o.name}`, () => { const G = game('fire'); if (i % 2) busy(G); G.turn = s; G.act = null; if (s && (mode === 'njo' || mode === 'nvs')) G.cur = { w: 'main', c: 1, ty: 'npo', ap: false, obj: null, bid: 1, bw: null }; ev('startAct')(s, G.ops[s][i].id, false); render(); if (!G.act) return false; if (i % 2 === 0) { const b = [...document.querySelectorAll('#step [data-a=order][data-v=E]')][0]; if (b && !b.disabled) b.click(); } const act = document.querySelector('#step .acts [data-a=do]:not(:disabled)'); if (act && i % 3 === 0) act.click(); })); }
  /* the question about a rule that saves an operative; it only comes up with certain dice, so it is opened here */
  if (!variant) [1, 0].forEach(d3 => add(`${mode} question Medic! ${d3 ? 'with' : 'without'} D3`, () => { const G = game('fire'); G.act = null; G.pend = [{ k: 'dkm', s: 0, n: 'Medic!', d3, txt: 'The operative is not incapacitated and has 1 wound left.' }]; render(); if (!$('[data-a="f:pend"]')) throw Error('question not shown'); }));
  /* guided attacks: n taps on the way through the stages, with the questions about ploys (cond = all conditions of the shot are set) */
  for (const s of [0, 1]) { base(); ev('startGame()'); J(S.g.ops[s]).forEach((o, i) => ['sht', 'fgt'].forEach((k, m) => add(`${mode} attack ${k} ${o.name}`, () => {
    const G = game('fire'); if (i % 2) busy(G); G.turn = s; G.act = null; if (s && /^n/.test(mode)) G.cur = { w: 'main', c: 1, ty: 'npo', ap: false, obj: null, bid: 1, bw: null };
    ev('startAct')(s, G.ops[s][i].id, false); if (!G.act) return false; if (G.ops[s][i].tok) G.ops[s][i].tok = {}; G.ops[s][i].order = 'E'; Object.assign(G.act, { ok: 1, cr: m, blz: 1 }); G.act.acts.push([k, 1, m ? 'Fight' : 'Shoot']); G.pend = []; if (i % 2 === 0) G.used = [{}, {}];
    ev('atkStart')(k); render(); const t = $('#step [data-a=at-tg]'); if (t) t.click(); if (i % 4 === 1) { Object.assign(ev('D()').cond, { cover: 'light', obs: true, van: 1 }); render(); } else if (i % 4 !== 2 && $('#step .cvq [data-v=none]')) $('#step .cvq [data-v=none]').click();
    for (let n = (i + s) % 6; n > 0; n--) { const b = $('#step .react [data-a=at-pass]') && n > 1 ? $('#step .react [data-a=at-pass]') : $('#step [data-a=at-next]') || $('#step [data-a=d-strike]') || $('#step [data-a=d-fpick]'); if (!b || b.disabled) break; b.click(); }
  }))); }
  /* Crit Ops and Tac Ops: Ready step, Gambit step, mission action, questions of the scoring, confirmation; Tac Ops with an operative list from the first team */
  if (!variant && mode === 'pvp') {
    const tap = s => { const e = [...document.querySelectorAll('#step ' + s)].find(e => !e.disabled); if (e) e.click(); return !!e; };
    const events = G => { G.ops[0].slice(1, 3).concat(G.ops[1].slice(1, 3)).forEach(o => { ev('push()'); o.w = 0; o.inc = true; ev('flowRender()'); }); for (let i = 0; i < 12 && (tap('[data-a="o:inc"]') || tap('[data-a="o:incr"]')); i++); };
    for (const pack of all.PACKLIST) {
      const P = all.PACKS[pack], jobs = (P.crit || []).map(c => ['crit ' + c[0], { crit: c[0] }]).concat(Object.values(P.tac || {}).flat().map(c => ['tac ' + c[0], {}, c[0]]));
      for (const [nm, x, tac] of jobs) {
        const go = (st, tp, sec) => { const G = game(st, tp, { pack, ...x, secret: !!sec }); if (tac) { S.cfg.p[0].tac = tac; G.tacRev = [!sec, true]; } ev('enter')(st); G.init = 0; render(); return G; };
        const act = sec => { const G = go('fire', 2, sec); ev('startAct')(0, G.ops[0][0].id, false); render(); tap('[data-a=order][data-v=E]'); tap('.crq [data-v="0"]'); if (tac && sec) tap('[data-a="o:tac"]'); const b = [...document.querySelectorAll('#step [data-a="o:act"]:not(:disabled)')], e = tac ? b[b.length - 1] : b[0]; if (e) e.click(); return !!e; };
        add(`${mode} ${pack} ${nm} action`, () => act(false) && undefined);
        if (tac) add(`${mode} ${pack} ${nm} secret action`, () => act(true) && undefined);
        add(`${mode} ${pack} ${nm} action done`, () => { if (!act(false)) return false; for (let i = 0; i < 3 && (tap('[data-a="o:mk"]') || tap('[data-a="o:v"]')); i++); });
        if (!tac) add(`${mode} ${pack} ${nm} ready`, () => { go('ready', 2); });
        add(`${mode} ${pack} ${nm} gambit`, () => { go('gambit', 2, !!tac); if (tac) { tap('[data-a="o:gam"]'); } });
        if (tac) add(`${mode} ${pack} ${nm} gambit selection`, () => { go('gambit', 2); return tap('[data-a="o:gam"]') && undefined; });
        for (const k of [0, 1, 3, 99]) add(`${mode} ${pack} ${nm} scoring ${k}`, () => {
          const G = go('fire', 2); events(G); if (act(false)) for (let i = 0; i < 3 && (tap('[data-a="o:mk"]') || tap('[data-a="o:v"]')); i++); G.act = null; ev('enter')('endtp'); render();
          for (let i = 0; i < Math.min(k, 40); i++) if (!(tap('[data-a="o:q"][data-v]:not([data-m])') || tap('[data-a="o:q"]'))) { if (k < 99) return false; break; }
        });
      }
    }
    add(`${mode} incapacitated question`, () => { const G = game('fire', 2, { pack: 'ao26' }); ev('push()'); const o = G.ops[1][1]; o.w = 0; o.inc = true; ev('flowRender()'); });
    const roll = (st, s) => { const G = game(st, 2, { pack: 'ao26' }); G.init = null; G.rollWin = null; G.setupWin = null; G.cards = [{ rr: false, c2: false }, { rr: false, c2: false }]; render(); tap('[data-a=ro-roll]'); for (let i = 0; i < s; i++) tap('[data-a=ro-pass]'); };
    for (const s of [0, 1, 2]) add(`${mode} initiative card question ${s}`, () => roll('init', s));
    add(`${mode} set-up roll-off`, () => roll('pre-setup', 0));
    for (const v of ['', '8', '5']) add(`${mode} Polluted Stockpile${v && ', 2D6 = ' + v}`, () => {
      if (mode !== 'pvp') return false;
      base({ mode, pack: 'ao24' }); ev("setTeam(0, 'gellerpox-infected')"); S.cfg.p[0].equip = { 'f:Polluted Stockpile': true }; S.cfg.p[1].equip = { smoke: true, stun: true, ammo: true, ladder: true, razor: true };
      ev('startGame()'); S.g.setupWin = 0; ev("enter('pre-deploy')"); render(); if (v) tap(`[data-a="f:gxp"][data-v="${v}"]`);
    });
    add(`${mode} one player has placed everything`, () => { game('pre-deploy', 1); tap('[data-a="o:dep"]'); });
  }
  /* steps of single modes: guided NPO turn, end of the battle, answers at the end of a Turning Point, Scouting */
  if (!variant) {
    const press = s => { const e = [...document.querySelectorAll('#step ' + s)].find(e => !e.disabled); if (e) e.click(); return !!e; };
    if (/^(pve|njo)$/.test(mode)) {
      const npo = l => { const G = game('fire'); G.turn = 1; if (mode === 'njo') G.cur = { w: 'main', c: 1, ty: 'npo', ap: false, obj: null, bid: 1, bw: null }; ev('startAct')(1, G.ops[1].find(o => !o.nem).id, false); render(); l.forEach(press); };
      const asked = ['[data-a=order][data-v=E]', '.crq [data-v="0"]'], no = '[data-a=at-no]';
      [['order', []], ['first question', asked], ['second question', asked.concat(no)], ['after a move', asked.concat('.fch2 [data-k=chg],.fch2 [data-k=rep]')], ['nothing possible', asked.concat(Array(8).fill(no))]].forEach(([n, l]) => add(`${mode} NPO turn ${n}`, () => npo(l)));
      add(`${mode} won roll-off`, () => { const G = game('init'); G.init = null; G.rollWin = null; render(); press('[data-a=rollwin]'); });
      for (const [mn, mx] of mis) add(`${mode} ${mn} no operatives left`, () => { const G = game('fire', 2, mx); G.ops[0].forEach(o => { o.w = 0; o.inc = true; }); render(); });
      for (const [mn, mx] of mis) add(`${mode} ${mn} reinforcements`, () => { const G = game('gambit', 2, mx); G.init = 1; G.gb = null; G.pool = 9; G.ops[1].forEach((o, i) => { if (i) { o.w = 0; o.inc = true; } }); render(); press('[data-a=d3]') || press('[data-a="n:gam"]') || press('[data-a=reinf]'); });
    }
    if (mode === 'pve') for (const mission of ['sabotage', 'escape']) add(`${mode} ${mission} action`, () => { const G = game('fire', 2, { mission }); ev('startAct')(0, G.ops[0][0].id, false); render(); ['[data-a=order][data-v=E]', '.crq [data-v="0"]', mission === 'escape' ? '[data-a=do][data-k=dash]' : '[data-a=do][data-k=mis]'].forEach(press); });
    if (/^n/.test(mode)) for (const [mn, mx] of mis) add(`${mode} ${mn} answers at the end`, () => { game('endtp', 4, mx); ['[data-a="n:mq"]', '[data-a="n:nq"]', '[data-a="n:intr"]', '[data-a="n:vpok"]', '[data-a="n:ext"]'].forEach(press); });
    if (mode === 'pvp') { const pk = all.PACKLIST.find(k => all.PACKS[k].scout); if (pk) for (const l of ['e', 'ee', 'rr', 'pp', 'er']) add(`${mode} scouting ${l}`, () => { game('pre-scout', 1, { pack: pk }); [...l].forEach(k => press(`[data-a=scout][data-k=${k}]`)); }); }
  }
  tabs(`${mode} game, tab`, ['kz', 'ops', 'vp', 'ploy', 'rules'], () => { busy(game('fire')); });
  /* placing on the map: panel (conditions kept, broken), all pieces on the map, one of them tapped, questions during an activation */
  if (!variant) {
    const things = st => { const G = game(st, 2); G.eq = [0, 1].map(() => Object.fromEntries(ev('EQUIP').map(e => [e[0], 1]))); G.tmk = []; S.tab = 'kz'; render(); return G; };
    const every = () => { ev(`[0, 1].forEach(s => tmkDefs(s).filter(M => M.set).forEach(M => { const P = plStart(s, M); tmkPut(s, M.k, P.x, P.y, P.z, P.r); }))`); render(); };
    for (const k of ['ammo', 'mines', 'ladder1', 'lbar1', 'razor', 'pbar']) for (const no of [0, 1]) add(`${mode} placing ${k}${no ? ', conditions broken' : ''}`, () => { things('pre-deploy'); if (!ev('plMap')()) return false; ev('K').place('0|' + k); if (no) KTK.plTo(15, 11, 0); }, { side: 1 });
    add(`${mode} placing, set up step`, () => { things('pre-deploy'); });
    add(`${mode} placing, everything on the map`, () => { things('pre-deploy'); if (!ev('plMap')()) return false; every(); });
    for (const k of ['ammo', 'hbar', 'ladder2']) add(`${mode} placing, ${k} tapped`, () => { things('pre-deploy'); if (!ev('plMap')()) return false; every(); KTK.setSel('tmk:0|' + k); }, { side: 1 });
    add(`${mode} placing, questions in an activation`, () => {
      const G = things('fire'), o = G.ops[0][0]; if (!ev('plMap')()) return false; every(); ev('startAct')(0, o.id); Object.assign(G.act, { ok: 1, cr: 0 });
      ev('eaDo')(G.act, o, 'smoke'); ev('eaDo')(G.act, o, 'pbar'); if (ev('opOn')()) ev(`['Place Device', 'Plant Banner'].forEach((k, s) => opAdd({ k, s, id: S.g.ops[s][0].id }))`); G.act.pq = 'pick'; render();
    });
    /* operatives on the map: the unfolded list, the panel (official base, chosen base, one of several, oval base), everybody on the map, one tapped */
    const men = st => { const G = things(st); (G.ops[2] || []).forEach(o => (o.res = 0)); ev('OPEN').add('pos'); render(); return G; };
    const stand = () => { ev(`[0, 1, 2].forEach(s => posList(s).forEach((x, i) => { const P = plStart(s, plDef(s, x.k)); tmkPut(s, x.k, P.x, P.y, P.z); if (i % 3 === 1) x.o.at.mv = 1; if (i % 2) { x.o.order = 'E'; x.o.w = Math.ceil(x.o.mw / 3); } }))`); render(); };
    add(`${mode} operatives on the map, list`, () => { men('fire'); if (!ev('plMap')()) return false; });
    for (const s of [0, 1, 2]) add(`${mode} operatives on the map, placing side ${s}`, () => { men('pre-deploy'); const l = ev('posList')(s); if (!l.length) return false; ev('K').place(s + '|' + l[0].k); KTK.plTo(15, 11, 0); });
    add(`${mode} operatives on the map, one after another`, () => { men('fire'); if (!ev('plMap')()) return false; document.querySelector('#kzinfo [data-kz=ps-all]').click(); });
    add(`${mode} operatives on the map, oval base`, () => { const G = men('fire'), o = G.ops[0][0], t = ev('tplOf')(0, o); if (!ev('plMap')() || !t) return false; const b = t.base; t.base = '75x42'; ev('K').place('0|op.' + o.id); t.base = b; }, { side: 1 });
    add(`${mode} operatives on the map, everybody`, () => { men('fire'); if (!ev('plMap')()) return false; stand(); });
    /* some are out of play, hardly anybody is left, the empty board of a game without a map */
    add(`${mode} operatives on the map, some out of play`, () => { const G = men('fire'); if (!ev('plMap')()) return false; G.ops.forEach(l => l.forEach((o, i) => { if (i % 3 === 1) Object.assign(o, { inc: true, w: 0 }); else if (i % 4 === 2 && ev('nem')()) o[i % 8 === 2 ? 'res' : 'esc'] = 1; })); stand(); });
    add(`${mode} operatives on the map, hardly anybody left`, () => { const G = men('fire'); if (!ev('plMap')()) return false; S.cfg.p.forEach(p => (p.name = 'Maximilian the Great')); G.ops.forEach(l => l.slice(1).forEach(o => Object.assign(o, { inc: true, w: 0 }))); stand(); });
    for (const s of [0, 1, 2]) add(`${mode} operatives on the map, side ${s} tapped`, () => { men('fire'); const l = ev('posList')(s); if (!l.length) return false; stand(); KTK.setSel(`tmk:${s}|${l[l.length > 1 ? 1 : 0].k}`); });
  }
  /* everything that is folded, unfolded */
  const unfold = s => document.querySelectorAll(s + ' details').forEach(d => (d.open = true));
  ['kz', 'ops', 'vp', 'ploy', 'rules', 'dice'].forEach(k => add(`${mode} game, tab ${k} unfolded`, () => { busy(game('fire')); S.tab = k; if (k === 'dice') { const d = ev('D()'); d.aop = S.g.ops[0][0].id; d.dop = S.g.ops[1][0].id; } render(); unfold('#side'); }, { side: 1 }));
  /* free mode of the Dice tab: every team, all rules unfolded, half of them switched on, with a result */
  if (!variant) for (const tab of ['dice', 'ploy']) Object.keys(ev('TD')).concat('_n').forEach((t, i, l) => ['shoot', 'fight'].forEach(m => (tab === 'dice' || m === 'shoot') && add(`${mode} free mode ${tab} ${t} ${m}`, () => {
    busy(game('fire')); S.free = null; S.tab = tab; const F = ev('freeS')(); F.on = F.seen = 1; F.d.mode = m;
    [t, l[(i + 1) % l.length]].forEach((x, j) => { ev('freeTeam')(j, x); ev('freePick')(j, ev('freeCards')(x)[0][0]); ev('freeCat')(x, F.op[j]).forEach((e, n) => { if (n % 2 && !e.x) F.fx[j][e.key] = 1; }); });
    const s = S.g.ops[1][0]; F.tg = '1|' + s.id; F.op[1].id = [1, s.id]; render();
    if (tab === 'dice') ['d-roll', 'd-fstart'].forEach(a => { const b = $(`#p-dice [data-a=${a}]`); if (b) b.click(); });
    unfold('#side');
  }, { side: 1 })));
  add(`${mode} fire pick unfolded`, () => { busy(game('fire')); render(); unfold('#step'); });
  ['p0', 'p1'].forEach(t => add(`${mode} setup ${t} unfolded`, () => { setup(); S.stab = t; render(); unfold('#setup'); }));
  for (const s of [0, 1]) { base(); ev('startGame()'); J(S.g.ops[s]).forEach((o, i) => ['shoot', 'fight'].forEach(m => add(`${mode} dice ${m} ${o.name}`, () => { const G = game('fire'); if (i % 2) busy(G); S.tab = 'dice'; const d = ev('D()'); Object.assign(d, { mode: m, as: s, ds: 1 - s, aop: G.ops[s][i].id, dop: G.ops[1 - s][0].id }); render(); const sel = [...document.querySelectorAll('#p-dice .wpick button')][0]; if (sel) sel.click(); if (i % 2 === 0) { const go = a => { const b = $(`#p-dice [data-a=${a}]`); if (b && !b.disabled) { b.click(); return true; } }; go('d-roll'); /* a fight goes on: two successes used, the third one chosen */ if (m === 'fight' && i % 4 === 0 && go('d-fstart')) { go('d-fpick'); go('d-strike'); go('d-fpick'); go('d-block') || go('d-strike'); go('d-fpick'); } } }, { side: 1 }))); }
  add(`${mode} with tips for beginners`, () => { game('gambit', 1); S.tut.ex = true; render(); });
  /* pop-ups: every info button found on the screens above */
  if (!variant || mode === 'pvp') add(`${mode} pop-ups`, () => { const G = game('fire'); busy(G); render(); }, { info: 1 });
  if (!variant) add(`${mode} tutorial 0`, () => { base(); S.tut = { on: true, pick: true, i: 0, ex: false }; render(); });
  if (!variant) { base(); const n = ev('tutList')(ev('tutMd()')).length; for (let i = 0; i < n; i++) add(`${mode} tutorial ${i + 1}`, () => { base(); S.tut = { on: true, i, ex: false }; render(); }); }
  return L;
}
/* keywords are marked in the next frame: do it now instead of waiting */
const nap = p => p.evaluate(() => window.__ev('kwRun()'));

(async () => {
  const br = await browser.launch(), found = [], metr = [], errs = [], miss = [];
  let n = 0;
  const open = async size => {
    const [width, height] = SIZES[size], ctx = await br.newContext({ viewport: { width, height }, hasTouch: width < 900, isMobile: width < 900 }), p = await ctx.newPage();
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(size + ': ' + e.message + (process.env.STACK ? e.stack.slice(0, 700) : '')));
    await p.addInitScript(() => { window.confirm = () => true; window.open = () => null; Element.prototype.scrollIntoView = () => {}; /* smooth scrolling would go on during the next screen */ });
    /* the maps are not checked here: leave out the drawing, it costs most of the time */
    if (!SCREENS && !SHOTS) await p.addInitScript(() => { for (const k of ['fill', 'stroke', 'fillRect', 'strokeRect', 'clearRect', 'fillText', 'strokeText', 'drawImage', 'putImageData']) CanvasRenderingContext2D.prototype[k] = () => {}; });
    await p.addInitScript(`window.__unmarked = ${unmarked};`);
    await p.addInitScript(lib);
    await p.goto('file://' + TMP);
    await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
    await p.addStyleTag({ content: FCSS });
    if (!(await p.evaluate(async () => { const l = await Promise.all([...document.fonts].map(f => f.load().then(() => 1, () => 0))); return l.some(Boolean) && document.fonts.check('16px Barlow'); }))) throw Error('the fonts were not loaded');
    await p.evaluate(s => { window.__mk = eval('(' + s + ')'); }, String(screens));
    return p;
  };
  const shot = async (p, f, b) => { if (b) await p.evaluate(b => { const d = document.createElement('div'); d.id = '__o'; d.style.cssText = `position:absolute;left:${b[0] - 3}px;top:${b[1] - 3}px;width:${b[2] + 6}px;height:${b[3] + 6}px;outline:3px solid #f0f;z-index:99999;pointer-events:none`; document.body.append(d); }, b); await p.screenshot({ path: f, fullPage: true }); if (b) await p.evaluate(() => document.getElementById('__o').remove()); };
  const fn = s => s.replace(/[^\w.-]+/g, '_').slice(0, 90);
  const seen = new Set();
  const take = async (p, size, screen, r) => {
    n++;
    for (const k in r.m) if (!k || / tab |dice/.test(screen)) metr.push({ size, screen, part: k ? 'tab' : 'step', ...r.m[k] });
    for (const f of r.f) {
      const key = f.k + '|' + f.w; f.size = size; f.screen = screen; found.push(f);
      if (SHOTS && !f.k.startsWith('~') && !seen.has(key) && seen.size < 80) { seen.add(key); await shot(p, path.join(SHOTS, fn(String(seen.size).padStart(2, '0') + ' ' + f.k + ' ' + size + ' ' + screen) + '.png'), f.b); }
    }
    if (SCREENS) await shot(p, path.join(SCREENS, fn(size + ' ' + screen) + '.png'));
  };
  const job = async (size, mode, variant) => {
    const p = await open(size), L = await p.evaluate(([m, v]) => { window.__L = window.__mk(m, v); return window.__L.map(([n, , o]) => [n, o]); }, [mode, variant]);
    for (let i = 0; i < L.length; i++) {
      const [nm, o] = L[i]; if (skip(nm)) continue;
      const w = await p.evaluate(i => { try { return window.__L[i][1]() === false ? 'skip' : ''; } catch (e) { return e.message; } }, i);
      /* narrow screens show either the game or a tool */
      const tool = !!o.side || /operatives on the map|placing/.test(nm);
      if (tool || w === '') await p.evaluate(t => window.__ev(`showTool(${t})`), tool);
      if (w === 'skip') continue; if (w) { miss.push(`${size} ${nm}: ${w}`); continue; }
      await nap(p);
      if (o.info) {
        const ks = await p.evaluate(() => { const l = new Set(), ev = window.__ev, S = ev('S'), get = () => document.querySelectorAll('[data-a=info][data-k]').forEach(e => l.add(e.dataset.k)); for (const t of ['ops', 'dice', 'vp', 'ploy', 'rules', 'kz']) { S.tab = t; ev('render()'); get(); } S.view = 'setup'; for (const t of ['gen', 'p0', 'p1']) { S.stab = t; ev('render()'); get(); } return [...l]; });
        for (const k of ks) { const bad = await p.evaluate(k => { try { window.__ev('showInfo')(k); return document.querySelector('#info').hidden; } catch (e) { return true; } }, k); if (bad) { miss.push('pop-up ' + k); continue; } await take(p, size, nm + ' ' + k, await p.evaluate(() => window.__check(document.querySelector('#info')))); }
        await p.evaluate(() => window.__ev('hideInfo()')); continue;
      }
      await take(p, size, nm, await p.evaluate(() => window.__check(document.body)));
    }
    await p.context().close();
  };
  const example = async size => {
    const p = await open(size), ids = await p.evaluate(() => { document.querySelector('[data-ex=open]').click(); return KTEX.ids(); });
    for (const id of ids) { const c = await p.evaluate(id => { KTEX.open(0, id); return KTEX._KX.compile().length; }, id); for (let i = 0; i < c; i++) { const nm = `example ${id} ${i + 1}`; if (!skip(nm)) { await p.evaluate(([i, id]) => KTEX.open(i, id), [i, id]); await take(p, size, nm, await p.evaluate(() => window.__check(document.querySelector('#kx')))); } } }
    await p.context().close();
  };
  /* scrolled to its end the page has to stand still at every window height (the banner that appears must not change the height of the page) */
  const still = async () => {
    const p = await open('pc'), at = [];
    if (skip('scrolled to the end')) return p.context().close();
    await p.evaluate(() => { const l = window.__mk('pvp', 0).filter(x => /fire/.test(x[0])); l[0][1](); });
    for (const side of [0, 1]) {
      await p.evaluate(n => { const s = document.querySelector('#side'), f = document.createElement('div'); f.id = '__h'; f.style.height = n ? '1500px' : '0'; s.append(f); document.querySelector('#left').style.cssText = 'max-height:300px;overflow:hidden'; }, side);
      for (let h = 560; h <= 1120; h += 40) {
        await p.setViewportSize({ width: 1366, height: h });
        n++;
        const l = await p.evaluate(async () => {
          const f = () => new Promise(requestAnimationFrame), out = new Set();
          scrollTo(0, 1e6); await f(); await f();
          for (let i = 0; i < 6; i++) { await f(); out.add(Math.round(scrollY) + '/' + document.documentElement.scrollHeight); }
          return [...out];
        });
        if (l.length > 1) at.push(h + ' px (' + l.join(', ') + ')');
      }
      await p.evaluate(() => document.querySelector('#__h').remove());
    }
    if (at.length) miss.push('pc: scrolled to the end the page keeps moving at a window height of ' + at.join('; '));
    await p.context().close();
  };
  const p0 = await open('pc'), M = await p0.evaluate(() => [Object.keys(window.__ev('MODES')), Math.ceil(Object.keys(window.__ev('TD')).length / 2)]); await p0.context().close();
  const jobs = [];
  for (const s of USE) { for (const m of M[0]) for (let v = 0; v < (/^pv|^njo/.test(m) || v === 0 ? M[1] : 1); v++) jobs.push(() => job(s, m, v)); jobs.push(() => example(s)); }
  if (USE.includes('pc')) jobs.push(still);
  await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async () => { while (jobs.length) await jobs.shift()(); }));
  await br.close();
  const G = {}; for (const f of found) { const kn = KNOWN.find(([k, w]) => f.k.includes(k) && (f.w + ' ' + f.t).includes(w)); if (kn) continue; const k = f.k + '|' + f.w; (G[k] = G[k] || { ...f, n: 0, sizes: new Set() }).n++; G[k].sizes.add(f.size); }
  const list = Object.values(G).sort((a, b) => a.k.localeCompare(b.k) || b.n - a.n), bad = list.filter(f => !f.k.startsWith('~')), hint = list.filter(f => f.k.startsWith('~'));
  const line = f => `- ${f.k.replace('~', '')}: ${f.w}  "${f.t}"  [${f.n}× on ${[...f.sizes].join(', ')}; e.g. ${f.screen}]`;
  if (arg('json')) fs.writeFileSync(arg('json'), JSON.stringify({ screens: n, faults: bad.map(f => ({ ...f, sizes: [...f.sizes] })), hints: hint.map(f => ({ ...f, sizes: [...f.sizes] })), metrics: metr, miss }, null, 1));
  const e = [...new Set(errs)];
  if (has('hints')) { console.log(`Hints (${hint.length}):\n` + hint.map(line).join('\n')); const ph = metr.filter(m => m.size === 'phone').sort((a, b) => b.h - a.h).slice(0, 12); console.log('Longest screens on a phone (screen heights, controls, words):\n' + ph.map(m => `- ${m.screen} (${m.part}): ${m.h}, ${m.c}, ${m.w}`).join('\n')); }
  if (bad.length || e.length || miss.length || !n) { console.log(`FAILED ${bad.length} faults on ${n} screens\n` + bad.map(line).concat(e.map(x => '- page error: ' + x), miss.slice(0, 20).map(x => '- screen not reached: ' + x)).join('\n')); process.exit(1); }
  console.log(`OK: ${n} screens in ${USE.length} sizes (${USE.join(', ')}) without layout faults, ${hint.length} hints (--hints)`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

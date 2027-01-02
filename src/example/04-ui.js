/* example/04-ui: Example game window: CSS, buttons, score cards */
/* ---------- camera focus ---------- */
function focus(f) {
  if (!f) {
    tTg = [15, 11, 0];
    tDist = 36;
    return;
  }
  if (f.all) {
    tTg = [15, 11, 0];
    tDist = f.d || 36;
    if (f.yaw != null) tYaw = f.yaw;
    if (f.p != null) tPitch = f.p;
    return;
  }
  tTg = [f.x, f.y, f.z || 0];
  tDist = f.d || 22;
  if (f.yaw != null) tYaw = f.yaw;
  if (f.p != null) tPitch = f.p;
}
/* ---------- the UI ---------- */
const CSS = `#kx{position:fixed;inset:0;z-index:9999;background:var(--well);color:var(--ink);display:flex;flex-direction:column;font-size:15px}
#kx[hidden]{display:none}
#kx .kx-top{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line);background:var(--pan);flex-wrap:wrap}
#kx .kx-top h2{margin:0;font-family:var(--hd);font-size:22px}
#kx .kx-top h2{flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#kx .kx-home{flex:1;overflow:auto;overscroll-behavior:contain;padding:14px 16px 30px}#kx .kx-home>div{max-width:1100px;margin:auto}#kx .kx-home h2{font-size:30px}#kx .kx-home p{margin:6px 0 12px;max-width:68ch}#kx .kx-home[hidden]{display:none}
#kx .kx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:10px}
#kx .kx-card{display:grid;gap:4px;align-content:start;text-align:left;padding:12px 14px;border-radius:12px;background:var(--card);line-height:1.4}#kx .kx-card.fit{border-color:var(--ok);background:rgba(156,194,91,.14)}#kx .kx-card .md{font-size:13px;color:var(--mut)}#kx .kx-card .md b{color:var(--ok)}#kx .kx-card .tt{font-family:var(--hd);font-size:20px;font-weight:700;line-height:1.1}#kx .kx-card .ln{font-size:14px}
#kx.home .kx-main,#kx.home #kx-view,#kx.home #kx-all{display:none}
#kx .kx-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;border-top:1px solid var(--line);background:var(--pan)}#kx .kx-bar button,#kx .kx-bar summary{min-height:38px;padding:4px 10px;font-size:14px}#kx .kx-bar button.on{border-color:var(--ink);background:var(--sel)}#kx .kx-bar [hidden]{display:none}
#kx .kx-disp summary{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--pan2);border-radius:8px;cursor:pointer;list-style:none}#kx .kx-disp summary::-webkit-details-marker{display:none}#kx .kx-disp summary::after{content:"▾"}#kx .kx-disp[open]{flex:1 0 100%;order:1}#kx .kx-disp>div{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#kx .kx-meas{flex:1 0 100%;order:2}#kx .kx-meas p{margin:2px 0}#kx .kx-meas .rul{font-size:24px}
#kx details.kx-tm{margin-top:10px}#kx .kx-tm>summary{min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer;font:700 20px/1.1 var(--hd);list-style:none}#kx .kx-tm>summary::-webkit-details-marker{display:none}#kx .kx-tm>summary::before{content:"▸";color:var(--mut)}#kx .kx-tm[open]>summary::before{content:"▾"}
#kx .sp{flex:1}
#kx button{min-height:40px}
#kx .kx-main{flex:1;display:flex;min-height:0}
#kx .kx-stage{position:relative;flex:1.45;min-width:0;min-height:0;background:var(--card);display:flex;flex-direction:column}#kx .kx-cvw{position:relative;flex:1;min-height:0}
#kx canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#kx .kx-side{flex:1;max-width:560px;min-width:330px;display:flex;flex-direction:column;border-left:1px solid var(--line);background:var(--pan);min-height:0}
#kx .kx-body{flex:1;overflow:auto;min-height:0}
#kx .kx-sb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;padding:8px 10px;border-bottom:1px solid var(--line)}
#kx .kx-sb .pl{padding:8px 10px;gap:2px 10px;background:var(--pan2)}#kx .kx-sb .pl .nm{font-size:18px;grid-column:1/-1}#kx .kx-sb .pl .tm{grid-column:1/-1;font-size:13px;min-height:1.3em}#kx .kx-sb .pl .big{font-size:30px}#kx .kx-sb .pl .vpb{grid-row:3;grid-column:1;text-align:left}#kx .kx-sb .pl .cpv{grid-row:3;grid-column:3}
#kx .kx-sb .kx-3rd{grid-column:1/-1}#kx .kx-npo{grid-column:1/-1;font-size:14px;line-height:1.35}
#kx .kx-ops{padding:4px 14px 14px;border-top:1px solid var(--line)}
#kx .ol{cursor:pointer}#kx .ols{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;min-height:44px;padding:4px 10px}#kx .ols>b{flex:1 1 130px;min-width:130px;font-weight:600;line-height:1.2;overflow-wrap:anywhere}#kx .ol.x>.ols{opacity:.75}#kx .ol.dead>.ols{opacity:.75;filter:grayscale(1)}#kx .ol .hpr{flex:0 0 auto;margin-left:auto}#kx .ol .hpr .hp{flex:none;width:74px;min-width:0}
#kx .kx-sh{font:700 12px/1 var(--hd);border:1px solid var(--line);border-radius:4px;padding:3px 5px;color:var(--mut)}
#kx .kx-step{padding:10px 14px 14px}
#kx .kx-step h3{margin:2px 0 8px;font-family:var(--hd);font-size:24px;line-height:1.1}
#kx .kx-step .who{font-family:var(--hd);font-size:15px;font-weight:600}
#kx .kx-step p{margin:6px 0;line-height:1.45}
#kx .kx-step ul{margin:6px 0;padding-left:20px;line-height:1.45}
#kx .kx-rule{border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:10px 0;background:var(--card);line-height:1.45}
#kx .kx-fh{font-size:18px;margin:12px 0 4px}#kx .kx-dice .dl{font-size:13px;color:var(--mut);margin:4px 0 3px}
#kx .die{width:40px;height:40px;min-height:40px;font-size:22px}#kx .die.rr::after{content:none}#kx .die sup{position:absolute;top:-8px;right:-9px;font:700 11px/16px Barlow,sans-serif;background:var(--top);color:var(--ink);border:1px solid var(--mut);border-radius:99px;padding:0 4px}#kx .kx-dice .dice{gap:10px;margin:6px 0 10px}
#kx .kx-dice .rs{font-size:13px;margin-top:5px;line-height:1.4}
#kx .kx-nav{display:flex;gap:8px;align-items:center;padding:8px 12px;border-top:1px solid var(--line)}
#kx .kx-nav .cnt{flex:1;text-align:center;font-size:13px;color:var(--mut)}
#kx .kx-nav select{max-width:46%;min-width:0;flex:0 1 auto;min-height:40px}#kx .kx-nav select{width:auto;max-width:46%}.kx-nav .cnt{flex-shrink:0}.kx-nav button{flex-shrink:0}
#kx .kx-pop{z-index:3;position:absolute;left:10px;top:10px;width:min(440px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:16px 18px 18px;box-shadow:0 18px 50px rgba(0,0,0,.5);line-height:1.45}
#kx .kx-pop>*{flex:none}
#kx .kx-pop[hidden]{display:none}
#kx .kx-pop h4{margin:0 36px 8px 0;font-family:var(--hd);font-size:24px;line-height:1.1}
#kx .kx-pop .st{order:-1;margin:0 36px 2px 0;font-size:13px;color:var(--mut)}#kx .kx-pop .st:has(.cat){margin-bottom:6px}
#kx .kx-pop h5{margin:12px 0 4px;font-family:var(--hd);font-size:20px}
#kx .kx-pop .x{position:absolute;right:10px;top:10px;min-height:40px;width:40px;padding:0;border-radius:99px;z-index:1}
#kx .kx-pop .now{border:1px solid var(--line);border-radius:10px;background:var(--pan);padding:8px 12px;margin:8px 0}
#kx .kx-pop p{margin:6px 0}#kx .kx-pop ul{margin:6px 0;padding-left:18px}#kx .kx-pop .fxr{margin:8px 0}#kx .kx-pop .hpr{margin:2px 0 6px}
#kx .kx-hint{position:absolute;right:10px;bottom:10px;font-size:12px;color:var(--mut);background:rgba(18,20,17,.75);padding:3px 8px;border-radius:6px;pointer-events:none}
#kx .kx-legend{position:absolute;left:8px;bottom:8px;font-size:12px;line-height:1.5;display:flex;flex-direction:column-reverse;align-items:flex-start;gap:4px;max-width:calc(100% - 16px);pointer-events:none}#kx .kx-legend summary{pointer-events:auto;cursor:pointer;list-style:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--mut);background:rgba(18,20,17,.85);font:italic 700 16px/1 Georgia,serif}#kx .kx-legend summary::-webkit-details-marker{display:none}#kx .kx-legend>div{background:rgba(18,20,17,.9);padding:4px 8px;border-radius:6px}
#kx .kx-mapbtn{display:none}
#kx .kx-hint{max-width:44%;text-align:right}
#kx .kx-camb{position:absolute;right:10px;top:10px;z-index:2;display:flex;gap:6px}#kx .kx-camb button{min-height:34px;min-width:34px;padding:2px 10px;font-size:13px;background:rgba(28,30,26,.9)}#kx .kx-camb button.on{background:var(--gold);color:var(--bg);border-color:var(--gold)}
#kx .kx-ply{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;align-items:center}#kx .kx-ply button{min-height:36px;font-size:13px;text-align:left;white-space:normal}#kx .kx-ply .kx-fr{padding:2px 10px;border-radius:99px}
#kx .kx-pc{font-weight:600}#kx .kx-pc.nw{animation:kxglow 1.2s ease-in-out 3;box-shadow:0 0 0 2px rgba(255,255,255,.55)}@keyframes kxglow{50%{box-shadow:0 0 12px 4px rgba(255,230,150,.75)}}
#kx a.kx-plyb{display:block;text-decoration:none;margin:6px 0 8px;padding:7px 10px;border-radius:8px;border:2px solid var(--amb);border-left:6px solid var(--c);background:rgba(242,181,60,.12);color:var(--ink);font-weight:700;font-size:15px}#kx a.kx-plyb.F{border-color:#ff86ad;border-left-color:var(--c);background:rgba(255,134,173,.12)}#kx a.kx-plyb small{display:block;font-weight:500;font-size:12px;color:var(--mut);margin-top:2px}
#kx a.xw,#kx a[data-pk]:not(.kx-plyb){color:var(--kw);text-decoration:underline dotted 1.5px;text-underline-offset:3px}
#kx a[data-pk^="op:"]:not(.kx-plyb){color:var(--op)}
#kx .kx-step .cat{cursor:pointer;font-weight:600;margin:1px 0}#kx .kx-step .cat .xw,#kx .kx-step .cat .kw{color:inherit;text-decoration-color:var(--s)}
#kx .ordE{color:var(--engt);font-weight:700}#kx .ordC{color:var(--cont);font-weight:700}
#kx .kx-legend .osym,#kx .kx-legend .tsym,#kx .kx-lt .tsym{width:16px;height:16px;vertical-align:-3px}#kx .kx-lt .tpip{display:none}#kx .kx-legend i{display:inline-block;width:11px;height:11px;border-radius:2px;vertical-align:-1px;margin-right:4px}
@media(max-width:350px){#kx .kx-top{padding-left:6px;padding-right:6px;gap:5px}#kx .kx-top button{padding:8px;font-size:12px}#kx .kx-nav{gap:5px;padding-left:6px;padding-right:6px}#kx .kx-nav button{padding:8px 10px}}@media(max-width:480px){#kx .kx-bt{display:none}#kx:not(.home) .kx-top h2{display:none}#kx .kx-nav .cnt{font-size:12px}}
@media(max-width:900px){#kx .kx-nav button{min-height:44px}#kx .kx-main{flex-direction:column;overflow-y:auto;overscroll-behavior:contain}#kx .kx-stage{flex:none}#kx .kx-cvw{flex:none;height:46vh}#kx .kx-side{max-width:none;min-width:0;border-left:0;border-top:1px solid var(--line);flex:none;min-height:100%}#kx .kx-body{flex:1 0 auto;overflow:visible}#kx .kx-nav{position:sticky;bottom:0;z-index:2;background:var(--pan)}#kx .kx-mapbtn{display:inline-flex;align-items:center;padding:4px 9px}#kx .kx-pop{position:fixed;left:0;right:0;top:auto;bottom:60px;width:auto;max-height:50vh;z-index:5;border-radius:16px 16px 0 0}#kx .kx-top h2{font-size:18px}#kx .kx-hint{display:none}#kx .kx-top{flex-wrap:nowrap;gap:6px;padding:6px 8px}#kx .kx-top button{padding:4px 8px;font-size:13px;white-space:nowrap;flex-shrink:0}#kx .kx-top h2{white-space:nowrap}#kx .kx-legend{font-size:12px}#kx-cnt{white-space:nowrap;font-size:12px}#kx .kx-nav{gap:6px;padding:8px}#kx .kx-nav select{max-width:40%;flex:1 1 0}}
`;
function build() {
  if ($x('kx')) return;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const HINT = [
    'Tap anything · one finger moves · two fingers zoom, turn and tilt · mouse: scroll zooms, Shift-drag turns',
    'Tap anything · one finger moves · two fingers zoom and turn · mouse: scroll zooms, Shift-drag turns',
  ];
  const d = document.createElement('div');
  d.id = 'kx';
  d.hidden = true;
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-label', 'Example game');
  d.innerHTML = `<div class="kx-top"><button id="kx-all">☰ All examples</button><h2 id="kx-t"></h2><span class="sp"></span><button id="kx-view">Map view</button><button id="kx-close">✕ Close</button></div>
 <div class="kx-home" id="kx-home" hidden></div>
 <div class="kx-main"><div class="kx-stage"><div class="kx-cvw"><canvas id="kx-cv" aria-label="3D killzone of the example game"></canvas>
 <details class="kx-legend"><summary aria-label="Explain the colours" title="Explain the colours">i</summary><div id="kx-legend"></div></details>
 <div class="kx-camb"><button id="kx-zout" aria-label="Zoom out" title="Zoom out">−</button><button id="kx-zin" aria-label="Zoom in" title="Zoom in">＋</button><button id="kx-turn" title="Turn the view by a quarter">↻ 90°</button><button id="kx-ctr" title="Back to the camera of this step">⌖ Recenter</button></div>
 <div class="kx-hint">${HINT[0]}</div></div>
 <div class="kx-bar"><button data-sw="meas">Measure</button><label class="ckl" id="kx-opn"><input type="checkbox" data-sw="opn"> Operative names</label><details class="kx-disp"><summary>Display</summary><div>${[
   ['ter', 'Terrain', 'Letters of the terrain pieces'],
   ['lbl', 'Labels', 'Names of doors, markers and equipment'],
   ['mk', 'Markers', 'Objective markers and equipment'],
   ['dims', 'Dimensions', 'Scale; the size of the terrain piece that is selected'],
   ['unit', '', 'Inches or centimetres'],
 ]
   .map(([k, n, t]) => `<button data-sw="${k}" data-n="${n}" title="${t}"></button>`)
   .join('')}</div></details><div class="kx-meas" id="kx-meas" hidden></div></div>
 <div class="kx-pop" id="kx-pop" hidden></div></div>
 <div class="kx-side"><div class="kx-sb" id="kx-sb"></div><div class="kx-body" id="kx-body"><div class="kx-step" id="kx-step" aria-live="polite"></div><div class="kx-ops" id="kx-ops"></div></div>
 <div class="kx-nav"><button id="kx-prev" aria-label="Back">←<span class="kx-bt"> Back</span></button><select id="kx-jump" aria-label="Jump to"></select><span class="cnt" id="kx-cnt"></span><button id="kx-map" class="kx-mapbtn" aria-label="Show map or text">▼ Text</button><button id="kx-next" class="pri">Next →</button></div></div></div>`;
  document.body.appendChild(d);
  cv = $x('kx-cv');
  cx = cv.getContext('2d');
  $x('kx-close').addEventListener('click', close);
  $x('kx-all').addEventListener('click', () => home(SC.id));
  $x('kx-home').addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) open(null, b.dataset.go);
  });
  d.querySelector('.kx-bar').addEventListener('click', e => {
    const b = e.target.closest('[data-sw]');
    if (b) swDo(b.dataset.sw);
  });
  swShow();
  $x('kx-prev').addEventListener('click', () => go(cur - 1));
  $x('kx-next').addEventListener('click', () => {
    if (cur >= ST.length - 1) close();
    else go(cur + 1);
  });
  $x('kx-jump').addEventListener('change', e => go(+e.target.value));
  const KM = () => d.querySelector('.kx-main');
  $x('kx-map').addEventListener('click', () => {
    const m = KM();
    if (m.scrollTop > 8) m.scrollTo({ top: 0, behavior: 'smooth' });
    else m.scrollTo({ top: $x('kx-sb').getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop, behavior: 'smooth' });
  });
  KM().addEventListener(
    'scroll',
    () => {
      $x('kx-map').textContent = KM().scrollTop > 8 ? '▲ Map' : '▼ Text';
    },
    { passive: true },
  );
  $x('kx-view').addEventListener('click', () => {
    ortho = !ortho;
    $x('kx-view').textContent = ortho ? '3D view' : 'Map view';
    d.querySelector('.kx-hint').textContent = ortho ? HINT[1] : HINT[0];
    dirty = true;
  });
  /* taps in the score cards, the text and the list of operatives: a thing or rule (data-pk), else an operative (data-op) */
  ['kx-sb', 'kx-step', 'kx-ops'].forEach(id =>
    $x(id).addEventListener('click', e => {
      if (e.target.closest('[data-a=info]')) return;
      const q = e.target.closest('[data-pk]') || (e.target.closest('.cat') || e.target).querySelector('.cat [data-pk],:scope>[data-pk]'),
        r = e.target.closest('[data-op]');
      if (q) {
        const [k, id] = q.dataset.pk.split(':');
        sel = { k, id };
      } else if (r) {
        const o = opById(ST[cur], r.dataset.op);
        sel = { k: 'op', id: r.dataset.op };
        if (o && !o.gone) focus({ x: o.x, y: o.y, z: opZ(o), d: 20 });
      } else return;
      showPop();
      dirty = true;
    }),
  );
  $x('kx-ops').addEventListener('toggle', e => e.target.dataset.tm && (TMO[e.target.dataset.tm] = e.target.open), true);
  $x('kx-pop').addEventListener('click', e => {
    if (e.target.closest('.x')) {
      sel = null;
      showPop();
      dirty = true;
      return;
    }
    const q = e.target.closest('[data-pk]');
    if (q) {
      const [k, id] = q.dataset.pk.split(':');
      sel = { k, id };
      showPop();
      dirty = true;
    }
  });
  document.addEventListener('keydown', e => {
    if (HOME && e.key === 'Escape') return close();
    if (!openF) return;
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') {
      go(cur + 1);
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      go(cur - 1);
      e.preventDefault();
    } else if (e.key === 'Escape') {
      if (sel) {
        sel = null;
        showPop();
        dirty = true;
      } else close();
    }
  });
  /* pointer: rotate, zoom, pick */
  const pts = new Map();
  let drag = null;
  const panBy = (dx, dy) => {
    const C = cam(),
      s = dist / FOC(),
      l = (Math.hypot(C.f[0], C.f[1]) || 1) * Math.max(0.4, Math.sin(pitch));
    tTg[0] = Math.max(-3, Math.min(BW + 3, tTg[0] - C.r[0] * dx * s + (C.f[0] / l) * dy * s));
    tTg[1] = Math.max(-3, Math.min(BH + 3, tTg[1] - C.r[1] * dx * s + (C.f[1] / l) * dy * s));
  };
  /* 3D: zoom by f; the ground under pixel (x, y) stays where it is */
  const zoom3 = (f, x = W / 2, y = H / 2) => {
    const d = tDist;
    tDist = Math.max(7, Math.min(60, d / f));
    const q = ((1 - tDist / d) * d) / dist;
    panBy((W / 2 - x) * q, (H / 2 - y) * q);
  };
  [
    ['kx-zin', 1.4],
    ['kx-zout', 1 / 1.4],
  ].forEach(([id, f]) => $x(id).addEventListener('click', () => (ortho ? MV.zoom(f) : zoom3(f))));
  const tilt = dy => (tPitch = Math.max(0.2, Math.min(1.5, tPitch + dy * 0.006)));
  const TF = twoFingers((f, a, t, p, d) => {
    tYaw += a;
    if (t) tilt(t);
    if (f !== 1) zoom3(f, ...p);
    panBy(...d);
  });
  $x('kx-turn').addEventListener('click', () => {
    if (ortho) MV.quarter();
    else tYaw += Math.PI / 2;
  });
  $x('kx-ctr').addEventListener('click', () => {
    if (ortho) {
      MV.reset();
      return;
    }
    const S = ST[cur];
    focus(S && S.f);
    if (!(S && S.f && S.f.p != null)) tPitch = 0.85;
    dirty = true;
  });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  fingerGuard(cv, pts, () => {
    drag = null;
    TF.end();
    MV.end();
  });
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, mv: 0 };
  });
  cv.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      const r = cv.getBoundingClientRect();
      (ortho ? MV.fingers : TF.step)(...[...pts.values()].map(q => [q[0] - r.left, q[1] - r.top]));
      if (drag) drag.mv = 99;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.mv += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (ortho) {
      if (drag.mv < 7) return;
      if (e.shiftKey || e.buttons & 6) MV.turn(dx * 0.008);
      else MV.move(dx, dy);
      return;
    }
    if (drag.mv < 7) return;
    if (!(e.shiftKey || e.buttons & 6)) return panBy(dx, dy);
    tYaw -= dx * 0.008;
    tilt(dy);
  });
  const up = e => {
    if (drag && drag.mv < 7 && pts.size === 1 && SW.meas) {
      const r = cv.getBoundingClientRect(),
        q = floorAt(e.clientX - r.left, e.clientY - r.top);
      if (q) {
        const p = [Math.max(0, Math.min(BW, q[0])), Math.max(0, Math.min(BH, q[1]))];
        mPt = mPt.length === 1 ? [mPt[0], p] : [p];
        swShow();
      }
    } else if (drag && drag.mv < 7 && pts.size === 1) {
      const r = cv.getBoundingClientRect();
      const p = pickAt(e.clientX - r.left, e.clientY - r.top);
      sel = p && !(sel && p.k === sel.k && p.id === sel.id) ? p : null;
      showPop();
      /* the click that follows this tap must not hit a word of the box that has just opened under the finger */
      $x('kx-pop').style.pointerEvents = 'none';
      setTimeout(() => ($x('kx-pop').style.pointerEvents = ''), 350);
      dirty = true;
    }
    pts.delete(e.pointerId);
    TF.end();
    if (ortho) MV.end();
    if (!pts.size) {
      drag = null;
    } else if (drag) [drag.x, drag.y] = [...pts.values()][0];
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', e => {
    pts.delete(e.pointerId);
    drag = null;
    TF.end();
    MV.end();
  });
  cv.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      if (ortho) {
        const r = cv.getBoundingClientRect();
        MV.zoom(1 - Math.sign(e.deltaY) * 0.12, e.clientX - r.left, e.clientY - r.top);
        return;
      }
      const r = cv.getBoundingClientRect();
      zoom3(1 - Math.sign(e.deltaY) * 0.08, e.clientX - r.left, e.clientY - r.top);
    },
    { passive: false },
  );
  window.addEventListener('resize', () => {
    if (openF) resize();
  });
  if (window.ResizeObserver)
    new ResizeObserver(() => {
      if (openF) resize();
    }).observe(cv);
}
/* switches of the map, the same as in the killzone tab (map/killzone3d): letters of the terrain, labels, markers, names of the operatives, dimensions, measuring.
   Here everything but the dimensions is on at first */
const SW = { ter: 1, lbl: 1, mk: 1, opn: 1, dims: 0, meas: 0 };
let mPt = []; // the points that are being measured
function swDo(k) {
  if (k === 'unit') window.KT_UI.unit();
  else SW[k] = SW[k] ? 0 : 1;
  if (k === 'meas') mPt = [];
  swShow();
}
function swShow() {
  document.querySelectorAll('#kx .kx-bar [data-sw]').forEach(b => {
    const k = b.dataset.sw;
    if (k === 'opn') b.checked = !!SW.opn;
    else if (k === 'unit') b.textContent = MU.name();
    else if (k === 'meas') {
      b.textContent = SW.meas ? 'Stop measuring' : 'Measure';
      b.classList.toggle('on', !!SW.meas);
    } else b.textContent = b.dataset.n + ': ' + (SW[k] ? 'on' : 'off');
  });
  const m = $x('kx-meas');
  m.hidden = !SW.meas;
  m.innerHTML = SW.meas ? rulText(...mPt) || '<p class="sm">Tap point A and then point B on the floor.</p>' : '';
  dirty = true;
}
/* the screen with all example missions; fit = the one for the mode that is set up */
function home(fit) {
  build();
  openF = false;
  HOME = true;
  sel = null;
  $x('kx').hidden = false;
  $x('kx').classList.add('home');
  $x('kx-home').hidden = false;
  $x('kx-t').textContent = 'Example missions';
  document.body.style.overflow = 'hidden';
  if (SC && ST.length) SC.last = cur;
  $x('kx-home').innerHTML = `<div><h2>Choose an example mission</h2><p>Eight games, one for every way to play. Each is told step by step on the map: read along, tap anything for its rule.</p><div class="kx-cards">${SCNL.map(k => {
    const d = SCN[k],
      [, md, , ms] = d.n.match(/^(.*?): (.*) \((.*)\)$/),
      n = d.last > 0 && d.last < d.STEPS.length - 1 ? d.last + 1 : 0;
    return `<button type="button" class="kx-card${k === fit ? ' fit' : ''}" data-go="${k}"><span class="md">${esc(md)} · ${esc(ms)}</span><span class="tt">${d.side.map((s, i) => `<span style="color:${s.c}">${esc(s.n)}</span>`).join(' vs ')}</span><span class="ln">${SCNT[k]}</span>${n ? `<span class="md"><b>Go on at step ${n} of ${d.STEPS.length}</b></span>` : ''}</button>`;
  }).join('')}</div></div>`;
  $x('kx-home').scrollTop = 0;
}
let HOME = false;
function homeOff() {
  HOME = false;
  $x('kx').classList.remove('home');
  $x('kx-home').hidden = true;
}
/* where the reader is, as data; resume(p) opens it again (ui/resume of the tracker) */
let BACK = null; // is being opened again
const kxMain = () => document.querySelector('#kx .kx-main');
function place() {
  if (BACK) return BACK;
  if (HOME) return { home: 1 };
  if (!openF) return null;
  return { id: SC.id, sw: Object.assign({}, SW, { meas: 0 }), tm: TMO.slice(), i: cur, o: ortho, c: [tYaw, tPitch, tDist], t: tTg, mv: MV.view(), sel, y: kxMain().scrollTop, b: $x('kx-body').scrollTop };
}
function resume(p) {
  if (p.home) return home();
  if (!SCN[p.id]) return;
  BACK = p;
  TMO = (Array.isArray(p.tm) ? p.tm : []).slice();
  open(+p.i || 0, p.id, () => {
    BACK = null;
    if ([p.c, p.t].flat().every(Number.isFinite)) {
      [yaw, pitch, dist] = [tYaw, tPitch, tDist] = p.c;
      tTg = p.t.slice();
      tg = p.t.slice();
    }
    MV.view(p.mv);
    Object.keys(SW).forEach(k => p.sw && k in p.sw && (SW[k] = p.sw[k] ? 1 : 0));
    swShow();
    if (!!p.o !== ortho) $x('kx-view').click();
    sel = p.sel || null;
    showPop();
    kxMain().scrollTop = +p.y || 0;
    $x('kx-body').scrollTop = +p.b || 0;
    dirty = true;
  });
}
function open(i, id, then) {
  build();
  homeOff();
  if (id && SCN[id] && (!SC || id !== SC.id || !ST.length)) {
    if (SC) SC.last = cur;
    useScn(id);
    PIECES = null;
    WALL = null;
    ST = [];
    sel = null;
  }
  if (i == null) i = SC.last && SC.last < STEPS.length - 1 ? SC.last : 0;
  if (!PIECES) PIECES = terrain();
  if (!ST.length) ST = KX.compile();
  $x('kx-t').textContent = SC.n;
  $x('kx-legend').innerHTML =
    SIDE.map(s => `<i style="background:${s.c}"></i>${esc(s.n)}`).join(' · ') +
    `<br>${KT_UI.ordSym('E')} Engage · ${KT_UI.ordSym('C')} Conceal${(SC.legend || '').split(' ').filter(Boolean).map(c => ` · <span class="kx-lt" style="color:${KT_UI.tok(c).D.col}">${KT_UI.tokInfo(c).svg}</span> ${esc(KT_UI.tok(c).D.n)}`).join('')} · <i style="background:#b3372d"></i>injured`;
  openF = true;
  $x('kx').hidden = false;
  document.body.style.overflow = 'hidden';
  $x('kx-jump').innerHTML = KX.chapters()
    .map(([j, n]) => `<option value="${j}">${esc(n)}</option>`)
    .join('');
  requestAnimationFrame(() => {
    resize();
    go(i != null ? i : KX.last || 0, true);
    if (then) then();
    if (!raf) raf = requestAnimationFrame(loop);
  });
}
function close() {
  openF = false;
  const d = $x('kx');
  if (d) homeOff();
  if (d) d.hidden = true;
  document.body.style.overflow = '';
  sel = null;
}
function go(i, force) {
  i = Math.max(0, Math.min(ST.length - 1, i));
  if (i === cur && !force) return;
  cur = i;
  KX.last = i;
  const S = ST[i];
  if (sel && sel.k === 'op') {
    const o = opById(S, sel.id);
    if (!o || o.gone) sel = null;
  }
  focus(S.f);
  renderSide();
  showPop();
  dirty = true;
}
const PKT = c => `data-pk="tok:${c}"`;
/* one line for each operative, as in the Operatives tab */
function opRow(o) {
  const st = o.inc ? 'incapacitated' : o.exp ? 'expended' : '';
  return `<div class="ol${o.inc ? ' dead' : o.exp ? ' x' : ''}" style="--c:${SIDE[o.s].c}" data-op="${o.id}"><div class="ols">${o.inc ? '' : KT_UI.ordSym(o.ord)}<b>${esc(o.n)}</b><span class="kx-sh" title="Name on the map">${esc(o.sh)}</span>${st ? `<span class="sm mut">${st}</span>` : ''}<div class="hpr">${KT_UI.hpBar(o)}${o.inc ? '' : KT_UI.tokBar(o.tok || [], PKT)}</div>${o.inc ? '' : fxOf(o)}</div></div>`;
}
/* effects that are no tokens in the tracker either: changes to the APL */
const FXC = { apl: ['R', 'Rule in effect', 'APL +1'], stun: ['W', 'Stun', 'APL −1', 1], ince: ['A', 'Incentivise', 'APL +1'], nurg: ['S', 'Nurglings', 'APL −1', 1] };
const fxOf = o => (o.tok || []).filter(t => FXC[t]).map(t => KT_UI.chip(...FXC[t].concat(FXC[t].length < 4 ? [0] : []), PKT(t))).join('');
/* score card of a side, as in the tracker */
function plCard(s) {
  const S = ST[cur],
    d = SIDE[s],
    ply = (S.ply && S.ply[s]) || [];
  return `<div class="pl${s === 2 ? ' kx-3rd' : ''}" style="--c:${d.c}"><div class="nm">${d.n}</div><div class="tm">${d.npo ? 'No player' : 'Player ' + (s + 1)} ${S.ini === s ? '<span class="ini">Initiative</span>' : ''}<span class="opn">${d.npo ? 'NPOs' : 'Operatives'} <b>${exLeft(S, s)}</b></span></div>${
    d.npo ? `<div class="kx-npo">${S.sb[s] || '&nbsp;'}</div>` : `<div class="big vpb">${S.vp[s]}<small>VP</small></div><div class="big cpv">${S.cp[s]}<small>CP</small></div>`
  }<div class="kx-ply">${FAC[s] && FAC[s].length ? `<button type="button" class="tk kx-fr" data-pk="fac:${s}">📜 ${d.npo ? 'NPO rules' : 'Faction rules'}</button>` : ''}${ply
    .map(p => `<button type="button" class="fxc kx-pc${p.nw ? ' nw' : ''}" style="--s:${KT_UI.col(p.t)}" data-pk="rl:${esc(p.k)}">${KT_UI.srcB(p.t)}<span>${esc(p.n)}</span></button>`)
    .join('')}</div></div>`;
}
/* row below the score cards, as in the tracker: crit and tac of the scenario, in the other modes the mission */
function exOps(S) {
  const c = exCtx();
  return KT_UI.opsRow({ pack: c.pack, crit: SC.crit, nm: c.nm, ms: c.ms, tac: (S.tac || []).map((v, s) => [SIDE[s].n, SIDE[s].c, SC.tac[s], v]) });
}
/* names of ploys, faction rules, abilities and equipment in the text look like the badges of the tracker: the first time in each step, later as usual tappable words */
function exBadges(root) {
  const seen = new Set(),
    S = ST[cur],
    /* Icon Bearer, Grenadier ...: here usually the operative, not its ability */
    ops = S.ops.map(o => o.n.toLowerCase()).join('|');
  root.querySelectorAll('a.xw,.kw,a[data-pk^="eq:"]').forEach(a => {
    if (a.closest('.cat,.afx,summary,h3,h4,button,.kx-plyb,.who')) return;
    const [k, id] = (a.dataset.pk || '').split(':'),
      q = k === 'eq' && S.eq.find(x => x.id === id),
      e = k === 'xw' ? EXWI[id] && EXWI[id][2] : q && EQD[q.k || q.t] && EQD[q.k || q.t][1],
      c = k ? KT_UI.catOf(e || '') : KT_UI.kind(a.dataset.k),
      t = a.textContent.toLowerCase();
    if (!q && ops.includes(t)) return;
    if (!/^[SFRAE]$/.test(c) || seen.has(t)) return;
    seen.add(t);
    const w = document.createElement('span');
    w.className = 'cat';
    w.style.setProperty('--s', KT_UI.col(c));
    w.innerHTML = KT_UI.srcB(c);
    a.replaceWith(w);
    w.append(a);
  });
}
/* symbols of tokens in the texts of the steps -> those of the tracker */
const GLY = { '●●': 'g2', '●○': 'g1', '○○': 'g0', '✠': 'orator', '♨': 'blaze', '≈': 'doused', '✚': 'cad', '☣': 'poison', '♦': 'bleed' };
const symHtml = h => h.replace(/ \([▲✷]\)/g, '').replace(/●●|●○|○○|[✠♨≈✚☣♦]/g, c => `<span class="kx-lt" style="color:${KT_UI.tok(GLY[c]).D.col}">${KT_UI.tokInfo(GLY[c]).svg}</span>`);
/* lists of operatives that are open; they stay so from step to step */
let TMO = [];
/* operatives in the game / all that were set up so far */
const exLeft = (S, s) => (l => `${l.filter(o => !o.inc).length}/${l.length}`)(S.ops.filter(o => o.s === s && !(o.res && o.off)));
function renderSide() {
  const S = ST[cur];
  $x('kx-sb').innerHTML = SIDE.map((_, s) => plCard(s)).join('') + exOps(S);
  $x('kx-ops').innerHTML = SIDE
    .map((_, s) => {
      const l = S.ops.filter(o => o.s === s && !(o.res && o.off));
      return l.length ? `<details class="kx-tm" data-tm="${s}" ${TMO[s] ? 'open' : ''}><summary style="color:${SIDET(s)}">${SIDE[s].n} <span class="sm mut">${exLeft(S, s)}</span></summary>${l.map(opRow).join('')}</details>` : '';
    })
    .join('');
  const st = S.step;
  const nwp = [0, 1]
    .flatMap(s =>
      ((S.ply && S.ply[s]) || [])
        .filter(p => p.nw)
        .map(
          p =>
            `<a href="#" onclick="return false" class="kx-plyb ${p.t}" data-pk="rl:${esc(p.k)}" style="--c:${SIDE[s].c}"><span class="cat-t">${p.t === 'S' ? 'Strategy Ploy' : 'Firefight Ploy'}</span> ${esc(p.n)} <small>${SIDE[s].n}</small></a>`,
        ),
    )
    .join('');
  $x('kx-step').innerHTML =
    `<div class="who">${[S.ph && `<span class="mut">${esc(S.ph)}</span>`, st.who != null && `<span style="color:${SIDET(st.who)}">${SIDE[st.who].n}</span>`].filter(Boolean).join(' · ')}</div><h3>${esc(st.h)}</h3>${nwp}${symHtml(st.b)}`;
  exWrap($x('kx-step'));
  window.KT_KW && KT_KW($x('kx-step'), exCtx());
  exBadges($x('kx-step'));
  $x('kx-body').scrollTop = 0;
  {
    const m = document.querySelector('#kx .kx-main'),
      sb = $x('kx-sb');
    if (m && m.scrollTop > 0) {
      const dd = sb.getBoundingClientRect().top - m.getBoundingClientRect().top;
      if (dd < 0) m.scrollTop += dd;
    }
  }
  $x('kx-cnt').textContent = cur + 1 + ' / ' + ST.length;
  $x('kx-prev').disabled = cur === 0;
  $x('kx-next').textContent = cur >= ST.length - 1 ? 'Finish' : 'Next' + ' →';
  const ch = KX.chapters();
  let j = 0;
  ch.forEach(([k], n) => {
    if (k <= cur) j = n;
  });
  $x('kx-jump').selectedIndex = j;
}
function showPop() {
  const p = $x('kx-pop');
  if (!p) return;
  if (!sel) {
    p.hidden = true;
    return;
  }
  const S = ST[cur];
  const h = KX.info(sel, S, cur);
  if (!h) {
    p.hidden = true;
    return;
  }
  p.innerHTML = `<button class="x" aria-label="Close">✕</button>` + symHtml(h);
  p.hidden = false;
  p.scrollTop = 0;
  exWrap(p);
  window.KT_KW && KT_KW(p, exCtx(sel));
}
/* public */
window.KTEX = {
  open,
  home,
  ids: () => SCNL.slice(),
  _range: () => exRange,
  _sw: k => (k ? swDo(k) : Object.assign({}, SW)),
  place,
  resume,
  close,
  _KX: KX,
  doorPx: () => dhit.filter((q, i) => i === dhit.findLastIndex(z => z[2] === q[2])), // its label, otherwise the door itself
  _go: go,
  _state: () => ST[cur],
  at: (x, y, z) => proj([x, y, z || 0]),
  _set: o => {
    if ('ortho' in o) ortho = o.ortho;
    if ('yaw' in o) {
      yaw = tYaw = o.yaw;
    }
    if ('pitch' in o) {
      pitch = tPitch = o.pitch;
    }
    if ('dist' in o) {
      dist = tDist = o.dist;
    }
    dirty = true;
  },
};
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-ex="open"]');
  if (b) {
    e.preventDefault();
    home(b.dataset.scn);
  }
});

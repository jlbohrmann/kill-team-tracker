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
const CSS = `#kx{position:fixed;inset:0;z-index:9999;background:#141613;color:var(--ink,#ece6d6);display:flex;flex-direction:column;font-size:15px}
#kx[hidden]{display:none}
#kx .kx-top{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line,#3d4239);background:var(--pan,#232620);flex-wrap:wrap}
#kx .kx-top h2{margin:0;font-family:var(--hd);font-size:22px}
#kx #kx-scn{max-width:min(560px,60vw);min-height:36px}
#kx .kx-top .ph{font-family:var(--hd);font-size:18px;color:var(--mut,#a7a493);font-weight:600}
#kx .sp{flex:1}
#kx button{min-height:40px}
#kx .kx-main{flex:1;display:flex;min-height:0}
#kx .kx-stage{position:relative;flex:1.45;min-width:0;min-height:0;background:#1d1f1b}
#kx canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#kx .kx-side{flex:1;max-width:560px;min-width:330px;display:flex;flex-direction:column;border-left:1px solid var(--line,#3d4239);background:var(--pan,#232620);min-height:0}
#kx .kx-sb{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 10px;border-bottom:1px solid var(--line,#3d4239)}
#kx .kx-pl{border:1px solid var(--line,#3d4239);border-top:4px solid var(--c);border-radius:8px;padding:5px 8px;background:var(--pan2,#2c302a)}
#kx .kx-pl .nm{font-family:var(--hd);font-weight:700;font-size:17px;line-height:1.1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0 6px}
#kx .kx-pl .nm small{font-weight:600;color:var(--mut,#a7a493);font-size:13px;white-space:nowrap}
#kx .kx-pl .vc{font-family:var(--hd);font-size:15px;margin:2px 0 3px}
#kx .kx-pl .vc b{font-size:22px}
#kx .kx-op{display:flex;align-items:center;gap:5px;font-size:12.5px;line-height:1.25;cursor:pointer;padding:1px 2px;border-radius:4px}
#kx .kx-op:hover{background:rgba(255,255,255,.06)}
#kx .kx-op .o{width:14px;height:14px;border-radius:3px;font-size:10px;font-weight:800;color:#fff;text-align:center;line-height:14px;flex:none}
#kx .kx-op .n{flex:1}
#kx .kx-op .tk{white-space:nowrap}
#kx .kx-op .bar{width:44px;height:6px;background:#3a3a34;border-radius:3px;overflow:hidden;flex:none}
#kx .kx-op .bar i{display:block;height:100%}
#kx .kx-op .wv{width:36px;text-align:right;flex:none;font-variant-numeric:tabular-nums}
#kx .kx-op.x{opacity:.45;text-decoration:line-through}
#kx .kx-op.e .n{color:var(--mut,#a7a493)}
#kx .kx-step{flex:1;overflow:auto;padding:10px 14px 14px}
#kx .kx-step h3{margin:2px 0 6px;font-family:var(--hd);font-size:22px;line-height:1.15}
#kx .kx-step .who{font-size:13px;font-weight:700;letter-spacing:.03em;text-transform:uppercase}
#kx .kx-step p{margin:6px 0;line-height:1.45}
#kx .kx-step ul{margin:6px 0;padding-left:20px;line-height:1.45}
#kx .kx-rule{border-left:3px solid #e9d77a;background:rgba(233,215,122,.07);padding:5px 9px;margin:8px 0;border-radius:0 6px 6px 0;font-size:14px;line-height:1.4}
#kx .kx-rule b:first-child{color:#e9d77a}
#kx .kx-dice{margin:8px 0;padding:6px 8px;background:#1b1d19;border:1px solid var(--line,#3d4239);border-radius:8px}
#kx .kx-fh{font-size:17px;margin:12px 0 4px}#kx .kx-dice .dl{font-size:13px;color:var(--mut,#a7a493);margin:4px 0 3px}
#kx .kx-dice .dr{display:flex;gap:11px 9px;flex-wrap:wrap;align-items:center}
#kx .d{width:28px;height:28px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;border:2px solid #777;background:#e9e5d8;color:#222;position:relative}
#kx .d.c{background:#f2c94c;border-color:#b8860b}
#kx .d.n{background:#f4f1e8;border-color:#a9a28c}
#kx .d.f{background:#5a5a54;border-color:#45453f;color:#e0e0da;text-decoration:line-through}
#kx .d.a{background:transparent;border-style:dashed;border-color:#e9d77a;color:#e9d77a;font-size:11px}
#kx .d.def.n{background:#cfe6f5;border-color:#5f8fb0}
#kx .d.def.c{background:#7cc4f2;border-color:#2f7fb8}
#kx .d sup{position:absolute;top:-8px;right:-7px;font-size:10px;background:#c0392b;color:#fff;border-radius:7px;padding:0 3px;line-height:13px;text-decoration:none}
#kx .kx-dice .rs{font-size:13.5px;margin-top:5px;line-height:1.4}
#kx .kx-nav{display:flex;gap:8px;align-items:center;padding:8px 12px;border-top:1px solid var(--line,#3d4239)}
#kx .kx-nav .cnt{flex:1;text-align:center;font-size:13px;color:var(--mut,#a7a493)}
#kx .kx-nav select{max-width:46%;min-width:0;flex:0 1 auto;min-height:40px}#kx .kx-nav select{width:auto;max-width:46%}.kx-nav .cnt{flex-shrink:0}.kx-nav button{flex-shrink:0}
#kx .kx-pop{z-index:3;position:absolute;left:10px;top:10px;max-width:min(380px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;background:rgba(28,30,26,.97);border:1px solid #6b6a58;border-radius:10px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.5);font-size:14px;line-height:1.42}
#kx .kx-pop[hidden]{display:none}
#kx .kx-pop h4{margin:0 26px 2px 0;font-family:var(--hd);font-size:20px}
#kx .kx-pop .st{font-size:12.5px;color:var(--mut,#a7a493);margin-bottom:6px}
#kx .kx-pop .x{position:absolute;right:6px;top:6px;min-height:28px;padding:2px 8px}
#kx .kx-pop .now{border-left:3px solid #e9d77a;background:rgba(233,215,122,.08);padding:5px 8px;margin:7px 0;border-radius:0 6px 6px 0}
#kx .kx-pop table{border-collapse:collapse;font-size:12.5px;margin:4px 0;width:100%}
#kx .kx-pop td,#kx .kx-pop th{border-bottom:1px solid #3d4239;padding:2px 4px;text-align:left}
#kx .kx-pop ul{margin:4px 0;padding-left:18px}
#kx .kx-hint{position:absolute;right:10px;bottom:10px;font-size:12px;color:var(--mut,#a7a493);background:rgba(18,20,17,.75);padding:3px 8px;border-radius:6px;pointer-events:none}
#kx .kx-legend{position:absolute;left:8px;bottom:8px;font-size:12px;line-height:1.5;display:flex;flex-direction:column-reverse;align-items:flex-start;gap:4px;max-width:calc(100% - 16px);pointer-events:none}#kx .kx-legend summary{pointer-events:auto;cursor:pointer;list-style:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--mut,#a7a493);background:rgba(18,20,17,.85);font:italic 700 16px/1 Georgia,serif}#kx .kx-legend summary::-webkit-details-marker{display:none}#kx .kx-legend>div{background:rgba(18,20,17,.9);padding:4px 8px;border-radius:6px}
#kx .kx-mapbtn{display:none}
#kx .kx-hint{max-width:44%;text-align:right}
#kx .kx-camb{position:absolute;right:10px;top:10px;z-index:2;display:flex;gap:6px}#kx .kx-camb button{min-height:34px;min-width:34px;padding:2px 10px;font-size:13px;background:rgba(28,30,26,.9)}#kx .kx-camb button.on{background:#e9d77a;color:#1a1c19;border-color:#e9d77a}
#kx .kx-ply{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 5px;align-items:center}#kx .kx-plyl{font-size:11px;color:var(--mut,#a7a493);text-transform:uppercase;letter-spacing:.03em;width:100%}
#kx button.kx-pc{height:auto;max-width:100%;white-space:normal;min-height:34px;padding:4px 10px 4px 7px;font-size:12.5px;font-weight:700;border-radius:17px;display:inline-flex;align-items:center;gap:5px;line-height:1.15;text-align:left}#kx .kx-pc i{font-style:normal;font-size:11px;font-weight:800;width:18px;height:18px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;flex:none}
#kx .kx-pc.S{background:rgba(233,215,122,.16);border:1.5px solid #e9d77a;color:#f3e7b0}#kx .kx-pc.S i{background:#e9d77a;color:#1a1c19}#kx .kx-pc.F{background:rgba(255,143,107,.16);border:1.5px solid #ff8f6b;color:#ffd0bf}#kx .kx-pc.F i{background:#ff8f6b;color:#1a1c19}
#kx .kx-pc.nw{animation:kxglow 1.2s ease-in-out 3;box-shadow:0 0 0 2px rgba(255,255,255,.55)}@keyframes kxglow{50%{box-shadow:0 0 12px 4px rgba(255,230,150,.75)}}
#kx a.kx-plyb{display:block;text-decoration:none;margin:6px 0 8px;padding:7px 10px;border-radius:8px;border:2px solid #e9d77a;border-left:6px solid var(--c);background:rgba(233,215,122,.12);color:#ece6d6;font-weight:700;font-size:15px}#kx a.kx-plyb.F{border-color:#ff8f6b;border-left-color:var(--c);background:rgba(255,143,107,.12)}#kx a.kx-plyb i{font-style:normal;display:inline-block;font-size:11.5px;text-transform:uppercase;letter-spacing:.04em;padding:1px 6px;border-radius:4px;background:#e9d77a;color:#1a1c19;margin-right:4px;vertical-align:1px}#kx a.kx-plyb.F i{background:#ff8f6b}#kx a.kx-plyb small{display:block;font-weight:500;font-size:12.5px;color:var(--mut,#a7a493);margin-top:2px}
#kx a.xw{color:#ffd27a;text-decoration:underline dotted;text-underline-offset:3px}
#kx .ordE{color:#ff9d5c;font-weight:700}#kx .ordC{color:#6cc0f0;font-weight:700}
#kx .kx-legend i{display:inline-block;width:11px;height:11px;border-radius:2px;vertical-align:-1px;margin-right:4px}
@media(max-width:350px){#kx .kx-top{padding-left:6px;padding-right:6px;gap:5px}#kx .kx-top button{padding:8px;font-size:12px}#kx .kx-nav{gap:5px;padding-left:6px;padding-right:6px}#kx .kx-nav button{padding:8px 10px}}@media(max-width:480px){#kx .kx-bt,#kx .kx-top h2{display:none}#kx .kx-top #kx-scn{flex:1;max-width:none}#kx .kx-nav .cnt{font-size:11.5px}}
@media(max-width:900px){#kx .kx-ln,#kx .kx-top .ph{display:none}#kx .kx-op .bar{flex:2}#kx .kx-nav button{min-height:44px}#kx .kx-main{flex-direction:column;overflow-y:auto;overscroll-behavior:contain}#kx .kx-stage{flex:none;height:46vh}#kx .kx-side{max-width:none;min-width:0;border-left:0;border-top:1px solid var(--line,#3d4239);flex:none;min-height:100%}#kx .kx-step{flex:1 0 auto;overflow:visible}#kx .kx-nav{position:sticky;bottom:0;z-index:2;background:var(--pan,#232620)}#kx .kx-mapbtn{display:inline-flex;align-items:center;padding:4px 9px}#kx .kx-top h2{flex-shrink:0}#kx .kx-top .ph{flex:1 1 0}#kx .kx-pop{position:fixed;left:8px;right:8px;top:auto;bottom:64px;max-width:none;max-height:55vh;z-index:5}#kx .kx-top h2{font-size:18px}#kx .kx-hint{display:none}#kx .kx-top{flex-wrap:nowrap;gap:6px;padding:6px 8px}#kx .kx-top .ph{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#kx .kx-top button{padding:4px 8px;font-size:13px;white-space:nowrap;flex-shrink:0}#kx .kx-top h2{white-space:nowrap}#kx .kx-legend{font-size:10.5px}#kx-cnt{white-space:nowrap;font-size:12px}#kx .kx-nav{gap:6px;padding:8px}#kx .kx-nav select{max-width:40%;flex:1 1 0}}
`;
function build() {
  if ($x('kx')) return;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const HINT = [
    'Tap anything · drag rotates · two fingers, Shift-drag or ✋ move · scroll zooms',
    'Tap anything · drag moves · scroll or two fingers zoom · twist or Shift-drag turns',
  ];
  const d = document.createElement('div');
  d.id = 'kx';
  d.hidden = true;
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-label', 'Example game');
  d.innerHTML = `<div class="kx-top"><h2>Example game</h2><select id="kx-scn" aria-label="Choose the example mission">${SCNL.map(k => `<option value="${k}">${esc(SCN[k].n)}</option>`).join('')}</select><span class="ph" id="kx-ph"></span><span class="sp"></span><button id="kx-view">Map view</button><button id="kx-close">✕ Close</button></div>
 <div class="kx-main"><div class="kx-stage"><canvas id="kx-cv" aria-label="3D killzone of the example game"></canvas><div class="kx-pop" id="kx-pop" hidden></div>
 <details class="kx-legend"><summary aria-label="Explain the colours" title="Explain the colours">i</summary><div id="kx-legend"></div></details>
 <div class="kx-camb"><button id="kx-zout" aria-label="Zoom out" title="Zoom out">−</button><button id="kx-zin" aria-label="Zoom in" title="Zoom in">＋</button><button id="kx-pan" aria-pressed="false" title="One finger moves the view instead of rotating it">✋ Move</button><button id="kx-turn" title="Turn the view by a quarter">↻ 90°</button><button id="kx-ctr" title="Back to the camera of this step">⌖ Recenter</button></div>
 <div class="kx-hint">${HINT[0]}</div></div>
 <div class="kx-side"><div class="kx-sb" id="kx-sb"></div><div class="kx-step" id="kx-step" aria-live="polite"></div>
 <div class="kx-nav"><button id="kx-prev" aria-label="Back">←<span class="kx-bt"> Back</span></button><select id="kx-jump" aria-label="Jump to"></select><span class="cnt" id="kx-cnt"></span><button id="kx-map" class="kx-mapbtn" aria-label="Show map or text">▼ Text</button><button id="kx-next" class="pri">Next →</button></div></div></div>`;
  document.body.appendChild(d);
  cv = $x('kx-cv');
  cx = cv.getContext('2d');
  $x('kx-close').addEventListener('click', close);
  $x('kx-scn').addEventListener('change', e => open(0, e.target.value));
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
    $x('kx-pan').hidden = ortho;
    d.querySelector('.kx-hint').textContent = ortho ? HINT[1] : HINT[0];
    dirty = true;
  });
  $x('kx-sb').addEventListener('click', e => {
    const r = e.target.closest('[data-op]');
    const q2 = e.target.closest('[data-pk]');
    if (q2 && !r) {
      const [k, id] = q2.dataset.pk.split(':');
      sel = { k, id };
      showPop();
      dirty = true;
      return;
    }
    if (r) {
      const S = ST[cur],
        o = opById(S, r.dataset.op);
      sel = { k: 'op', id: r.dataset.op };
      if (o && !o.gone) focus({ x: o.x, y: o.y, z: opZ(o), d: 20 });
      showPop();
      dirty = true;
    }
  });
  $x('kx-step').addEventListener('click', e => {
    const r = e.target.closest('[data-pk]');
    if (r) {
      const [k, id] = r.dataset.pk.split(':');
      sel = { k, id };
      showPop();
      dirty = true;
    }
  });
  $x('kx-pop').addEventListener('click', e => {
    if (e.target.closest('.x')) {
      sel = null;
      showPop();
      dirty = true;
    }
  });
  document.addEventListener('keydown', e => {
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
  let drag = null,
    pinch = 0,
    pm = null,
    panM = false;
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
  $x('kx-pan').addEventListener('click', () => {
    panM = !panM;
    $x('kx-pan').classList.toggle('on', panM);
    $x('kx-pan').setAttribute('aria-pressed', panM ? 'true' : 'false');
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
    pm = null;
    pinch = 0;
    MV.end();
  });
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, mv: 0 };
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
  });
  cv.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const dd = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (ortho) {
        const r = cv.getBoundingClientRect();
        MV.fingers(...[a, b].map(q => [q[0] - r.left, q[1] - r.top]));
        if (drag) drag.mv = 99;
        return;
      }
      const mx = (a[0] + b[0]) / 2,
        my = (a[1] + b[1]) / 2,
        r = cv.getBoundingClientRect();
      if (pinch) zoom3(dd / pinch, mx - r.left, my - r.top);
      pinch = dd;
      if (pm) panBy(mx - pm[0], my - pm[1]);
      pm = [mx, my];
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
    if (panM || e.shiftKey || e.buttons & 6) {
      panBy(dx, dy);
      return;
    }
    tYaw -= dx * 0.008;
    tPitch = Math.max(0.2, Math.min(1.5, tPitch + dy * 0.006));
  });
  const up = e => {
    if (drag && drag.mv < 7 && pts.size === 1) {
      const r = cv.getBoundingClientRect();
      const p = pickAt(e.clientX - r.left, e.clientY - r.top);
      sel = p && !(sel && p.k === sel.k && p.id === sel.id) ? p : null;
      showPop();
      dirty = true;
    }
    pts.delete(e.pointerId);
    pm = null;
    if (ortho) MV.end();
    if (!pts.size) {
      drag = null;
      pinch = 0;
    } else if (drag) [drag.x, drag.y] = [...pts.values()][0];
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', e => {
    pts.delete(e.pointerId);
    drag = null;
    pm = null;
    pinch = 0;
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
function open(i, id) {
  build();
  if (id && SCN[id] && (!SC || id !== SC.id || !ST.length)) {
    if (SC) SC.last = cur;
    useScn(id);
    PIECES = null;
    WALL = null;
    ST = [];
    sel = null;
    if (i == null) i = SC.last || 0;
  }
  if (!PIECES) PIECES = terrain();
  if (!ST.length) ST = KX.compile();
  $x('kx-scn').value = SC.id;
  $x('kx-legend').innerHTML =
    SIDE.map(s => `<i style="background:${s.c}"></i>${esc(s.n)}`).join(' · ') +
    `<br><i style="background:#e0712c"></i>Engage · <i style="background:#2f86b8"></i>Conceal · ${SC.legend ? SC.legend + ' · ' : ''}<i style="background:${INJ}"></i>injured · <i style="background:#5c5c58"></i>incapacitated`;
  openF = true;
  $x('kx').hidden = false;
  document.body.style.overflow = 'hidden';
  $x('kx-jump').innerHTML = KX.chapters()
    .map(([j, n]) => `<option value="${j}">${esc(n)}</option>`)
    .join('');
  requestAnimationFrame(() => {
    resize();
    go(i != null ? i : KX.last || 0, true);
    if (!raf) raf = requestAnimationFrame(loop);
  });
}
function close() {
  openF = false;
  const d = $x('kx');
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
function opRow(o) {
  const f = Math.max(0, o.w / o.mw),
    inj = o.w * 2 < o.mw;
  return `<div class="kx-op${o.inc ? ' x' : ''}${o.exp && !o.inc ? ' e' : ''}" data-op="${o.id}" title="${esc(o.n)}"><span class="o" style="background:${o.inc ? '#555' : o.ord === 'E' ? '#b85016' : '#2877a5'}">${o.inc ? '✕' : o.ord}</span><span class="n">${esc(o.sh)}<span class="kx-ln"> · ${esc(o.n)}</span>${tokStr(o) ? ` <span class="tk">${tokStr(o)}</span>` : ''}</span><span class="bar"><i style="width:${f * 100}%;background:${inj ? INJ : SIDE[o.s].c}"></i></span><span class="wv">${o.w}/${o.mw}</span></div>`;
}
function renderSide() {
  const S = ST[cur];
  $x('kx-ph').textContent = S.ph || '';
  $x('kx-sb').innerHTML = [0, 1]
    .map(
      s =>
        `<div class="kx-pl" style="--c:${SIDE[s].c}"><div class="nm">${SIDE[s].n}<small>${S.ini === s ? 'initiative' : ''}</small></div><div class="vc">${SIDE[s].npo ? S.sb[s] || '&nbsp;' : `<b>${S.vp[s]}</b> VP · <b>${S.cp[s]}</b> CP`}</div>${((S.ply && S.ply[s]) || []).length ? `<div class="kx-ply"><span class="kx-plyl">Ploys this TP</span>${S.ply[s].map(p => `<button class="kx-pc ${p.t}${p.nw ? ' nw' : ''}" data-pk="xw:${p.k}" title="${p.t === 'S' ? 'Strategy Ploy' : 'Firefight Ploy'}"><i>${p.t === 'S' ? 'S' : 'F'}</i>${esc(p.n)}</button>`).join('')}</div>` : ''}${S.ops
          .filter(o => o.s === s && !(o.res && o.off))
          .map(opRow)
          .join('')}</div>`,
    )
    .join('');
  const st = S.step;
  const nwp = [0, 1]
    .flatMap(s =>
      ((S.ply && S.ply[s]) || [])
        .filter(p => p.nw)
        .map(
          p =>
            `<a href="#" onclick="return false" class="kx-plyb ${p.t}" data-pk="xw:${p.k}" style="--c:${SIDE[s].c}"><i>${p.t === 'S' ? 'Strategy Ploy' : 'Firefight Ploy'}</i> ${esc(p.n)} <small>${SIDE[s].n} · tap for rules</small></a>`,
        ),
    )
    .join('');
  $x('kx-step').innerHTML =
    `${st.who != null ? `<div class="who" style="color:${SIDET(st.who)}">${SIDE[st.who].n}</div>` : ''}<h3>${esc(st.h)}</h3>${nwp}${st.b}`;
  exWrap($x('kx-step'));
  window.KT_KW && KT_KW($x('kx-step'), exCtx());
  $x('kx-step').scrollTop = 0;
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
  p.innerHTML = `<button class="x" aria-label="Close">✕</button>` + h;
  p.hidden = false;
  p.scrollTop = 0;
  exWrap(p);
  window.KT_KW && KT_KW(p, exCtx(sel));
}
/* public */
window.KTEX = {
  open,
  close,
  _KX: KX,
  doorPx: () => dhit.filter((q, i) => i === dhit.findIndex(z => z[2] === q[2])),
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
    open(0, b.dataset.scn && SCN[b.dataset.scn] ? b.dataset.scn : SC ? SC.id : SCNL[0]);
  }
});

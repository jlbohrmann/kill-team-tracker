/* example/03-draw: Drawing of the example map, operatives, markers */
/* ---------- state helpers ---------- */
/* sizes in inches: radius of a 40 mm objective marker, of every other marker (20 mm) and of an operative's base (o.r, from "base" on its datacard) */
const BR = 0.79,
  MR = 0.39;
const RR = o => o.r;
function opZ(o) {
  return o.z || 0;
}
function opById(S, id) {
  return S.ops.find(o => o.id === id);
}
/* injured operatives: neither the red nor the blue of a side */
/* faces of the terrain, for the drawing without the graphics chip and to find the piece under a finger */
function terrainFaces(hiT) {
  PIECES.forEach(p =>
    p.boxes.forEach(b => {
      const xs = b.C.map(c => c[0]),
        ys = b.C.map(c => c[1]);
      CUROB = { a: [Math.min(...xs), Math.min(...ys), b.z0, Math.max(...xs), Math.max(...ys), b.zs ? b.zs[1] : b.z1] };
      boxFaces(b, { k: 'tr', id: p.id }, hiT === p.id);
    }),
  );
}
/* terrain in the memory of the graphics chip (shared/gl-view): new only for another map or selection */
let TGL = null,
  tglOf = [];
function terrainGl(hiT) {
  const now = [PIECES, hiT, GLV.age];
  if (now.every((v, i) => v === tglOf[i])) return;
  TGL = GLV.terrain(PIECES.flatMap(p => p.boxes.map(b => [b, f => shade(f.m, f.s || f.n, hiT === p.id)])), TGL);
  tglOf = now;
}
GLV.redraw(() => (dirty = true));
/* text that is written at once (numbers of the scale and the measured distance) */
function tagNow(p, s, c, bg) {
  const q = proj(p);
  cx.font = '600 12px Barlow,sans-serif';
  cx.textAlign = 'center';
  const w = cx.measureText(s).width + 8;
  if (q[0] > -w && q[0] < W + w) q[0] = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, q[0]));
  labs.push([q[0] - w / 2, q[1] - 9, w, 17]);
  cx.fillStyle = bg || 'rgba(18,20,17,.82)';
  cx.fillRect(q[0] - w / 2, q[1] - 9, w, 17);
  cx.fillStyle = c || '#ece6d6';
  cx.fillText(s, q[0], q[1] + 4);
}
/* the distance of the rule of the marker or equipment that is selected: the same ring as in the killzone tab */
let exRange = null;
const EQOUT = { ammo: [0.49, 0.25], mine: [0.59, 0.25], ladder: [0.07, 0.35] };
function exRangeDraw(S) {
  const e = sel && SW.mk && (sel.k === 'mk' ? S.mk : sel.k === 'eq' ? S.eq : []).find(x => x.id === sel.id && !x.gone),
    rg = e && (sel.k === 'mk' ? KT_UI.range('obj') : KT_UI.range(e.k || e.t));
  if (!rg) return;
  const b = EQOUT[e.t],
    a = e.r || 0,
    P = b
      ? [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [e.x + u * b[0] * Math.cos(a) - v * b[1] * Math.sin(a), e.y + u * b[0] * Math.sin(a) + v * b[1] * Math.cos(a)])
      : Array.from({ length: 24 }, (_, i) => [e.x + Math.cos((i * Math.PI) / 12) * (sel.k === 'mk' ? BR : MR), e.y + Math.sin((i * Math.PI) / 12) * (sel.k === 'mk' ? BR : MR)]),
    Q = rangeRing(cx, proj, W, P, rg[0], e.z || 0);
  exRange = Q && { r: rg[0], Q };
}
/* ---------- drawing ---------- */
function draw() {
  if (!openF || !cv) return;
  const S = ST[cur];
  if (!S) return;
  $x('kx-opn').hidden = !S.ops.some(o => !o.off && !o.gone);
  C0 = cam();
  OMc = ortho ? MV.calc() : null;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, W + 1, H + 1);
  labNew();
  LQ = [];
  /* from above the markers themselves stay free, too */
  if (ortho)
    S.mk.forEach(m => {
      const q = proj([m.x, m.y, 0]);
      labs.push([q[0] - 9, q[1] - 9, 18, 18]);
    });
  /* board, drop zones, centreline, grid */
  poly(
    [
      [0, 0, 0],
      [BW, 0, 0],
      [BW, BH, 0],
      [0, BH, 0],
    ].map(proj),
    '#4a4637',
    '#2b281f',
  );
  /* territories (weak) and drop zones (strong) in the colour of their side */
  LAY.zn.forEach(([x0, y0, x1, y1, s, k]) =>
    poly(
      [
        [x0, y0, k === 'd' ? 0.01 : 0.005],
        [x1, y0, k === 'd' ? 0.01 : 0.005],
        [x1, y1, k === 'd' ? 0.01 : 0.005],
        [x0, y1, k === 'd' ? 0.01 : 0.005],
      ].map(proj),
      k === 'd' ? SIDE[s].cd : `rgba(${SIDE[s].z},.32)`,
    ),
  );
  cx.strokeStyle = 'rgba(255,255,255,.06)';
  cx.lineWidth = 1;
  cx.beginPath();
  for (let x = 2; x < BW; x += 2) {
    vpLine(cx, [proj([x, 0, 0]), proj([x, BH, 0])], proj);
  }
  for (let y = 2; y < BH; y += 2) {
    vpLine(cx, [proj([0, y, 0]), proj([BW, y, 0])], proj);
  }
  cx.stroke();
  seg([LAY.cl[0], LAY.cl[1], 0.02], [LAY.cl[2], LAY.cl[3], 0.02], 'rgba(236,230,214,.35)', 1, [6, 6]);
  const ov = S.ov || [];
  /* ground overlays below models */
  ov.forEach(o => {
    if (o.k === 'rg' && !o.top) ring3(o.x, o.y, o.r, o.c || '#e9d77a', o.w || 1.6, o.dash || [5, 4], 0.03, o.fill);
    if (o.k === 'zone')
      poly(
        o.P.map(p => proj([p[0], p[1], 0.02])),
        o.fill || 'rgba(233,215,122,.15)',
        o.c || 'rgba(233,215,122,.7)',
        1.5,
      );
  });
  (SW.mk ? S.eq || [] : []).forEach(e => {
    if (e.t === 'flies' && !e.gone) ring3(e.x, e.y, MR + 1, '#d4f060', 2.4, [7, 4], 0.03, 'rgba(184,214,74,.22)');
    if (e.t === 'smoke' && !e.gone) ring3(e.x, e.y, MR + 1, '#d8d8d8', 2.4, [6, 3], (e.z || 0) + 0.03, 'rgba(220,220,220,.35)');
  });
  (SW.mk ? S.mk : []).forEach(m => {
    const st = S.mks[m.id] || {};
    ring3(m.x, m.y, 0.79 + 0.24, st.sec != null ? SIDE[st.sec].c : 'rgba(255,248,220,.8)', st.sec != null ? 4 : 2, null, 0.03);
  });
  if (sel && sel.k === 'op') {
    const o = opById(S, sel.id);
    if (o && !o.inc && !o.off) {
      ring3(o.x, o.y, RR(o) + 1, 'rgba(255,240,180,.85)', 1.5, [4, 3], opZ(o) + 0.03);
    }
  }
  faces = [];
  tags = [];
  exRange = null;
  const hiT = sel && sel.k === 'tr' ? sel.id : null;
  const gl = !ortho && GLV.on();
  if (gl) terrainGl(hiT);
  else terrainFaces(hiT);
  /* objective markers */
  const mks = SW.mk ? S.mk : [],
    eqs = SW.mk ? S.eq || [] : [];
  mks.forEach(m => {
    const bc = MKC[m.c];
    const col = `rgb(${bc[0]},${bc[1]},${bc[2]})`;
    CUROB = { a: [m.x - 0.79, m.y - 0.79, 0, m.x + 0.79, m.y + 0.79, 0.3] };
    prism(m.x, m.y, 0, 0.3, 0.79, 16, 'r' + col.slice(1), { k: 'mk', id: m.id }, sel && sel.k === 'mk' && sel.id === m.id);
    if ((S.mks[m.id] || {}).tx) ring3(m.x, m.y, 1, '#fff', 2, [], 0.32);
  });
  /* equipment */
  eqs.forEach(e => {
    if (e.gone) return;
    const pk = { k: 'eq', id: e.id },
      hi = sel && sel.k === 'eq' && sel.id === e.id;
    {
      const z = e.z || 0,
        ex = {
          pbar: [0.45, 0, 1.73],
          ammo: [0.5, 0, 0.45],
          mine: [0.6, z, z + 0.25],
          ladder: [0.4, 0, e.h || 2.8],
          banner: [1.0, z, z + 2.4],
          flies: [MR, 0, 0.4],
        }[e.t] || [0.6, z, z + 1];
      CUROB = { a: [e.x - ex[0], e.y - ex[0], ex[1], e.x + ex[0], e.y + ex[0], ex[2]] };
      if (e.t === 'ladder') {
        const c = Math.cos(e.r || 0),
          s = Math.sin(e.r || 0),
          hx = Math.abs(0.4 * s) + Math.abs(0.09 * c) + 0.01,
          hy = Math.abs(0.4 * c) + Math.abs(0.09 * s) + 0.01;
        CUROB.a = [e.x - hx, e.y - hy, 0, e.x + hx, e.y + hy, e.h || 2.8];
      }
    }
    if (e.t === 'pbar') {
      const a = e.r || 0,
        c = Math.cos(a),
        s = Math.sin(a),
        /* 20 mm wide, 44 mm high, feet 16 mm deep */
        part = (u0, v0, u1, v1, z0, z1) => boxFaces({ C: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => [e.x + u * c - v * s, e.y + u * s + v * c]), z0, z1, m: 'shield' }, pk, hi);
      part(-0.31, -0.39, 0.31, -0.29, 0, 0.14);
      part(-0.31, 0.29, 0.31, 0.39, 0, 0.14);
      part(-0.05, -0.39, 0.05, 0.39, 0.14, 1.73);
    } else if (e.t === 'ammo') {
      /* 25 x 13 mm */
      obox(e.x - 0.49, e.y - 0.25, e.x + 0.49, e.y + 0.25, 0, 0.25, 'wood', pk, hi);
      obox(e.x - 0.3, e.y - 0.15, e.x + 0.3, e.y + 0.15, 0.25, 0.4, 'r#c9a640', pk, hi);
    } else if (e.t === 'smoke') {
      const z = e.z || 0;
      prism(e.x, e.y, z, z + 0.25, MR, 10, 'r#bdbdbd', pk, hi);
      prism(e.x, e.y, z + 0.25, z + 1.6, 0.85, 12, 'rgb(210,210,210)', pk, hi);
    } else if (e.t === 'mine') {
      const z = e.z || 0,
        n0 = faces.length;
      /* 30 x 13 mm with three mines */
      obox(e.x - 0.59, e.y - 0.25, e.x + 0.59, e.y + 0.25, z, z + 0.08, 'mine', pk, hi);
      [-0.38, 0, 0.38].forEach(x => prism(e.x + x, e.y, z + 0.08, z + 0.2, 0.15, 8, 'r#c0392b', pk, hi));
      if (z && !ortho) for (let k = n0; k < faces.length; k++) faces[k].d -= 3;
    } else if (e.t === 'ladder') {
      const a = e.r || 0,
        c = Math.cos(a),
        s = Math.sin(a);
      [-0.35, 0.35].forEach(v => {
        const C = [
          [-0.07, v - 0.05],
          [0.07, v - 0.05],
          [0.07, v + 0.05],
          [-0.07, v + 0.05],
        ].map(([u, w]) => [e.x + u * c - w * s, e.y + u * s + w * c]);
        boxFaces({ C, z0: 0, z1: (e.h || 2.8) + 0.25, m: 'lad' }, pk, hi);
      });
      for (let z = 0.35; z < (e.h || 2.8); z += 0.45) {
        const C = [
          [-0.07, -0.35],
          [0.07, -0.35],
          [0.07, 0.35],
          [-0.07, 0.35],
        ].map(([u, w]) => [e.x + u * c - w * s, e.y + u * s + w * c]);
        boxFaces({ C, z0: z, z1: z + 0.1, m: 'ladd' }, pk, hi);
      }
    } else if (e.t === 'banner') {
      const z = e.z || 0;
      prism(e.x, e.y, z, z + 0.12, MR, 10, 'base', pk, hi);
      prism(e.x, e.y, z + 0.12, z + 2.4, 0.06, 6, 'gold', pk, hi);
      obox(e.x, e.y - 0.04, e.x + 1.0, e.y + 0.04, z + 1.6, z + 2.35, SIDE[0].m, pk, hi);
    } else if (e.t === 'mkr') {
      /* a team's own marker (e.g. Gory Totem): a flat disc with a post, colour e.c */
      const z = e.z || 0;
      prism(e.x, e.y, z, z + 0.15, MR, 12, 'r' + e.c, pk, hi);
      prism(e.x, e.y, z + 0.15, z + (e.h || 0.9), 0.08, 6, 'r' + e.c, pk, hi);
    } else if (e.t === 'flies') {
      prism(e.x, e.y, 0, 0.35, MR, 12, 'flies', pk, hi);
      for (let k = 0; k < 6; k++) {
        const an = (k / 6) * Math.PI * 2 + 0.3;
        prism(
          e.x + Math.cos(an) * 0.3,
          e.y + Math.sin(an) * 0.3,
          0.35 + 0.15 * (k % 3),
          0.45 + 0.15 * (k % 3),
          0.07,
          4,
          'r#20240f',
          pk,
          hi,
        );
      }
    }
  });
  /* operatives */
  S.ops.forEach(o => {
    if (o.off || o.gone) return;
    const z = opZ(o),
      pk = { k: 'op', id: o.id },
      hi = sel && sel.k === 'op' && sel.id === o.id,
      sd = o.s;
    const r = RR(o),
      hs = o.hs || 1;
    CUROB = { a: [o.x - r, o.y - r, z, o.x + r, o.y + r, z + (o.inc ? 0.6 : 2.08 * hs)] };
    if (o.inc) {
      prism(o.x, o.y, z, z + 0.14, r, 16, 'dead', pk, hi);
      prism(o.x, o.y, z + 0.14, z + 0.55, r * 0.56, 8, 'dead', pk, hi, Math.PI / 8);
      tags.push(o);
      return;
    }
    const m = SIDE[sd].m,
      md = m + 'd';
    prism(o.x, o.y, z, z + 0.14, r, 16, 'base', pk, hi);
    const big = r / 0.63; // body for a 32 mm base
    prism(o.x, o.y, z + 0.14, z + 0.95 * hs, 0.36 * big, 8, md, pk, hi, Math.PI / 8);
    prism(o.x, o.y, z + 0.95 * hs, z + 1.75 * hs, 0.44 * big, 8, m, pk, hi, Math.PI / 8);
    prism(o.x, o.y, z + 1.75 * hs, z + 2.08 * hs, 0.2 * big, 8, o.hd || (SIDE[sd].npo ? m : 'skin'), pk, hi);
    tags.push(o);
  });
  CUROB = null;
  if (gl) GLV.draw(cx, C0, FOC(), dist, W, H, dpr, TGL, faces);
  else {
    faces = dSort(faces, ortho ? [BW / 2, BH / 2, 1e6] : C0.e);
    const FO = FOC();
    vpDraw(cx, faces, f => {
      poly(f.P, f.col, f.ns ? f.col : 'rgba(20,18,14,.55)', 1, f.H);
      if (f.D) vpPaint(cx, f.D, proj, FO, f.col);
    });
  }
  /* scale, dimensions, measuring and the range of what is selected, as in the killzone tab */
  const R = { bw: BW, bh: BH, ortho, seg, tag: tagNow, ring: ring3 },
    hp = hiT && PIECES.find(p => p.id === hiT);
  if (SW.dims) rulScale(R);
  if (SW.dims && hp) rulPiece(R, hp.bb, hp.top);
  if (SW.meas) rulMeasure(R, ...mPt);
  exRangeDraw(S);
  /* doors and the Cloud of Flies */
  dtags = [];
  dhit = [];
  DOORS.forEach((d, i) => {
    const s = d.k === 'd' ? 'Door' : '?';
    const q = proj([d.x, d.y, ortho ? 0.5 : 2.3]);
    dhit.push([...proj([d.x, d.y, ortho ? 0 : 1]).slice(0, 2), i]);
    if (!SW.lbl && !(sel && sel.k === 'door' && sel.id == i)) return;
    labQ(4, () => {
      cx.font = '600 11px Barlow,sans-serif';
      cx.textAlign = 'center';
      const w = cx.measureText(s).width + 8,
        on = sel && sel.k === 'door' && sel.id == i,
        l = labPut(q[0] - w / 2, q[1] - 8, w, 15, on ? 4 : 1.5);
      if (!l) return;
      const [x, y] = l;
      labP(() => {
        cx.font = '600 11px Barlow,sans-serif';
        cx.textAlign = 'center';
        cx.fillStyle = on ? 'rgba(150,40,34,.95)' : 'rgba(70,58,46,.92)';
        cx.fillRect(x, y, w, 15);
        cx.strokeStyle = '#d9b77a';
        cx.lineWidth = 1;
        cx.strokeRect(x + 0.5, y + 0.5, w - 1, 14);
        cx.fillStyle = '#f3e6c8';
        cx.fillText(s, x + w / 2, y + 11);
      });
      dtags.push([x, y, w, 15, i]);
      dhit.push([x + w / 2, y + 8, i]);
    });
  });
  eqs.forEach(e => {
    if (!SW.lbl && !(sel && sel.k === 'eq' && sel.id === e.id)) return;
    if (e.t === 'flies' && !e.gone)
      labQ(3, () => label([e.x, e.y, 1.25], 'Cloud of Flies', '#1a1c19', 'rgba(196,226,90,.96)', '700 12px Barlow,sans-serif'));
    if (e.t === 'smoke' && !e.gone) labQ(3, () => label([e.x, e.y, (e.z || 0) + 1.9], 'Smoke', '#1a1c19', 'rgba(230,230,230,.96)', '700 12px Barlow,sans-serif'));
    if (e.t === 'ammo' && !e.gone) labQ(3, () => label([e.x, e.y, 0.9], e.used ? 'Ammo Cache · used' : 'Ammo Cache', '#1a1c19', 'rgba(201,166,64,.96)', '700 11px Barlow,sans-serif'));
    if (e.t === 'mkr' && !e.gone) labQ(3, () => label([e.x, e.y, (e.z || 0) + (e.h || 0.9) + 0.3], e.l, '#1a1c19', 'rgba(230,220,200,.96)', '700 11px Barlow,sans-serif'));
    if (e.t === 'ladder' && !e.gone && ortho)
      labQ(3, () => label([e.x, e.y, 0.2], 'Ladder', '#1a1c19', 'rgba(226,180,60,.96)', '700 11px Barlow,sans-serif'));
  });
  /* terrain letters */
  cx.font = '600 12px Barlow,sans-serif';
  PIECES.forEach(p => {
    const big = /^(stronghold|strongholdB|large|small)$/.test(p.t);
    if ((!SW.ter || (!big && !ortho)) && hiT !== p.id) return;
    labQ(5, () => label([p.x, p.y, p.top + 0.5], p.id, hiT === p.id ? '#ffd27a' : '#ece6d6', null, null, hiT !== p.id));
  });
  /* marker letters */
  mks.forEach(m => {
    if (!SW.lbl && !(sel && sel.k === 'mk' && sel.id === m.id)) return;
    const st = S.mks[m.id] || {};
    let s = m.lb;
    if (st.sec != null) s += ' · ' + 'secured' + ' ' + SIDE[st.sec].s;
    if (st.sw) s += ' · ' + 'swept';
    if (st.cl) s += ' · ' + 'cleared';
    if (st.sip) s += ' · ' + 'siphoned';
    /* totals of the sides that contest it; the label has the colour of the side that controls it */
    const c = SC.ctlOn ? control(m, S) : null,
      w = c ? holds(c) : st.sec != null ? st.sec : -1;
    if (c && c.some(x => x.t > 0)) s += ' · ' + (w < 0 ? 'nobody' : SIDE[w].s) + ' ' + c.map(x => x.t).sort((a, b) => b - a).filter((v, i) => i < 2).join(':');
    labQ(2, () => label([m.x, m.y, 0.9], s, '#1a1c19', w >= 0 ? SIDE[w].c : 'rgba(233,215,122,.95)'));
  });
  /* overlays on top: moves, shots */
  ov.forEach(o => {
    if (o.k === 'mv') {
      const c = o.c != null ? SIDE[o.c].c : '#e9d77a',
        z = o.z || 0.05;
      let d = 0;
      for (let i = 1; i < o.p.length; i++) {
        const a = o.p[i - 1],
          b = o.p[i];
        d += Math.hypot(b[0] - a[0], b[1] - a[1]);
        seg([a[0], a[1], a[2] != null ? a[2] : z], [b[0], b[1], b[2] != null ? b[2] : z], c, 3, o.dash || [8, 5]);
      }
      const a = o.p[o.p.length - 2],
        b = o.p[o.p.length - 1];
      arrowHead(a, b, c, b[2] != null ? b[2] : z);
      /* a dot where the direction changes; each straight part has its own label, the last one also the total */
      const bg = o.c != null ? SIDE[o.c].bg : 'rgba(120,100,30,.95)',
        last = o.p.length - 2;
      for (let i = 0; i <= last; i++) {
        const p = o.p[i],
          q = o.p[i + 1];
        if (i) {
          const u = proj([p[0], p[1], p[2] != null ? p[2] : z]);
          cx.beginPath();
          cx.arc(u[0], u[1], 5, 0, 7);
          cx.fillStyle = c;
          cx.fill();
          cx.strokeStyle = '#fff';
          cx.lineWidth = 1.5;
          cx.stroke();
        }
        if (i < last && !o.n) continue;
        const at = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.max(0.2, ((p[2] || 0) + (q[2] || 0)) / 2)],
          t = i < last ? o.n[i] : o.l || fmt(o.d != null ? o.d : d);
        labQ(1, () => label(at, t, '#fff', bg));
      }
    }
    if (o.k === 'sh') {
      const A = o.a,
        B = o.b,
        s = SIDE[o.c];
      seg(A, B, s.c, 2.6, [2, 5]);
      const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2 + 0.4];
      labQ(1, () => label(m, o.l || fmt(Math.hypot(B[0] - A[0], B[1] - A[1])), '#fff', s.bg));
    }
    if (o.k === 'rg' && o.top) ring3(o.x, o.y, o.r, o.c || '#e9d77a', o.w || 2, o.dash || [5, 4], o.top, o.fill);
    if (o.k === 'rg' && o.l) labQ(1, () => label([o.x + o.r * 0.71, o.y - o.r * 0.71, 0.1], o.l, '#1a1c19', 'rgba(233,215,122,.95)'));
    if (o.k === 'zone' && o.l) labQ(1, () => label([o.lx, o.ly, 0.1], o.l, '#1a1c19', 'rgba(233,215,122,.95)'));
    if (o.k === 'tx') labQ(1, () => label([o.x, o.y, o.z || 0.3], o.l, '#fff', 'rgba(30,30,30,.9)'));
  });
  /* operative tags */
  labQ(0, () => tags.forEach(o => {
    const z = opZ(o) + 2.55 * (o.hs || 1);
    const q = proj([o.x, o.y, z]);
    cx.font = '700 12px Barlow,sans-serif';
    cx.textAlign = 'center';
    const nm = SW.opn || (sel && sel.k === 'op' && sel.id === o.id);
    if (o.inc) {
      const s = nm ? '✕ ' + o.sh : '✕';
      cx.font = '700 12px Barlow,sans-serif';
      const w = cx.measureText(s).width + 14,
        [x0, y0] = labPut(q[0] - w / 2, q[1] + 18, w, 20, 5) || [q[0] - w / 2, q[1] + 18];
      o._tag = [x0, y0, w, 20];
      labP(() => {
        cx.font = '700 12px Barlow,sans-serif';
        cx.fillStyle = 'rgba(40,40,38,.9)';
        cx.fillRect(x0, y0, w, 20);
        cx.strokeStyle = '#8a8a84';
        cx.lineWidth = 1;
        cx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, 19);
        cx.fillStyle = '#c9c6bc';
        cx.textAlign = 'center';
        cx.fillText(s, x0 + w / 2, y0 + 14);
      });
      return;
    }
    /* as on the map of the tracker: colour of the side, order, name, wounds as a line; then the symbols of its tokens */
    const T = (o.tok || []).map(t => [t, KT_UI.tok(t)]).filter(x => x[1]),
      inj = o.w * 2 < o.mw,
      w = (nm ? cx.measureText(o.sh).width + 28 : 23) + T.length * 17,
      [x0, y0] = labPut(q[0] - w / 2, q[1] - 20, w, 23, 5) || [q[0] - w / 2, q[1] - 20];
    labLine(q, x0, y0, w, 23, `rgba(${KT_UI.dark(SIDE[o.s].npo ? 'npo' : o.s)},.95)`);
    o._tag = [x0, y0, w, 23];
    labP(() => {
      cx.font = '700 12px Barlow,sans-serif';
      cx.globalAlpha = o.exp ? 0.62 : 1;
      cx.fillStyle = `rgba(${KT_UI.dark(SIDE[o.s].npo ? 'npo' : o.s)},.95)`;
      cx.fillRect(x0, y0, w, 23);
      cx.fillStyle = 'rgba(0,0,0,.45)';
      cx.fillRect(x0, y0 + 20, w, 3);
      cx.fillStyle = inj ? '#ffd27a' : '#fff';
      cx.fillRect(x0, y0 + 20, w * Math.max(0, o.w / o.mw), 3);
      cx.fillStyle = cx.strokeStyle = '#fff';
      svgDraw(cx, svgPaths('order' + o.ord, () => KT_UI.ordSym(o.ord)), x0 + 4, y0 + 2.5, 15);
      cx.textAlign = 'left';
      if (nm) cx.fillText(o.sh, x0 + 23, y0 + 14.5);
      T.forEach(([t, { D, v }], i) => {
        const x = x0 + w - 3 - (T.length - i) * 17;
        cx.fillStyle = 'rgba(15,17,14,.85)';
        cx.fillRect(x, y0 + 2, 16, 16);
        cx.fillStyle = cx.strokeStyle = D.col;
        const P = svgPaths(D.k + v, KT_UI.TSYM[D.sym], v, D.lv ? D.lv.length - 1 : 1);
        if (P) svgDraw(cx, P, x + 1, y0 + 3, 14);
      });
      cx.globalAlpha = 1;
    });
  }));
  labAll();
}
function resize() {
  if (!cv) return;
  const r = cv.getBoundingClientRect();
  if (!r.width) return;
  dpr = Math.min(2, window.devicePixelRatio || 1) * (VPLOD.min ? 0.5 : 1);
  W = r.width;
  H = r.height;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  dirty = true;
}
const speed = vpSpeed();
let lastT = 0;
function loop(ts) {
  if (!openF) {
    raf = 0;
    return;
  }
  const dt = Math.min(100, ts - (lastT || ts) || 16.7);
  lastT = ts;
  const k = ease(0.14, dt);
  const dy = tYaw - yaw,
    dp = tPitch - pitch,
    dd = tDist - dist;
  let mv = Math.abs(dy) + Math.abs(dp) + Math.abs(dd) * 0.1 > 6e-4;
  if (mv) {
    yaw += dy * k;
    pitch += dp * k;
    dist += dd * k;
  }
  for (let i = 0; i < 3; i++) {
    const d = tTg[i] - tg[i];
    if (Math.abs(d) > 4e-3) {
      tg[i] += d * k;
      mv = true;
    }
  }
  if (ortho && MV.step(ease(0.25, dt))) mv = true;
  if (mv) dirty = true;
  if (speed(ts, dirty && !ortho && !GLV.on())) resize();
  if (dirty) {
    dirty = false;
    draw();
  }
  raf = requestAnimationFrame(loop);
}
function inPoly(x, y, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
  }
  return c;
}
let dtags = [],
  dhit = [];
function pickAt(x, y) {
  for (const t of dtags) if (x >= t[0] && x <= t[0] + t[2] && y >= t[1] && y <= t[1] + t[3]) return { k: 'door', id: String(t[4]) };
  for (const o of tags) {
    const t = o._tag;
    if (t && x >= t[0] && x <= t[0] + t[2] && y >= t[1] && y <= t[1] + t[3]) return { k: 'op', id: o.id };
  }
  let r = null;
  if (!ortho) {
    const own = faces;
    if (GLV.on()) {
      faces = own.slice();
      terrainFaces();
    }
    const f = vpTop(faces.map(f => ({ pick: f.pick, P: vpCut(f.P, proj) })), x, y, f => f.pick);
    faces = own;
    if (f) r = f.pick;
  } else for (let i = faces.length - 1; i >= 0 && !r; i--) if (faces[i].pick && inPoly(x, y, faces[i].P)) r = faces[i].pick;
  /* close to a door: the door rather than the building or the floor, but never instead of an operative or marker */
  const near = !r || r.k === 'tr' ? tapNear(dhit, x, y) : null;
  return near == null ? r : { k: 'door', id: String(near) };
}

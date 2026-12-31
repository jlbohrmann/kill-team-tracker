/* The browser of all tests. Normally Chromium; BROWSER=webkit plays the same test in the engine of Safari and of every browser on an iPhone:
     BROWSER=webkit node tools/test-app.cjs
   Install it once with "npx playwright install --with-deps webkit". On GitHub: Actions, "iPhone engine (WebKit)", Run workflow. */
const P = require('playwright'),
  N = process.env.BROWSER || 'chromium';
if (!/^(chromium|webkit)$/.test(N)) throw new Error('BROWSER is chromium or webkit, not ' + N);
/* sends touches: await T('touchStart' | 'touchMove' | 'touchEnd', [[x, y], ..]) = all fingers that are on the screen now.
   Chromium makes them itself; WebKit has no way to do so, there the page gets the events that Safari sends for them (without what the browser does with a touch, such as scrolling) */
async function toucher(p) {
  if (N === 'chromium') {
    const c = await p.context().newCDPSession(p);
    return (type, q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q.map((a, i) => ({ x: a[0], y: a[1], id: i + 1 })) });
  }
  return (type, q) => p.evaluate(([type, q]) => {
    const F = (window.__fingers = window.__fingers || new Map()),
      now = new Map(q.map((a, i) => [i + 1, a]));
    const ptr = (t, id, a, el) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: id + 100, pointerType: 'touch', isPrimary: id === 1, clientX: a[0], clientY: a[1], button: 0, buttons: t === 'pointerup' ? 0 : 1 }));
    const tch = (t, ids, el) => {
      const mk = i => ({ identifier: i, target: F.get(i).el, clientX: F.get(i).a[0], clientY: F.get(i).a[1] }), e = new Event(t, { bubbles: true, cancelable: true }), on = t === 'touchend' ? [...now.keys()] : [...F.keys()];
      Object.defineProperties(e, { touches: { value: on.map(mk) }, targetTouches: { value: on.map(mk) }, changedTouches: { value: ids.map(mk) } });
      el.dispatchEvent(e);
    };
    for (const [i, a] of now) {
      const f = F.get(i);
      if (!f) { const el = document.elementFromPoint(a[0], a[1]) || document.body; F.set(i, { el, a, a0: a }); ptr('pointerdown', i, a, el); tch('touchstart', [i], el); }
      else if (f.a[0] !== a[0] || f.a[1] !== a[1]) { f.a = a; ptr('pointermove', i, a, f.el); tch('touchmove', [i], f.el); }
    }
    for (const [i, f] of [...F]) if (!now.has(i)) { ptr('pointerup', i, f.a, f.el); tch('touchend', [i], f.el); F.delete(i); if (!F.size && Math.hypot(f.a[0] - f.a0[0], f.a[1] - f.a0[1]) < 6) f.el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: f.a[0], clientY: f.a[1], detail: 1 })); }
  }, [type, q]);
}
/* a page needs about 400 MB in WebKit and the tests leave theirs open: only the last eight stay */
const browser = N === 'chromium' ? P[N] : {
  launch: async o => {
    const br = await P[N].launch(o), l = [];
    for (const k of ['newContext', 'newPage']) {
      const f = br[k].bind(br);
      br[k] = async x => { const c = await f(x); l.push(c); c.once('close', () => l.includes(c) && l.splice(l.indexOf(c), 1)); while (l.length > 8) await l.shift().close().catch(() => {}); return c; };
    }
    return br;
  },
};
module.exports = { toucher, browser, WK: N === 'webkit', devices: P.devices };

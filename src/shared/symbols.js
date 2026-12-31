/* shared/symbols: Draws the symbols of tokens and orders (24 x 24 SVG) on a canvas, for the map and the example game */
const SYP = {};
/* [filled, outlined] paths of a symbol; f = function that gives its SVG text (level, highest level) */
function svgPaths(k, f, l = 1, m = 1) {
  if (SYP[k] || !f) return SYP[k];
  const F = new Path2D(),
    O = new Path2D();
  (f(l, m).match(/<(path|rect|circle)[^>]*>/g) || []).forEach(t => {
    const a = n => (t.match(new RegExp(' ' + n + '="([^"]*)"')) || [])[1],
      p = new Path2D(a('d') || '');
    if (/^<circle/.test(t)) p.arc(+a('cx'), +a('cy'), +a('r'), 0, 7);
    if (/^<rect/.test(t)) p.rect(+a('x'), +a('y'), +a('width'), +a('height'));
    O.addPath(p);
    if (/currentColor/.test(t)) F.addPath(p);
  });
  return (SYP[k] = [F, O]);
}
/* in the fillStyle and strokeStyle that are set; b = size in pixels */
function svgDraw(cx, P, x, y, b) {
  cx.save();
  cx.translate(x, y);
  cx.scale(b / 24, b / 24);
  cx.lineWidth = 2.2;
  cx.lineCap = cx.lineJoin = 'round';
  cx.fill(P[0]);
  cx.stroke(P[1]);
  cx.restore();
}

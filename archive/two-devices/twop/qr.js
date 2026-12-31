/* twop/qr: Two-device prototype: draws a QR code (always version 4, error correction L, mask 0: up to 78 characters, enough for the link with the code) */
function k2Qr(text) {
  const N = 33,
    b = [...new TextEncoder().encode(text)];
  if (b.length > 78) return '';
  /* data: byte mode, length, text, end, filled up to 80 bytes */
  const bits = [];
  const put = (v, n) => {
    for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1);
  };
  put(4, 4);
  put(b.length, 8);
  b.forEach(x => put(x, 8));
  put(0, 4);
  const d = [];
  for (let i = 0; i < bits.length; i += 8) d.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let i = 0; d.length < 80; i++) d.push(i % 2 ? 0x11 : 0xec);
  /* 20 bytes of Reed-Solomon error correction */
  const mul = (x, y) => {
    let r = 0;
    for (let i = 7; i >= 0; i--) r = (r << 1) ^ ((r >> 7) * 0x11d) ^ (((y >> i) & 1) * x);
    return r;
  };
  const gen = Array(19).fill(0).concat(1);
  for (let i = 0, root = 1; i < 20; i++, root = mul(root, 2))
    for (let j = 0; j < 20; j++) gen[j] = mul(gen[j], root) ^ (j < 19 ? gen[j + 1] : 0);
  const ec = Array(20).fill(0);
  d.forEach(x => {
    const f = x ^ ec.shift();
    ec.push(0);
    gen.forEach((c, i) => (ec[i] ^= mul(c, f)));
  });
  /* fixed patterns: m = module, null = still free */
  const m = Array.from({ length: N }, () => Array(N).fill(null)),
    set = (x, y, v) => x >= 0 && y >= 0 && x < N && y < N && (m[y][x] = v ? 1 : 0);
  for (let i = 0; i < N; i++) set(6, i, i % 2 === 0), set(i, 6, i % 2 === 0);
  [[3, 3], [N - 4, 3], [3, N - 4]].forEach(([cx, cy]) => {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) set(cx + x, cy + y, ![2, 4].includes(Math.max(Math.abs(x), Math.abs(y))));
  });
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(26 + x, 26 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  const F = 0b111011111000100, /* level L, mask 0 */
    f = i => (F >> i) & 1;
  for (let i = 0; i < 6; i++) set(8, i, f(i));
  set(8, 7, f(6));
  set(8, 8, f(7));
  set(7, 8, f(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, f(i));
  for (let i = 0; i < 8; i++) set(N - 1 - i, 8, f(i));
  for (let i = 8; i < 15; i++) set(8, N - 15 + i, f(i));
  set(8, N - 8, 1);
  /* data in columns of two, up and down, from the right */
  const all = d.concat(ec);
  let k = 0;
  for (let r = N - 1; r >= 1; r -= 2) {
    if (r === 6) r = 5;
    for (let v = 0; v < N; v++)
      for (let j = 0; j < 2; j++) {
        const x = r - j,
          y = ((r + 1) & 2) === 0 ? N - 1 - v : v;
        if (m[y][x] !== null) continue;
        const bit = k < 800 ? (all[k >> 3] >> (7 - (k & 7))) & 1 : 0;
        m[y][x] = bit ^ ((x + y) % 2 === 0 ? 1 : 0);
        k++;
      }
  }
  const p = m.flatMap((r, y) => r.map((v, x) => (v ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('');
  return `<svg viewBox="0 0 ${N + 8} ${N + 8}" role="img" aria-label="QR code with the link to this game" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${N + 8}v${N + 8}H0z"/><path fill="#000" d="${p}"/></svg>`;
}

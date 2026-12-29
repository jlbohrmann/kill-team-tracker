/* data/teams: The table TD (operatives, weapons, ploys, equipment), filled by src/teams, and the weapon rule parser */
/* TD is filled by src/teams (addTeam). Weapons that several teams have: [name, R/M, atk, hit, dmg, crit dmg, rules] */
const PP = ['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'],
  PS = ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'],
  BP = ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'],
  FI = ['Fists', 'M', 4, 3, 3, 4, ''];
const TD = {};
const tdOf = s => {
  if (!S.cfg || !S.cfg.p[s]) return null;
  if (s == 1 && pve()) return null;
  return TD[S.cfg.p[s].team] || null;
};
const tplOf = (s, o) => {
  if (o && o.tpx) return o.tpx;
  if (o && o.card) return npoTpl(o.card, o.lo);
  const t = tdOf(s);
  return t && o && o.tpl ? t.ops.find(x => x.k === o.tpl) : null;
};
function parseWR(str) {
  const r = {},
    x = [];
  (str || '')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .forEach(t => {
      let m;
      if ((m = t.match(/^Accurate (\d)/))) r.acc = +m[1];
      else if ((m = t.match(/^Lethal (\d)\+/))) r.leth = +m[1];
      else if ((m = t.match(/^(\d+" )?Devastating (\d)/))) {
        r.dev = +m[2];
        if (m[1]) x.push(t);
      }
      else if ((m = t.match(/^Piercing Crits (\d)/))) r.prcc = +m[1];
      else if ((m = t.match(/^Piercing (\d)/))) r.prc = +m[1];
      else if ((m = t.match(/^Limited (\d)/))) r.lim = +m[1];
      else if ((m = t.match(/^Torrent ([0-3])"/))) r.tor = m[1] + '"';
      else if ((m = t.match(/^Blast ([123])"/))) r.blast = m[1] + '"';
      else if (/^Heavy/.test(t)) r.heavy = 1;
      else {
        const map = {
          Balanced: 'bal',
          Ceaseless: 'cea',
          Relentless: 'rel',
          Punishing: 'pun',
          Rending: 'ren',
          Severe: 'sev',
          Saturate: 'sat',
          Seek: 'seek',
          'Seek Light': 'seekl',
          Brutal: 'bru',
          Shock: 'sho',
          Stun: 'stun',
          Hot: 'hot',
          Silent: 'sil',
        };
        if (map[t]) r[map[t]] = 1;
        else x.push(t);
      }
    });
  return { r, x };
}
function wpObj(w) {
  const p = parseWR(w[6]);
  return { n: w[0], atk: w[2], hit: w[3], nd: w[4], cd: w[5], r: p.r, x: p.x, hx: heavyOf(w[6]), thr: (w[7] || {}).thr };
}

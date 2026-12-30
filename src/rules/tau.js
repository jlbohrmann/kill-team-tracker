/* rules/tau: What the T'au kill teams (Pathfinders, XV26 Stealth Battlesuits) have in common: drones, Saviour Protocols, photon grenades */
/* drone: 1 on a datacard */
const isDrone = (s, o) => !!(o && isTeamOp(o) && (tplOf(s, o) || {}).drone);
/* text of the Drone ability: L = the actions that are allowed */
const droneAb = L => [
  'Drone',
  `It can only perform these actions: ${L}. It can only use the weapons of its datacard. When control of an objective marker is determined, its APL stat counts as 1 lower (no change to the stat, so changes add up). For what it can see, the round disc on top of it is its head.`,
];
/* reason against an action of a drone; re = the actions of its list, beside those that every drone has */
const droneWhy = (k, re) => (/^(rep|dash|fb|chg|fgt|door)$/.test(k) || (re && re.test(k)) ? '' : 'Drone: it cannot perform this action');
/* Saviour Protocols: a drone takes the shot */
const TAUSWAP = { t: 'A DRONE visible to and within 3" of', l: s => ownOps(s).filter(o => isDrone(s, o) && (!(g().act && g().act.atk && g().act.atk.pfS) || o.tpl === 'pfsd')) };
const TAUSAVE = {
  k: 'A DRONE within 3" becomes the target of the shot.',
  w: 'When one of your operatives (no DRONE) is selected as the valid target of a Shoot action, not with Blast or Torrent.',
  e: ['Select one of your DRONE operatives visible to and within 3" of the target. It becomes the target instead, even if it could not be selected as normal.', 'It is only in cover or obscured if the original target was.', 'No effect if the weapon has Blast or Torrent.'],
  m: 's',
  r: 'd',
};
const TAUMOM = {
  at: 'target',
  by: 'd',
  m: 's',
  if: () => (isDrone(D().ds, dOp(1)) ? 'Not for a DRONE' : rl(D().aw, 'blast') || rl(D().aw, 'tor') ? 'Not against Blast or Torrent' : atkSwap('Saviour Protocols').length ? '' : 'No DRONE left'),
};
/* Photon grenades: o.pho = 1: Move −2" until the end of its next activation (a.pho = that is this one) */
const PHOTOK = { k: 'pho', f: 'pho', n: 'Photon Grenade', t: 'Its Move stat is 2" lower until the end of its next activation.', sym: 'star', col: '#fff3a0', on: 'foe', c: 'E', bad: 1 };
const phoAsk = (a, x, n) => (d3Add(a, { k: 'pho', d: 6, id: x.id, n0: n, lab: `${n}: D6 for ${x.name}, 3+ lowers its Move stat` }), x.name);
Object.entries({
  start: (a, o) => {
    if (o.pho && !a.ca && !a.int) a.pho = 1;
  },
  acted: o => {
    if (g().act && g().act.pho && g().act.id == o.id) delete o.pho;
  },
  mvDn: (s, o) => (o.pho ? [['Photon Grenade', 2]] : []),
  d3: (a, o, q, r) => {
    if (q.k !== 'pho') return false;
    const x = g().ops.flat().find(y => y.id == q.id);
    if (r > 2) x.pho = 1;
    a.uaM = `${q.n0}: D6 = ${r}, ${r > 2 ? `${x.name} has −2" Move until the end of its next activation` : 'no effect'}`;
    log(a.uaM);
    return true;
  },
}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));

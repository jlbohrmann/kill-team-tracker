/* core/register: addTeam and addPack: everything about a kill team or a mission pack comes from one file (src/teams, src/packs) and goes into the tables of the engine */
/* What a team can bring (T), all of it optional (fields: EXTENDING.md and the comment at each table):
     data, tokens, markers            datacards, ploys, equipment; tokens beside the health bars; markers on the map
     PLOYX, MOM, FEX, UACTT           ploys: explanation and dice, moment; long texts of the faction equipment; unique actions of every operative of the team
     the tables in byName             rules by their name or by the key of an operative
     rules, gambits, OPSQ, btns, hints, UAX lists that need no code of their own (rules/team-rules)
     hooks                            functions that the engine calls at certain moments (TMH, rules/team-hooks) */
const teamTables = () => ({
  byTeam: { data: TD, tokens: TOKT, markers: TMKT, PLOYX, MOM, FEX, UACTT, rules: RULES, OPSQ, gambits: GAMB, btns: ABTN, hints: HINT },
  byName: { PICK, SPCOND, SPTXT, UACT, UTX, HARM, LASTACT, APE, XR, RRPLOY, FREEFX, UAX, IHN, IHP, GRENS, SWAP, MEDK },
});
/* a mission pack. sh = short name for its maps, hidden = not in the list; its maps belong to the killzone (OFFL, src/killzones) */
function addPack(k, P) {
  const { OPX: x, OPSC: c, OPST: t, src, ...p } = P;
  if (src) SOURCES[k] = src;
  PACKS[k] = Object.assign({ kill: KT_A, prim: true, cards: true, crit: [], tac: null }, p);
  if (!p.hidden) PACKLIST.unshift(k);
  if (x) OPX[k] = x;
  Object.assign(OPSC, c);
  Object.assign(OPST, t);
}
const TMH = {};
function addTeam(slug, T) {
  const { byTeam, byName } = teamTables();
  if (T.src) SOURCES[slug] = T.src;
  if (T.data) {
    T.data = Object.assign({ arch: [], about: '', size: 0, sel: '', fac: [], ops: [], ploys: [], eq: [] }, T.data);
    T.data.ops.forEach(o => {
      o.wp = o.wp || [];
      o.ab = o.ab || [];
    });
  }
  Object.keys(byTeam).forEach(k => T[k] && (byTeam[k][slug] = T[k]));
  Object.keys(byName).forEach(k =>
    Object.entries(T[k] || {}).forEach(([n, v]) => {
      if (n in byName[k]) console.warn(`${slug}: ${k} already has an entry "${n}"`);
      else byName[k][n] = v;
    }),
  );
  rRegister(slug, T);
  Object.entries(T.hooks || {}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));
}
/* asks the hooks of all teams: the first answer that is not empty, all lists together, all texts together */
const hook1 = (k, ...a) => {
  for (const f of TMH[k] || []) {
    const v = f(...a);
    if (v) return v;
  }
  return '';
};
const hookL = (k, ...a) => (TMH[k] || []).flatMap(f => f(...a) || []);
const hookS = (k, ...a) => (TMH[k] || []).map(f => f(...a) || '').join('');

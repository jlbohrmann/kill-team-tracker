/* shared/heights: how tall the operatives stand in the 3D views of the killzone tab and the example games. The rules name base sizes, but no heights.
   Reference: Space Marine Intercessors, 37-41 mm from the feet to the top of the head on 3D scans of the miniatures (scalemini.com, without the base).
   Everything else is an estimate beside them. [name, height in mm without the base], the first match counts */
const HTN = [
  [/Redemptor|Dreadnought/, 85],
  [/Screamer-Killer|Carnifex/, 80],
  [/Ambull/, 50],
  [/Archivist/, 45],
  [/Lychguard|Captain|Heavy Intercessor|^Nob$/, 41],
  [/Intercessor|Eliminator|Legionary|Stealth Battlesuit/, 39],
  [/Plague|Aberrant/, 37],
  [/Necron|Confessor|Acolyte/, 35],
  [/^Boy$|Sister|Thunderkyn|Goremonger|Blood Herald|Aspirant|Bloodtaker|Impaler|Inciter|Skullclaimer|Stalker/, 33],
  [/Genestealer/, 30],
  [/Hearthkyn/, 25],
  [/Termagant|Hormagaunt|Cherub/, 24],
  [/Gretchin/, 20],
  [/Borewyrm/, 15],
];
/* without a match: by the shorter side of the base, [up to mm, height] */
const HTB = [[25, 30], [28, 31], [32, 39], [40, 41], [50, 50], [60, 62], [80, 80], [1e3, 88]];
/* in inches with the base (3.5 mm) */
const opTall = (n, mm) => ((HTN.find(([r]) => r.test(n)) || HTB.find(([b]) => mm <= b))[1] + 3.5) / 25.4;

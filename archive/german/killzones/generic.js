/* Killzone generic: name, rules and actions, then every official map (one line per map).
   Map data: p = pieces [letter, (type,) x, y], g = grid rectangles, mk = markers [x, y, colour], dz = drop zones. y counts from the bottom edge. */
KZ.generic = {
  n: 'Ohne Killzone-Set',
  url: 'the-rules/killzones',
  d: 'Beliebiges Gelände auf 30" × 22" mit den allgemeinen Terrain-Regeln.',
  act: [],
  rules: [['Terrain', 'Vor dem Spiel festlegen, welche Teile Heavy, Light oder Vantage sind.']],
};
PRELIM['ao24-generic'] = 1;
LAYMAP.ao24.generic = 6;
LAYMAP.ao25.generic = 6;
OFFL2['ao25-generic-1'] = {"q":4,"p":[],"g":[],"mk":[[24.73,13.77,"or"],[14.98,11.02,"k"],[5.23,8.27,"g"]],"dz":["y",3,1]};
OFFL2['ao25-generic-2'] = {"q":4,"p":[],"g":[],"mk":[[23.73,14.77,"or"],[7.23,11.02,"k"],[17.73,7.27,"g"]],"dz":["y",3,1]};
OFFL2['ao25-generic-3'] = {"q":4,"p":[],"g":[],"mk":[[8.23,14.77,"or"],[21.73,11.02,"k"],[8.23,7.27,"g"]],"dz":["y",3,1]};
OFFL2['ao25-generic-4'] = {"q":4,"p":[],"g":[],"mk":[[17.73,18.27,"or"],[14.98,11.02,"k"],[12.23,3.77,"g"]],"dz":["x",6,1]};
OFFL2['ao25-generic-5'] = {"q":4,"p":[],"g":[],"mk":[[18.73,11.02,"or"],[14.98,4.27,"k"],[11.23,17.77,"g"]],"dz":["x",6,1]};
OFFL2['ao25-generic-6'] = {"q":4,"p":[],"g":[],"mk":[[18.73,5.27,"or"],[14.98,16.77,"k"],[11.23,5.27,"g"]],"dz":["x",6,1]};

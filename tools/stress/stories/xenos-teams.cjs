/* Stories about the Aeldari and Ork teams added in v71 (parts/teams.cjs) */
const AoD = 'angel-of-death',
  BK = 'blades-of-khaine',
  CV = 'corsair-voidscarred',
  ED = 'exodite-dragon-masters',
  HA = 'hand-of-the-archon',
  MD = 'mandrakes',
  VD = 'void-dancer-troupe',
  KO = 'kommandos',
  NZ = 'nobz-mob',
  WK = 'wrecka-krew';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, roll, shoot, cast, go, kill, pend, who, done, stop } = require('../tale.cjs')(H);
  return [
    ['xenos.sprint', 'Dragon Masters: set up when activated, Sprint gives SPEED, no Reposition', async s => {
      await s.meet([ED, 'edcl'], [AoD, 'iw'], { start: { reserve: 1 } });
      s.ok((await s.op(s.a)).away, 'not in reserve before its first activation');
      await s.run('activate', s.a);
      await btn(s, 'edin', '');
      s.is([(await s.op(s.a)).away, (await st(s)).act.ap], ['', 1], 'set up: away, AP used');
      await s.run('near', 0);
      s.ok((await acts(s)).rep[2], 'Reposition is possible');
      await cast(s, 'Sprint');
      const l = (await s.run('controls', 'enemy', '#step')).map(x => x.text);
      s.is(l.length, 6, 'answers: distance, end within enemy control range');
      await s.run('press', '#step [data-a="f:pend"][data-v="2n"]');
      s.ok(/7\+/.test(await text(s)), 'SPEED is not 7+');
      s.ok((await acts(s)).sht[2] === '', 'Shoot after a Sprint');
    }],
    ['xenos.pain', 'Hand of the Archon: Pain token after injuring an enemy, spent for Dark Animus', async s => {
      await s.meet([HA, 'haag'], [AoD, 'iw'], {});
      await s.run('put', s.b, { w: 8 });
      await go(s, s.a);
      await aim(s, null);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is((await s.op(s.a)).tok.hapt, 2, 'Pain tokens for an incapacitated enemy with a Wounds stat of 12 or more');
      await btn(s, 'abt', '');
      s.is([(await s.op(s.a)).aplNow, (await s.op(s.a)).tok.hapt], [3, 1], 'APL with Dark Animus, tokens left');
    }],
    ['xenos.soulstrike', 'Mandrakes, Soulstrike: saves by the APL stat', async s => {
      await s.meet([MD, 'mdwa'], [AoD, 'iw'], {});
      await go(s, s.a);
      await aim(s, null);
      await roll(s, [5, 5, 5, 5]);
      await s.run('dice', [1, 3, 5]);
      await s.run('next');
      const t = await text(s);
      s.ok(/saved with 1 to 3/.test(t) && /1 critical save · 1 normal/.test(t), 'saves with 1, 3 and 5 against APL 3');
      await s.run('dice', []);
    }],
    ['xenos.portal', 'Mandrakes, Creeping Horror and Haunting Focus', async s => {
      await s.meet([MD, 'mdwa'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Creeping Horror'), '', 'ploy');
      await s.run('go', 'fire', 2, { skip: 1 });
      await go(s, s.b);
      await s.run('end');
      const t = async () => s.run('count', '#step [data-a="f:mdcr"]');
      s.is(await t(), 9, 'operatives that can Dash');
      await btn(s, 'mdcr', '');
      s.is([await t(), (await st(s)).turn], [0, 0], 'asked again before the next enemy activation');
    }],
    ['xenos.saedath', 'Void-dancer Troupe, Saedath: allegory and pivotal role in the first Turning Point', async s => {
      await s.run('start', { teams: [VD, AoD], rosters: [], tactics: [] }, 'gambit', {});
      const l = await s.run('controls', '^(Epic|Melodrama)', '#step');
      s.is(l.length, 2, 'allegories');
      s.ok((await s.run('count', '#step [data-a=gb-pass][disabled]')) > 0, 'can pass without an allegory');
    }],
    ['xenos.aspect', 'Blades of Khaine, Aspect Techniques: one per activation, each once per Turning Point', async s => {
      await s.meet([BK, 'bkhw'], [AoD, 'iw'], {});
      await go(s, s.a);
      s.ok(/possible in this Turning Point: The Woe; Rain of Tears; Acrobatic/.test(await text(s)), 'the techniques are not listed');
      await btn(s, 'abt', '');
      s.is(await has(s, 'abt', ''), false, 'a second technique in the same activation');
      await s.run('end');
    }],
    ['xenos.raiders', 'Corsair Voidscarred: a free Dash, One Step Ahead', async s => {
      await s.meet([CV, 'cvwa'], [AoD, 'iw'], {});
      await go(s, s.a);
      await s.run('act', 'dash', 0, 0);
      s.is([(await st(s)).act.ap, !!(await acts(s)).rep[2]], [0, false], 'AP used by the Dash, Reposition blocked');
    }],
    ['xenos.krump', 'Kommandos, Krump ’Em!: a free Fight at the end of the Firefight phase', async s => {
      await s.meet([KO, 'kobo'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      s.ok(await s.run('ploy', 0, 'Krump ’Em!'), 'offered before the end of the Firefight phase');
      for (let i = 0; i < 60; i++) {
        const x = await st(s),
          o = x.ops[x.turn].find(z => z.ready && !z.dead);
        if (o) await s.run('activate', o.id), await s.run('end');
        else if (await s.run('count', '#step [data-a=passca]')) await s.run('press', '#step [data-a=passca]');
        else break;
      }
      s.is(await s.run('ploy', 0, 'Krump ’Em!'), '', 'ploy');
      await pend(s, s.a);
      s.ok(/Krump ’Em!: one free Fight action/.test(await text(s)), 'no free Fight action');
      await stop(s);
      s.ok(/The Firefight phase is over/.test(await text(s)), 'the question comes a second time');
    }],
    ['xenos.scrap', 'Nobz Mob, Up for a Scrap and Might Makes Right', async s => {
      await s.meet([NZ, 'nzki'], [AoD, 'iw'], { put: [{ order: 'Engage' }] });
      await s.run('cp', [6, 6]);
      await go(s, s.b);
      await aim(s, null, 'sht', s.a);
      await shoot(s, [6, 6, 1, 1], [1, 1, 1]);
      s.is(await s.run('ploy', 0, 'Up for a Scrap'), '', 'ploy');
      s.ok(/D3\+1 damage/.test(await text(s)), 'no question about the damage');
      const w = (await s.op(s.b)).w;
      await s.run('d3', 2).catch(() => 0);
      s.is((await s.op(s.b)).w, w - 3, 'wounds after D3+1');
    }],
    ['xenos.never', 'Nobz Mob, Orks Is Never Beaten: a dice retained by Accurate is matched by a normal save', async s => {
      await s.meet([NZ, 'nzki'], [AoD, 'iw'], { ploys: [['Orks Is Never Beaten'], []] });
      await go(s, s.b);
      await aim(s, null, 'sht', s.a);
      await roll(s, [6, 5, 4, 1]);
      await s.run('dice', [1, 1, 1]);
      await s.run('next');
      s.ok(/critical save/.test(await text(s)), 'the defence dice are not shown');
    }],
    ['xenos.wrecka', 'Wrecka Krew, Wrecka points: a 6 gives one, up to two can be spent', async s => {
      await s.meet([WK, 'wkro'], [AoD, 'iw'], {});
      await go(s, s.a);
      await aim(s, null);
      await roll(s, [6, 6, 1, 1, 1, 1]);
      s.is(await s.run('count', '#step [data-a="f:wksp"]'), 2, '1 or 2 points');
      await btn(s, 'wksp', '');
      const t = await text(s);
      s.ok(/2 critical · 1 normal · 3 fail/.test(t), 'one fail becomes a normal success');
      s.is(await has(s, 'wksp', ''), false, 'asked again');
    }],
    ['xenos.squig', 'Bomb Squig explodes when it is incapacitated', async s => {
      await s.meet([WK, 'wksq'], [AoD, 'iw'], {});
      await kill(s, s.a);
      s.is(await s.run('count', '#step [data-a="f:pend"]'), 4, 'answers');
      await s.run('press', '#step [data-a="f:pend"]:nth-of-type(3)');
      s.ok(/a free Shoot action with its bombs/.test(await text(s)), 'no free Shoot action');
      await s.run('press', '#step [data-a=at-ord]').catch(() => 0);
      await s.run('press', '#step [data-a=order][data-v=E]').catch(() => 0);
      await s.run('near', 1);
      s.is((await acts(s)).sht[2], '', 'Shoot with an Engage order');
    }],
  ];
};

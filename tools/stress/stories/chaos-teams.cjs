/* Stories about Blooded, Chaos Cult, Fellgor Ravagers and Gellerpox Infected (parts/teams.cjs) */
const AoD = 'angel-of-death',
  BD = 'blooded',
  CC = 'chaos-cult',
  FG = 'fellgor-ravager',
  GX = 'gellerpox-infected';
module.exports = H => {
  const { gam, btn } = H,
    { st, text, acts, own, aim, shoot, go, kill, pend, who, done } = require('../tale.cjs')(H);
  return [
    ['chaos.frenzy', 'Fellgor Ravagers, Frenzy: no wounds left = a Frenzy token, Engage order, still activated, out at the end of its activation; a second time it is out', async s => {
      await s.meet([FG, 'fgwa'], [AoD, 'iw'], { put: [{ w: 3, order: 'Conceal' }] });
      await kill(s, s.a);
      let o = await s.op(s.a);
      s.is([!!o.dead, o.tok.fgfr, o.order], [false, 1, 'Engage'], 'incapacitated?, token, order');
      await go(s, s.a);
      s.ok((await acts(s)).pick[2], 'Pick Up Marker possible with a Frenzy token');
      s.is((await acts(s)).chg[2], '', 'Charge with a Frenzy token');
      await s.run('end');
      o = await s.op(s.a);
      s.is(!!o.dead, true, 'incapacitated after its activation');
    }],
    ['chaos.blooded', 'Blooded tokens: one in the Ready step, one for the first incapacitated enemy operative of a Turning Point', async s => {
      await s.meet([BD, 'bdtr'], [AoD, 'iw'], {});
      const n = async () => ((await st(s)).log.find(x => /Blooded token/.test(x)) || '').replace(/^.*?: /, '');
      await s.run('put', s.b, { w: 1 });
      await go(s, s.a);
      await aim(s, 'Lasgun');
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is(await n(), 'Anna: Blooded token gained (2 to assign)', 'one of the Ready step and one for the incapacitated enemy');
      await s.run('end');
      const l = (await st(s)).ops[1].filter(o => !o.dead).map(o => o.id);
      await go(s, l[0]);
      await aim(s, null, 'sht', s.a);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is((await s.op(s.a)).dead, true, 'the Trooper is incapacitated');
      await pend(s, 'y');
      s.is(await n(), 'Anna: Blooded token gained (3 to assign)', 'one for the own operative within 6" of an enemy');
    }],
    ['chaos.mutation', 'Chaos Cult, Mutation: two Devotees become Mutants, the first one asks for the gift; a wounded Mutant can regain wounds instead', async s => {
      await s.meet([CC, 'ccde'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=ccmt]');
      const l = (await st(s)).ops[0].filter(o => o.tpl === 'ccde').map(o => o.id).slice(1);
      const kind = async i => (await s.op(i)).tpl || (await st(s)).ops[0].find(o => o.id === i).tpl,
        ways = () => s.run('controls', 'Becomes|Regain|dice', '#step');
      await pend(s, l[0]);
      s.is((await ways()).length, 1, 'answers of an unwounded Devotee');
      await pend(s, 'm');
      s.is(await kind(l[0]), 'ccmu', 'the first one');
      await s.run('put', l[1], { w: 1 });
      await pend(s, l[1]);
      s.is((await ways()).length, 5, 'answers of a wounded Devotee');
      await pend(s, '3');
      s.is([await kind(l[1]), (await s.op(l[1])).w], ['ccde', 5], 'regains 3+1 wounds instead');
      await pend(s, 'c');
      s.is(await s.run('count', '#step [data-a="f:pend"]'), 0, 'open questions after the gift');
    }],
    ['chaos.demise', 'Gellerpox Infected, Putrescent Demise: D3 around a Nightmare Hulk, 1 around the others', async s => {
      await s.meet([GX, 'gxbl'], [AoD, 'iw'], { put: [{ w: 1 }] });
      await s.run('cp', [6, 6]);
      await kill(s, s.a);
      s.is(await s.run('ploy', 0, 'Putrescent Demise'), '', 'ploy');
      s.ok(/suffers D3 damage/.test(await text(s)), 'not D3 for a Nightmare Hulk');
      await who(s, s.b);
      await s.run('d3', 2);
      s.is((await s.op(s.b)).w, 12, 'wounds after D3 = 2');
      await done(s);
      const x = await own(s, 'gxmu');
      await s.run('put', x, { w: 1 });
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      await kill(s, x);
      s.is(await s.run('ploy', 0, 'Putrescent Demise'), '', 'ploy for a Mutant');
      s.ok(/suffers 1 damage/.test(await text(s)), 'not 1 for a Mutant');
    }],
  ];
};

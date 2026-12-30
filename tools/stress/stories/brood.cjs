/* Stories about the Brood Brothers (parts/teams.cjs) */
const AoD = 'angel-of-death',
  BB = 'brood-brother';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, through, roll, shoot, cast, go, kill, pend, who, done, stop } = require('../tale.cjs')(H);
  const cf = async (s, id) => (await s.op(id)).tok.bbcf || 0,
    foe = async (s, i) => (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[i || 0].id;
  return [
    ['brood.crossfire', 'Crossfire: a token after the attack dice, removed for a re-roll of one dice each. Uprising: the token comes before the attack', async s => {
      const P = [['Uprising'], []];
      await s.meet([BB, 'bbtr'], [AoD, 'iw'], { with: ['bbtr'], ploys: P, start: { ploys: P } });
      await go(s, s.a);
      await aim(s, 'Lasgun');
      s.is(await cf(s, s.b), 0, 'tokens before the dice');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.is(await cf(s, s.b), 1, 'tokens after the attack');
      await s.run('end');
      const t = await own(s, 'bbtr', 1);
      await s.run('put', t, { order: 'Conceal' });
      await go(s, t, 'Engage');
      await aim(s, 'Lasgun');
      for (let i = 0; i < 3 && (await cf(s, s.b)) < 2; i++) await s.run('next');
      s.is(await cf(s, s.b), 2, 'tokens with Uprising as soon as the target is selected');
      await roll(s, [1, 1, 4, 4]);
      for (let i = 0; i < 2; i++) {
        await s.run('press', '#step [data-a=d-rrs][data-g=a][data-k^=bbc]');
        if (!(await s.run('count', '#step .die.sel[data-g=a]'))) await s.run('press', `#step [data-a=d-die][data-g=a][data-i="${i}"]`);
        await s.run('press', '#step [data-a=d-rrgo]');
      }
      s.is([await cf(s, s.b), (await s.run('rolled', 'a')).filter(x => x[1]).length], [0, 2], 'tokens left, re-rolled dice');
      await s.run('dice', [1, 1, 1]);
      await through(s);
      s.is(await cf(s, s.b), 0, 'no second token for the same attack');
    }],
    ['brood.gambits', 'Coordinate and Lookout: a Crossfire token each. Spiritual Leader: changes from being injured or of the APL are ignored until the Magus is incapacitated', async s => {
      await s.meet([BB, 'bbma'], [AoD, 'iw'], { equip: [['Lookout']], with: ['bbtr', 'bbtr'] });
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=bbcr][data-v="${s.b}"]`);
      await H.again(s, 0);
      await btn(s, 'gmb', `[data-k=bblk][data-v="${s.b}"]`);
      s.is(await cf(s, s.b), 2, 'tokens');
      await H.again(s, 0);
      await btn(s, 'gmb', '[data-k=bbsl][data-v=i]');
      const t = await own(s, 'bbtr'),
        mv = (await s.op(t)).move;
      await s.run('put', t, { w: 1 });
      s.is((await s.op(t)).move, mv, 'Move of an injured Trooper');
      await s.run('go', 'fire', 2, {});
      await go(s, s.b);
      await kill(s, s.a);
      await done(s).catch(() => 0);
      s.is((await s.op(t)).move, mv - 2, 'Move without the Magus');
    }],
    ['brood.guises', 'Covert Guises: only in the first Turning Point, D3 BROODGUARD operatives', async s => {
      await s.run('start', { teams: [BB, AoD], equip: [{ 'f:Covert Guises': 1 }, {}], tactics: [['Mobile', 'Sharpshooter'], ['Mobile', 'Sharpshooter']] }, 'gambit');
      await H.again(s, 0);
      await btn(s, 'gmb', '[data-k=bbcg]');
      await pend(s, 1);
      await pend(s, await own(s, 'bbco'));
      s.is(await has(s, 'pend'), false, 'a second operative with a D3 of 1');
      await gam(s, 0, 2);
      s.is(await has(s, 'gmb', '[data-k=bbcg]'), false, 'in the second Turning Point');
    }],
    ['brood.loyalty', 'Unquestioning Loyalty for the LEADER: another BROODGUARD operative takes the attack. Bodyguard: 0CP, only the Veteran', async s => {
      await s.meet([BB, 'bbma'], [AoD, 'iw'], { active: 1, with: ['bbve'] });
      await s.run('cp', [6, 6]);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('next');
      const v = await own(s, 'bbve');
      s.is(await s.run('ploy', 0, 'Unquestioning Loyalty', 'Bodyguard'), '', 'the ploy with Bodyguard');
      s.is([await s.run('aims'), (await st(s)).cp[0]], [[v], 6], 'who can take it, CP');
    }],
    ['brood.dice', 'Idolisation: a fail or a normal success is changed. Ruthless Coordination. Cult Talisman: a normal save counts as critical', async s => {
      await s.meet([BB, 'bbtr'], [AoD, 'iw'], { equip: [['Cult Talisman']], active: 0 });
      await s.run('cp', [6, 6]);
      await s.run('near', 0);
      await aim(s, 'Lasgun');
      s.is(await s.run('ploy', 0, 'Ruthless Coordination'), '', 'Ruthless Coordination');
      await roll(s, [4, 1, 1, 1]);
      s.is(await s.run('ploy', 0, 'Idolisation'), '', 'Idolisation');
      await btn(s, 'bbid', '[data-v=f]');
      s.ok(/2 normal/.test(await text(s)), 'fail is not changed: ' + (await text(s)).slice(300, 800));
      await s.run('dice', [1, 1, 1]);
      await through(s);
      await s.run('end');
      await go(s, s.b);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await roll(s, [6, 1, 1, 1]);
      await s.run('dice', [5, 1, 1]);
      for (let i = 0; i < 5 && !(await has(s, 'bbta')); i++) await s.run('next');
      await btn(s, 'bbta');
      s.ok(/Cult Talisman/.test(await text(s)), 'Cult Talisman is not applied');
      await through(s);
      s.is((await s.op(s.a)).w, 4, 'wounds: the critical success is blocked, the normal one of Accurate 1 is not');
    }],
    ['brood.insidious', 'Insidious: between two activations, not in the first Turning Point', async s => {
      await s.meet([BB, 'bbtr'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      s.ok(await s.run('ploy', 0, 'Insidious'), 'in the first Turning Point');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Insidious'), '', 'in the second Turning Point');
      await pend(s, s.a);
      s.is(await has(s, 'pend'), false, 'a second operative');
    }],
    ['brood.icon', 'Broodmind Devotion: one free action before a ready BROODGUARD operative is removed, once per Turning Point, not Fight', async s => {
      await s.meet([BB, 'bbic'], [AoD, 'iw'], { active: 1, with: ['bbtr', 'bbtr'] });
      const t = await own(s, 'bbtr'),
        u = await own(s, 'bbtr', 1);
      await kill(s, t);
      for (let i = 0; i < 2 && (await st(s)).act.id !== t; i++) {
        if (/Broodmind/.test(((await st(s)).pend[0] || ''))) await pend(s, 1).catch(() => btn(s, 'pend'));
        else await done(s);
      }
      s.is((await st(s)).act.id, t, 'who acts');
      await s.run('tapOrder', 'Engage');
      s.is([(await acts(s)).sht[2] === '' || /Conceal/.test((await acts(s)).sht[2]), !!(await acts(s)).fgt[2]], [true, true], 'Shoot possible, Fight impossible');
      await stop(s);
      await kill(s, u);
      s.ok(!/Broodmind/.test((await st(s)).pend.join()), 'a second time');
    }],
    ['brood.medic', 'Medic!: the operative stays with 1 wound, −1 APL for both. Medikit: 2D3 wounds, not for that operative', async s => {
      await s.meet([BB, 'bbtr'], [AoD, 'iw'], { active: 1, with: ['bbmd', 'bbtr'] });
      const m = await own(s, 'bbmd'),
        u = await own(s, 'bbtr', 1);
      await kill(s, s.a);
      await pend(s, m).catch(() => btn(s, 'pend'));
      s.is([(await s.op(s.a)).dead, (await s.op(s.a)).w, (await s.op(s.a)).aplNow, (await s.op(m)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
      if (await has(s, 'pend')) await done(s);
      await s.run('end');
      await s.run('put', u, { w: 1 });
      await go(s, m);
      await s.run('act', 'unique:Medikit', 0, 0);
      s.ok(!(await s.run('targets')).includes(s.a), 'offered for the one that was saved');
      await s.run('target', u);
      for (let i = 0; i < 2 && (await s.run('asks')).length; i++) await s.run('d3', 4);
      s.ok((await s.op(u)).w > 2, 'no wounds regained');
    }],
    ['brood.sapper', 'Explosives: the marker, then 2D6 damage near it, not a third time. Final Defiance: free Explosives action when incapacitated', async s => {
      await s.meet([BB, 'bbsa'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Explosives');
      s.is(await s.run('markers', 0), ['Explosives Marker'], 'marker');
      s.is([!!(await acts(s)).dash[2], !!(await acts(s)).chg[2]], [true, true], 'Dash and Charge after Explosives');
      await s.run('end');
      await go(s, s.b);
      const w = (await s.op(s.b)).w;
      await kill(s, s.a);
      for (let i = 0; i < 3 && (await st(s)).act.id !== s.a; i++) {
        if (/Final Defiance/.test((await st(s)).pend[0] || '')) await pend(s, 1).catch(() => btn(s, 'pend'));
        else await done(s);
      }
      s.is((await st(s)).act.id, s.a, 'who acts');
      await s.run('tapOrder', 'Engage');
      await cast(s, 'Explosives');
      await who(s, s.b);
      await s.run('d3', 7);
      s.is((await s.op(s.b)).w, w - 7, 'wounds after 2D6 = 7');
      await done(s);
      if ((await st(s)).act.id === s.a) await stop(s);
      s.is([(await st(s)).act.id, (await s.op(s.a)).dead, await s.run('markers', 0)], [s.b, true, []], 'afterwards');
    }],
    ['brood.vox', 'Signal: +1 APL. Jam: cannot be activated until D6 other activations of its player, once per Turning Point', async s => {
      await s.meet([BB, 'bbvo'], [AoD, 'iw'], { active: 0, with: ['bbtr', 'bbtr'] });
      await s.run('near', 0);
      const t = await own(s, 'bbtr');
      await cast(s, 'Signal', t);
      s.is((await s.op(t)).aplNow, 3, 'APL');
      await cast(s, 'Jam', s.b);
      await s.run('d3', 2);
      await s.run('end');
      for (let i = 0; i < 2; i++) {
        await s.run('turn', 1);
        s.ok(!(await s.run('offered')).includes(s.b), 'offered after ' + i);
        await go(s, await foe(s, i));
        await s.run('end');
      }
      await s.run('turn', 1);
      s.ok((await s.run('offered')).includes(s.b), 'not offered after two activations');
    }],
    ['brood.magus', 'Telepathic Overload: −1 APL. Mental Onslaught: 4 damage within 6", again with a D6 above the APL, no more than 8', async s => {
      await s.meet([BB, 'bbma'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      const a = (await s.op(s.b)).aplNow,
        w = (await s.op(s.b)).w;
      await cast(s, 'Telepathic Overload', s.b);
      s.is((await s.op(s.b)).aplNow, a - 1, 'APL');
      await cast(s, 'Mental Onslaught', s.b);
      await pend(s, 4);
      s.is((await s.op(s.b)).w, w - 4, 'wounds after the first damage');
      await pend(s, 'd6');
      s.is([(await s.op(s.b)).w, await has(s, 'pend')], [w - 8, false], 'wounds after a 6, a third damage');
    }],
    ['brood.patriarch', 'Alpha Predator: activated twice, 4AP in total. Into Shadow. Mind Control: one free action of the enemy operative, only Dash to move, once per battle', async s => {
      await s.meet([BB, 'bbpa'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Into Shadow');
      s.is((await s.op(s.a)).order, 'Conceal', 'order');
      await cast(s, 'Into Shadow').then(() => s.ok(0, 'Into Shadow twice'), () => 0);
      await s.run('end');
      s.is((await s.op(s.a)).ready, true, 'still ready');
      await go(s, s.a);
      s.ok(/3 of 3 left/.test(await text(s)), 'not 3AP for the second activation');
      await cast(s, 'Mind Control', s.b);
      await pend(s, 'y');
      let x = await st(s);
      s.is(x.act.id, s.b, 'who acts');
      const l = await acts(s);
      s.is([!!l.rep[2], !!l.chg[2], l.dash[2]], [true, true, ''], 'Reposition, Charge, Dash');
      await s.run('act', 'dash', 0, 0);
      if ((await st(s)).act.id === s.b) await stop(s);
      x = await st(s);
      s.is([x.act.id, x.act.ap], [s.a, 2], 'the Patriarch goes on, AP of this activation');
      s.ok((await acts(s))['unique:Mind Control'][2], 'Mind Control a second time');
      await s.run('end');
      s.is((await s.op(s.a)).ready, false, 'ready after the second activation');
    }],
    ['brood.primus', 'Fist of the Patriarch: two Shoot or two Fight actions, not both. Conspire: 1CP once per Turning Point. Mastermind: +1 or a re-roll for the initiative', async s => {
      await s.meet([BB, 'bbpr'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      const cp = (await st(s)).cp[0];
      await cast(s, 'Conspire');
      s.is((await st(s)).cp[0], cp + 1, 'CP');
      s.ok((await acts(s))['unique:Conspire'][2], 'Conspire twice');
      await s.run('act', 'sht', 0, 0);
      s.is((await acts(s)).sht[2], '', 'a second Shoot action');
      await s.run('act', 'sht', 0, 0);
      await s.run('end');
      let n = 0;
      for (const tp of [2, 3, 4]) {
        await s.run('go', 'init', tp, { skip: 1 });
        await s.run('press', '#step [data-a=ro-roll]');
        const r = (await s.run('roll')).d[0];
        if (await s.run('count', '#step [data-a="f:hs"][data-v=p]')) {
          await s.run('press', '#step [data-a="f:hs"][data-v=p]');
          s.is((await s.run('roll')).d[0], r + 1, 'result with +1');
          s.is(await s.run('count', '#step [data-a="f:hs"]'), 0, 'both in one Turning Point');
          n++;
        }
      }
      s.is(n, 1, 'how often +1');
    }],
    ['brood.familiar', 'Small: no valid target with a Conceal order in cover, Fall Back for 1 less. Elusive: mission actions near enemy operatives. Group Activation of the two Familiars', async s => {
      await s.meet([BB, 'bbfa'], [AoD, 'iw'], { with: ['bbfa'], put: [{ order: 'Conceal' }], active: 0 });
      await s.run('near', 1);
      const l = await acts(s);
      s.is([l.fb[1], l.pick[2]], [1, ''], 'AP of Fall Back, Pick Up Marker near an enemy operative');
      await s.run('finish');
      s.is(await s.run('offered'), [await own(s, 'bbfa', 1)], 'who is next');
      await s.run('put', s.a, { order: 'Conceal' });
      await go(s, s.b);
      await s.run('aim', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', c: { cover: 'light', conceal: 1, vantage: 2 } });
      s.ok(/not a valid target/.test(await s.run('text', '#p-dice', 1)), 'Small is not applied');
    }],
    ['brood.agitator', 'Devoted: the damage of one normal success is ignored, once per Turning Point. Assassin: the Knife Fighter charges with a Conceal order', async s => {
      await s.meet([BB, 'bbag'], [AoD, 'aiw'], { with: ['bbkn'] });
      await go(s, await own(s, 'bbkn'), 'Conceal');
      s.is((await acts(s)).chg[2], '', 'Charge with a Conceal order');
      await s.run('end');
      await go(s, s.b);
      await s.run('near', 1);
      await aim(s, 'Chainsword', 'fgt', s.a);
      await s.run('dice', [4, 4, 1, 1, 1, 1, 1, 1, 1]);
      await through(s);
      await s.run('press', '#step [data-a=d-fpick]');
      await s.run('press', '#step [data-a=d-strike]');
      s.ok(/use Devoted\?/.test(await text(s)), 'Devoted is not asked: ' + (await text(s)).slice(200, 900));
    }],
    ['brood.troopers', 'Group Activation: a second ready Trooper before the opponent, not a third', async s => {
      await s.meet([BB, 'bbtr'], [AoD, 'iw'], { with: ['bbtr'] });
      await go(s, s.a);
      await s.run('finish');
      const v = await own(s, 'bbtr', 1);
      s.is([(await st(s)).turn, (await s.run('offered')).includes(v), (await s.run('offered')).includes(await own(s, 'bbco'))], [0, true, false], 'who is next');
      await s.run('press', `#step [data-a=act][data-id="${v}"]`);
      await s.run('tapOrder', 'Engage');
      await s.run('finish');
      s.is((await st(s)).turn, 1, 'after the second one');
    }],
  ];
};

/* Stories about the Murderwing (parts/teams.cjs) */
const AoD = 'angel-of-death',
  MW = 'murderwing',
  TEAM = ['mwlo', 'mwcp', 'mwcu', 'mwde', 'mwhu', 'mwwt'],
  FOES = ['cap', 'asg', 'es', 'hi', 'iw', 'aiw'];
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    st = s => s.run('state'),
    acts = s => s.run('actions'),
    aim = async (s, w, k, t) => {
      await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
      if (w) await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
    },
    /* everybody strikes with the first success until the fight is over; see(s) is asked first in every round: true = it has pressed something */
    fight = async (s, dice, see) => {
      await s.run('dice', dice);
      for (let i = 0; i < 50; i++) {
        if (see && (await see())) continue;
        if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) return s.run('press', '#step [data-a=d-fapply]');
        else if (!(await s.run('next'))) return;
      }
    },
    boost = async (s, k) => {
      await s.run('near', 0);
      await s.run('act', k || 'rep', 0, 0);
      await btn(s, 'mwbo');
    },
    WIN = [6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1, 1, 1];
  return [
    ['murderwing.boost', 'Jump Pack and Boost Actions: right after a BOOST, one per activation. Bladefins, Clawed Armour, Thrill of Flight: no changes to APL and from being injured. Wings of Darkness', async s => {
      await s.meet([MW, 'mwra'], [AoD, 'iw'], { active: 0, equip: [['Bladefins', 'Clawed Armour']], put: [{ w: 3 }] });
      await s.run('near', 0);
      s.is((await acts(s))['unique:Slice from Above'][2], 'right after a BOOST', 'before a BOOST');
      s.is((await s.op(s.a)).move, 4, 'Move while injured');
      await boost(s);
      s.is([(await s.op(s.a)).move, (await s.op(s.a)).tok.mwbo], [6, 1], 'Move after a BOOST, token');
      s.is((await acts(s))['unique:Clawed Charge'][2], 'only in a Charge', 'Clawed Charge in a Reposition');
      await s.run('act', 'unique:Slice from Above', 0, 0);
      await s.run('press', `#step [data-a="f:pend"][data-id="${s.b}"]`);
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, (await st(s)).act.ap], [11, 2], 'wounds, AP spent');
      s.is((await acts(s))['unique:Slice from Above'][2], 'one BOOST action per activation', 'a second one');
      await s.meet([MW, 'mwra'], [AoD, 'iw'], { active: 0, equip: [['Clawed Armour']] });
      await boost(s, 'chg');
      await s.run('act', 'unique:Clawed Charge', 0, 1);
      await s.run('press', `#step [data-a="f:pend"][data-id="${s.b}"]`);
      s.is([(await s.op(s.b)).w, (await st(s)).act.ap], [13, 1], 'Clawed Charge: wounds, AP spent');
      await s.meet([MW, 'mwra'], [AoD, 'iw'], {});
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      await s.run('activate', s.a, 'Engage');
      await boost(s);
      s.is(await s.run('ploy', 0, 'Wings of Darkness'), '', 'Wings of Darkness');
      s.is((await acts(s)).sht[2], 'not after Wings of Darkness', 'Shoot');
    }],
    ['murderwing.boons', 'Path to Damnation and Boons of Damnation: once per action, D6 higher than the points: more or less damage and 1 more point; lower: damage to the Chaos Lord', async s => {
      const boon = (s2, v) => async () => {
        if (!(await s2.run('count', '#step [data-a="f:mwbn"]'))) return false;
        seen++;
        await s2.run('press', `#step [data-a="f:mwbn"][data-v="${v}"]`);
        return true;
      };
      let seen = 0;
      await s.meet([MW, 'mwlo'], [AoD, 'iw'], { active: 0 });
      s.is((await s.op(s.a)).dam, 1, 'points at the start');
      await aim(s, 'Relic lightning claws', 'fgt');
      await fight(s, [4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], boon(s, 4));
      s.is([seen, 14 - (await s.op(s.b)).w, (await s.op(s.a)).dam], [1, 9, 2], 'times asked, damage of two strikes with 4 and one Boon, points');
      seen = 0;
      await s.run('end');
      const w = (await s.op(s.a)).w;
      await s.run('put', s.b, { w: 14, fresh: 1 });
      await s.run('activate', s.b, 'Engage');
      await aim(s, '', 'sht', s.a);
      await s.run('dice', [5, 5, 1, 1, 1]);
      await s.run('next');
      await s.run('dice', [1, 1, 1, 1]);
      for (let i = 0; i < 14; i++) if (!(await boon(s, 1)()) && !(await s.run('next'))) break;
      s.is([seen, (await s.op(s.a)).dam], [1, 2], 'times asked, points after a D6 that is lower');
      s.ok((await s.op(s.a)).w <= w - 2, 'no damage from the lower D6');
    }],
    ['murderwing.champion', 'Chaos Champion: Challenge token on one enemy operative, weapon rule against it. Path to Glory: 1CP', async s => {
      await s.meet([MW, 'mwcp'], [AoD, 'iw'], {});
      const x = await s.run('idOf', 1, 'aiw');
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-v="${x}"]`);
      await gam(s, 0, 3);
      await btn(s, 'gmb', `[data-v="${s.b}"]`);
      s.is([(await s.op(x)).tok.mwct || 0, (await s.op(s.b)).tok.mwct], [0, 1], 'tokens');
      await s.run('go', 'fire', 3, {});
      await s.run('put', s.b, { w: 3 });
      await s.run('activate', s.a, 'Engage');
      await aim(s, 'Power weapon', 'fgt');
      const q = '#step select[data-df^="opt.0.r"]';
      s.is(await s.run('options', q), ['', 'bal', 'bru', 'pun', 'sev', 'sho'], 'weapon rules');
      await s.run('select', q, 'bru');
      const cp = (await st(s)).cp[0];
      let bru = 0;
      await fight(s, WIN, async () => void (bru += /Weapon has Brutal/.test(await text(s))));
      s.ok(bru, 'Brutal is not shown');
      s.is([(await s.op(s.b)).dead, (await st(s)).cp[0]], [true, cp + 1], 'incapacitated, CP');
    }],
    ['murderwing.warp', 'Slice the Veil: in the warp, marker and expended in TP 1, arrives in TP 2 with two actions, obscured until the next Ready step', async s => {
      await s.run('start', { teams: [MW, AoD], rosters: [TEAM, FOES] }, 'pre-deploy', {});
      await s.run('press', '#step [data-a="f:mwwa"][data-v="1"]');
      await s.run('go', 'fire', 1, { skip: 1 });
      const id = (await st(s)).ops[0].find(o => o.tpl === 'mwwt' || /Warp Talon/.test(o.name)).id;
      s.is((await s.op(id)).away, 'in the warp', 'where it is');
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${id}"]`);
      await btn(s, 'mwmk');
      s.is([(await s.run('markers', 0)).includes('Warp marker'), (await s.op(id)).ready], [true, false], 'marker, ready');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${id}"]`);
      await btn(s, 'mwar', '[data-v=E]');
      s.is([(await s.op(id)).away || '', (await s.op(id)).tok.mwob, (await s.run('markers', 0)).length], ['', 1, 0], 'where it is, token, markers');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      await s.run('act', 'rep', 0, 0);
      s.is((await acts(s)).pick[2], 'Slice the Veil: two actions', 'a third action');
    }],
    ['murderwing.curseclaw', 'Snatch: D6 + Wounds stat of both. Frenzied Attack: one strike before it is removed', async s => {
      await s.meet([MW, 'mwcu'], [AoD, 'iw'], { active: 0 });
      await boost(s);
      await s.run('act', 'unique:Snatch', 0, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.b}"]`);
      await btn(s, 'pend', '[data-v=y]');
      s.ok(/is set up again/.test(await text(s)), 'result of Snatch');
      s.is(await s.run('count', '#step [data-a=at-cr][data-v]'), 2, 'the control range is asked again');
      await s.meet([MW, 'mwcu'], [AoD, 'iw'], { active: 1, put: [{ w: 3 }] });
      const w = (await s.op(s.b)).w;
      await aim(s, '', 'fgt', s.a);
      await fight(s, Array(60).fill(6));
      s.ok((await s.op(s.a)).dead && (await s.op(s.b)).w < w, 'no strike before it is removed');
    }],
    ['murderwing.depredator', 'Carving Blow: 2D3 to everybody around, not together with two Fight actions. Horrifying Dismemberment: another enemy operative APL −1', async s => {
      await s.meet([MW, 'mwde'], [AoD, 'iw'], { active: 0 });
      const x = await s.run('idOf', 1, 'aiw');
      await s.run('near', 0);
      await s.run('act', 'unique:Carving Blow', 0, 0);
      for (const id of [s.b, x]) {
        await s.run('press', `#step [data-a="f:pend"][data-id="${id}"]`);
        await s.run('d3', 4);
      }
      await btn(s, 'pendx');
      s.is([(await s.op(s.b)).w, (await s.op(x)).w], [10, 10], 'wounds');
      await s.run('put', s.b, { w: 3 });
      await aim(s, 'Great chainaxe', 'fgt');
      await fight(s, WIN);
      await btn(s, 'pend', `[data-id="${x}"]`);
      s.is((await s.op(x)).aplNow, 2, 'APL of the other operative');
      s.is((await acts(s)).fgt[2], 'not with Carving Blow', 'a second Fight action');
    }],
    ['murderwing.huntmaster', 'Strike from Above: 2D3+1. Pinned Prey: any 4+ forbids Fall Back', async s => {
      await s.meet([MW, 'mwhu'], [AoD, 'iw'], { active: 0 });
      await boost(s);
      await s.run('act', 'unique:Strike from Above', 0, 0);
      await s.run('press', `#step [data-a="f:pend"][data-id="${s.b}"]`);
      await s.run('d3', 4);
      s.is((await s.op(s.b)).w, 9, 'wounds');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('near', 1);
      await btn(s, 'abt', '[data-k=mwpp][data-v=y]');
      s.is((await acts(s)).fb[2], 'Pinned Prey', 'Fall Back');
    }],
    ['murderwing.shrieker', 'Shriek: D3 damage and APL −1, also as a BOOST action. Modified Vox-casters: 1 AP more. Vox-casters: Vox-Cry, stun test, once per Turning Point', async s => {
      await s.meet([MW, 'mwsh'], [AoD, 'iw'], { active: 0, equip: [['Vox-casters']] });
      const x = await s.run('idOf', 1, 'aiw');
      await s.run('near', 0);
      s.is((await acts(s))['unique:Shriek (BOOST ZONE)'][2], 'right after a BOOST', 'as a BOOST action');
      await s.run('act', 'unique:Shriek', 0, 0);
      await s.run('press', `#step [data-a="f:pend"][data-id="${s.b}"]`);
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, (await s.op(s.b)).aplNow], [12, 2], 'wounds and APL');
      await s.run('act', 'unique:Vox-Cry', 0, 0);
      await s.run('press', `#step [data-a="f:pend"][data-id="${x}"]`);
      await s.run('d3', 3);
      await btn(s, 'pendx');
      s.is([(await s.op(x)).aplNow, (await acts(s))['unique:Vox-Cry'][2]], [2, 'once per Turning Point'], 'APL, a second time');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('near', 0);
      const c = (await acts(s)).pick[1];
      await btn(s, 'abt', '[data-k=mwvc]');
      s.is((await acts(s)).pick[1], c + 1, 'AP of Pick Up Marker');
    }],
    ['murderwing.narcissism', 'Malicious Narcissism: with one ready operative left, activations can be skipped while the opponent has more', async s => {
      await s.meet([MW, 'mwra'], [AoD, 'iw'], {});
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      await s.run('turn', 0);
      s.ok((await s.run('ployState', 0, 'Malicious Narcissism')).why, 'possible with several ready operatives');
      for (const o of (await st(s)).ops[0]) await s.run('put', o.id, { ready: o.id === s.a ? 1 : 0 });
      s.is(await s.run('ploy', 0, 'Malicious Narcissism'), '', 'use of the ploy');
      await btn(s, 'mwna');
      s.is((await st(s)).turn, 1, 'whose turn after it was skipped');
      for (const o of (await st(s)).ops[1]) await s.run('put', o.id, { ready: o.id === s.b ? 1 : 0 });
      await s.run('turn', 0);
      s.is(await has(s, 'mwna'), false, 'skipping with equal numbers');
    }],
    ['murderwing.descent', 'Murderous Descent: a free Charge after an enemy move. Warp Fuel: a free Reposition or Charge after an enemy Fall Back, once per Turning Point', async s => {
      await s.meet([MW, 'mwra'], [AoD, 'iw'], { active: 1, equip: [['Warp Fuel']], put: [{ order: 'Engage' }] });
      await s.run('cp', [6, 6]);
      await s.run('near', 0);
      s.ok((await s.run('ployState', 0, 'Murderous Descent')).why, 'possible before a move');
      await s.run('act', 'rep', 0, 0);
      s.is(await s.run('ploy', 0, 'Murderous Descent'), '', 'use of the ploy');
      await btn(s, 'pend', `[data-v="${s.a}"]`);
      await s.run('near', 0);
      s.is(Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k]) => k), ['chg'], 'possible actions');
      await s.run('act', 'chg', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      s.is([(await st(s)).act.id, (await st(s)).act.ap], [s.b, 1], 'the enemy activation goes on');
      await s.meet([MW, 'mwra'], [AoD, 'iw'], { active: 1, equip: [['Warp Fuel']], put: [{ order: 'Engage' }] });
      await s.run('act', 'fb', 0, 1);
      await btn(s, 'abt', `[data-k=mwfu][data-v="${s.a}"]`);
      await s.run('near', 0);
      s.is(Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k]) => k).sort(), ['chg', 'rep'], 'possible actions with Warp Fuel');
      await s.run('act', 'rep', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      s.is(await has(s, 'abt', '[data-k=mwfu]'), false, 'a second time');
    }],
    ['murderwing.honour', 'Long Forgotten Honour: a critical success ends the fight, then a free Fall Back', async s => {
      await s.meet([MW, 'mwra'], [AoD, 'iw'], { active: 0 });
      await s.run('cp', [6, 6]);
      await aim(s, 'Chainsword', 'fgt');
      const w = [(await s.op(s.a)).w, (await s.op(s.b)).w];
      await fight(s, WIN, async () => {
        if (!(await s.run('reactions')).some(x => x[1] === 'Long Forgotten Honour')) return false;
        await s.run('ploy', 0, 'Long Forgotten Honour');
        return true;
      });
      s.is([(await s.op(s.a)).w, (await s.op(s.b)).w], w, 'wounds');
      await s.run('near', 1);
      s.is(Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k]) => k), ['fb'], 'possible actions');
      await s.run('act', 'fb', 0, 1);
      await s.run('press', '#step [data-a=endact]');
      s.is((await st(s)).act.id, s.a, 'the activation goes on');
    }],
  ];
};

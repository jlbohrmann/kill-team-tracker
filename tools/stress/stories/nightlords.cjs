/* Stories about the Nemesis Claw (parts/teams.cjs) */
const AoD = 'angel-of-death',
  NC = 'nemesis-claw';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    aim = async (s, w, k, t) => {
      await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
      if (w) await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
    },
    /* everybody strikes with the first success until the fight is over */
    fight = async (s, dice) => {
      await s.run('dice', dice);
      for (let i = 0; i < 40; i++) {
        if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) return s.run('press', '#step [data-a=d-fapply]');
        else if (!(await s.run('next'))) return;
      }
    },
    through = async s => {
      for (let i = 0; i < 14 && (await s.run('next')); i++);
    },
    WIN = [6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1, 1],
    pts = n => ({ pts: n });
  return [
    ['nemesis-claw.prescience', 'Prescience: D3 points in the Ready step; Premonition: 1CP; Foreboding: the activation is skipped', async s => {
      await s.meet([NC, 'ncvi'], [AoD, 'iw'], {});
      await s.run('go', 'ready', 2, { skip: 1 });
      await s.run('press', '#step [data-a="o:rd"][data-k=ncpr0][data-v="3"]');
      await s.run('go', 'fire', 2, {});
      const t = (await s.run('state')).turn;
      await s.run('put', t === 0 ? s.a : s.b, {});
      if (t === 0) {
        await btn(s, 'ncfo');
        s.is((await s.run('state')).turn, 1, 'whose turn after Foreboding');
      }
      await s.meet([NC, 'ncvi'], [AoD, 'iw'], { active: 0, put: [pts(1)] });
      await s.run('near', 0);
      const cp = (await s.run('state')).cp[0];
      await s.run('act', 'unique:Premonition', 0, 0);
      s.is((await s.run('state')).cp[0], cp + 1, 'CP after Premonition');
      await s.meet([NC, 'ncvi'], [AoD, 'iw'], { active: 0, put: [pts(0)] });
      await s.run('near', 0);
      s.is((await s.run('actions'))['unique:Premonition'][2], 'no Prescience points', 'Premonition without points');
    }],
    ['nemesis-claw.portent', 'Portent: ignores the damage of one Normal Dmg dice for 1 point, once per Turning Point', async s => {
      await s.meet([NC, 'ncvi'], [AoD, 'iw'], { active: 1, put: [pts(2)] });
      const w = (await s.op(s.a)).w;
      await aim(s, '', 'fgt', s.a);
      await s.run('dice', Array(60).fill(5));
      let used = 0;
      for (let i = 0; i < 60; i++) {
        if (/use Portent/.test(await text(s))) {
          used++;
          await s.run('press', '#step .react .pri');
        } else if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) {
          await s.run('press', '#step [data-a=d-fapply]');
          break;
        } else if (!(await s.run('next'))) break;
      }
      s.is([used, w - (await s.op(s.a)).w], [1, 9], 'times asked, damage of 4 normal successes');
    }],
    ['nemesis-claw.terrorchem', 'Terrorchem: a critical success with damage gives the token; D3 damage at the activation, the token stays', async s => {
      await s.meet([NC, 'ncfe'], [AoD, 'iw'], { active: 0 });
      await aim(s, 'Tainted blade', 'fgt');
      await fight(s, [6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      s.is([(await s.op(s.b)).w, (await s.op(s.b)).tok.terr], [9, 1], 'wounds, token');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, (await s.op(s.b)).tok.terr], [7, 1], 'wounds and token after the activation began');
    }],
    ['nemesis-claw.objective', 'Poison Objective: an objective marker gains a token; the first enemy operative that contests it: token and 2D3 damage', async s => {
      await s.meet([NC, 'ncfe'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'unique:Poison Objective', 0, 0);
      await btn(s, 'pend', '[data-v="1"]');
      s.ok((await s.run('markers', 0)).includes('Poison Objective Token 2'), 'token on the map');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'rep', 0, 0);
      const w = (await s.op(s.b)).w;
      await btn(s, 'abt', '[data-k=ncob][data-v="1"]');
      for (let i = 0; i < 2 && (await s.run('count', '#step [data-a=d3][data-v="2"]')); i++) await s.run('d3', 2);
      s.ok((await s.op(s.b)).w < w, 'no damage');
      s.is([(await s.op(s.b)).tok.terr, await has(s, 'abt', '[data-k=ncob]')], [1, false], 'token, asked again');
    }],
    ['nemesis-claw.mimicry', 'Disconcerting Mimicry: APL −1, or another order, each once per battle, one per activation', async s => {
      await s.meet([NC, 'ncve'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'unique:Disconcerting Mimicry: APL −1', 0, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.b}"]`);
      s.is((await s.op(s.b)).aplNow, 2, 'APL');
      s.ok((await s.run('actions'))['unique:Disconcerting Mimicry: change order'][2], 'two options in one activation');
      await s.run('end');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      s.is((await s.run('actions'))['unique:Disconcerting Mimicry: APL −1'][2], 'once per battle', 'APL −1 a second time');
      const o = (await s.op(s.b)).order;
      await s.run('act', 'unique:Disconcerting Mimicry: change order', 0, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.b}"]`);
      s.ok((await s.op(s.b)).order !== o, 'the order is the same');
    }],
    ['nemesis-claw.flay', 'Flay Them Alive: after a kill another enemy operative cannot pick up markers. Grisly Trophy: token after a kill, once per battle', async s => {
      await s.meet([NC, 'ncsk'], [AoD, 'iw'], { active: 0, equip: [['Grisly Trophy']], put: [{}, { w: 3 }] });
      const x = await s.run('idOf', 1, 'aiw');
      await aim(s, 'Nostraman chainglaive', 'fgt');
      await fight(s, WIN);
      for (let i = 0; i < 4 && /Proclivity/.test((await text(s)).slice(0, 500)); i++) await s.run('press', '#step [data-a="f:pendx"]');
      await btn(s, 'pend', `[data-id="${x}"]`);
      await btn(s, 'pend');
      s.is((await s.op(s.a)).tok.ncgt, 1, 'Grisly Trophy token');
      await s.run('end');
      await s.run('activate', x, 'Engage');
      await s.run('near', 0);
      s.is((await s.run('actions')).pick[2], 'Flay Them Alive', 'Pick Up Marker');
    }],
    ['nemesis-claw.charge', 'We Have Come For You: D3 damage after a Charge as the first action. Proclivity for Murder: free Charge or Dash after a kill, then the activation goes on', async s => {
      await s.meet([NC, 'ncwa'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'We Have Come For You'), '', 'use of the ploy');
      await s.run('go', 'fire', 2, {});
      await s.run('cp', [6, 6]);
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await s.run('act', 'chg', 0, 0);
      await s.run('near', 1);
      const w = (await s.op(s.b)).w;
      await btn(s, 'abt', '[data-k=ncwe]');
      await btn(s, 'pend', `[data-id="${s.b}"]`);
      await s.run('d3', 3);
      s.is((await s.op(s.b)).w, w - 3, 'wounds');
      await s.run('put', s.b, { w: 3 });
      await aim(s, 'Chainsword', 'fgt');
      await fight(s, WIN);
      s.ok(/Proclivity for Murder/.test(await text(s)), 'Proclivity for Murder is not asked');
      await s.run('press', '#step .box [data-a=ploy][data-s="0"].pri');
      const l = Object.entries(await s.run('actions')).filter(([, x]) => !x[2]).map(([k]) => k).sort();
      s.is(l, ['chg', 'dash'], 'possible actions');
      await s.run('act', 'dash', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      s.is([(await s.run('state')).act.id, (await s.run('state')).act.ap], [s.a, 2], 'the activation goes on');
    }],
    ['nemesis-claw.vox', 'Vox Scream: a D6 above the APL stops one activation, then it costs 1CP more; otherwise the CP is refunded. Return to Darkness: one operative moves', async s => {
      await s.meet([NC, 'ncwa'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Return to Darkness'), '', 'Return to Darkness');
      await btn(s, 'pend', `[data-v="${s.a}"]`);
      await s.run('go', 'fire', 2, {});
      await s.run('cp', [6, 6]);
      if ((await s.run('state')).turn === 0) {
        await s.run('activate', s.a, 'Engage');
        await s.run('end');
      }
      await btn(s, 'ncvo', `[data-id="${s.b}"]`);
      await btn(s, 'ncvr', '[data-v="4"]');
      s.is([(await s.run('state')).cp[0], await s.run('count', `#step [data-a=act][data-id="${s.b}"]`)], [5, 0], 'CP, can be activated');
      const x = await s.run('idOf', 1, 'aiw');
      await s.run('activate', x, 'Engage');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      await s.run('cp', [6, 6]);
      if ((await s.run('state')).turn === 0) {
        await s.run('activate', s.a, 'Engage');
        await s.run('end');
      }
      s.ok(/Vox Scream \(2CP\)/.test(await text(s)), 'price of the second use');
      await btn(s, 'ncvo', `[data-id="${s.b}"]`);
      await btn(s, 'ncvr', '[data-v="3"]');
      s.is([(await s.run('state')).cp[0], await s.run('count', `#step [data-a=act][data-id="${s.b}"]`), await has(s, 'ncvo')], [6, 1, false], 'CP, can be activated, a second try');
    }],
    ['nemesis-claw.snare', 'Chain Snare: any 4+ forbids Fall Back in this activation, once per Turning Point', async s => {
      await s.meet([NC, 'ncwa'], [AoD, 'iw'], { active: 1, equip: [['Chain Snare']] });
      await s.run('near', 1);
      await btn(s, 'abt', '[data-k=ncsn][data-v=y]');
      s.is([(await s.run('actions')).fb[2], (await s.run('state')).act.ap], ['Chain Snare', 0], 'Fall Back, AP spent');
      await s.run('end');
      await s.run('activate', await s.run('idOf', 1, 'aiw'), 'Engage');
      await s.run('near', 1);
      s.is(await has(s, 'abt', '[data-k=ncsn]'), false, 'a second time');
    }],
    ['nemesis-claw.dirty', 'Dirty Fighter: the retaliating operative resolves first, then no other success. Flayed Skin: results of 1 are not re-rolled', async s => {
      await s.meet([NC, 'ncwa'], [AoD, 'iw'], { active: 1, equip: [['Flayed Skin']] });
      await s.run('cp', [6, 6]);
      await aim(s, '', 'fgt', s.a);
      await s.run('dice', Array(60).fill(6));
      let seen = '';
      for (let i = 0; i < 50; i++) {
        if ((await s.run('reactions')).some(x => x[1] === 'Dirty Fighter')) await s.run('ploy', 0, 'Dirty Fighter');
        else if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) {
          if (!seen) seen = await text(s);
          await s.run('press', '#step .fuse button');
        } else if (await s.run('count', '#step [data-a=d-fapply]')) {
          await s.run('press', '#step [data-a=d-fapply]');
          break;
        } else if (!(await s.run('next'))) break;
      }
      s.ok(/Dirty Fighter/.test(seen), 'Dirty Fighter is not used');
      s.is((await s.op(s.b)).w, 9, 'wounds of the enemy operative after one critical strike');
      s.is(14 - (await s.op(s.a)).w >= 12, true, 'all successes of the attacker');
      await s.run('end');
      await s.run('put', s.b, { fresh: 1 });
      await s.run('put', s.a, { fresh: 1 });
      await s.run('activate', s.b, 'Engage');
      await aim(s, '', 'fgt', s.a);
      await s.run('dice', [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      await s.run('next');
      s.is(await s.run('count', '#step [data-a=d-die]:not(.norr)[data-g=a]'), 0, 'dice of the attacker that can be re-rolled');
    }],
  ];
};

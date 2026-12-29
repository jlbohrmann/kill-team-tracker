/* Stories about the Canoptek Circle (parts/teams.cjs) */
const AoD = 'angel-of-death',
  CN = 'canoptek-circle',
  NODES = { game: { cnO: [1, 0] } };
module.exports = ({ gam, again, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    st = s => s.run('state'),
    acts = s => s.run('actions'),
    own = async (s, tpl, i) => (await st(s)).ops[0].filter(o => o.tpl === tpl)[i || 0].id,
    aim = async (s, w, k, t) => {
      await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
      if (w) await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
    },
    through = async (s, see) => {
      for (let i = 0; i < 16; i++) if (!(see && (await see())) && !(await s.run('next'))) return;
    },
    shoot = async (s, a, d, see) => {
      await s.run('dice', a);
      await s.run('next');
      await s.run('dice', d);
      await through(s, see);
    },
    cast = async (s, n, id) => {
      await s.run('act', 'unique:' + n, 0, 0);
      if (id) await s.run('target', id);
    },
    use = (s, sel) => async () => {
      if (!(await s.run('count', sel))) return false;
      await s.run('press', sel);
      return true;
    },
    pend = (s, v) => btn(s, 'pend', `[data-v="${v}"]`);
  return [
    ['canoptek.matrix', 'Obelisk Node Matrix: placed in Turning Point 1, moved later; +1 APL up to 3 and Accurate 1 within it, not for grenades', async s => {
      await s.run('start', { teams: [CN, AoD], tactics: [['Mobile', 'Sharpshooter'], ['Mobile', 'Sharpshooter']] }, 'gambit');
      await again(s, 0);
      s.is((await s.run('markers', 0)).length, 0, 'markers before the gambit');
      await btn(s, 'gmb', '[data-k=cnpl]');
      s.is((await s.run('markers', 0)).length, 3, 'markers after the gambit');
      await gam(s, 0, 2);
      s.is([await has(s, 'gmb', '[data-k=cnpl]'), await has(s, 'gmb', '[data-k=cnmv]')], [false, true], 'gambits of Turning Point 2: place, move');
      await s.meet([CN, 'cntc'], [AoD, 'iw'], { put: [NODES] });
      await s.run('activate', s.a, 'Engage');
      s.is((await s.op(s.a)).aplNow, 2, 'APL outside');
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=cnin]');
      s.is((await s.op(s.a)).aplNow, 3, 'APL within the Matrix');
      await aim(s, 'Twin gauss reapers (focused)');
      s.ok(/1 auto/.test(await text(s)), 'no Accurate 1');
      await s.meet([CN, 'cnge'], [AoD, 'iw'], { put: [NODES], active: 0 });
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=cnin]');
      s.is((await s.op(s.a)).aplNow, 3, 'APL of the Geomancer within the Matrix');
    }],
    ['canoptek.geomancer', 'Obelisk Node Control is named. Geomantic Disturbance: 2D6 above the remaining wounds inflicts the difference; not with a Conceal order', async s => {
      await s.meet([CN, 'cnge'], [AoD, 'iw'], { put: [NODES, { w: 5 }] });
      await s.run('activate', s.a, 'Conceal');
      await s.run('near', 0);
      s.ok((await acts(s))['unique:Geomantic Disturbance'][2], 'possible with a Conceal order');
      s.ok(/Obelisk Node Control/.test(await text(s)), 'no reminder of Obelisk Node Control');
      await s.run('end');
      await s.run('put', s.a, { fresh: 1 });
      await s.run('activate', s.a, 'Engage');
      await cast(s, 'Geomantic Disturbance');
      await s.run('press', `#step [data-a^="f:"][data-id="${s.b}"]`);
      await s.run('d3', 8);
      s.is((await s.op(s.b)).w, 2, 'wounds after 8 against 5 wounds');
    }],
    ['canoptek.control', 'Canoptek Control: free 1AP action of a CANOPTEK operative, then the Geomancer goes on. Overcharge +1 APL, Cranial Overload −1 APL', async s => {
      await s.meet([CN, 'cnge'], [AoD, 'iw'], { active: 0 });
      const x = await own(s, 'cntc');
      await cast(s, 'Canoptek Control', x);
      s.is((await st(s)).act.id, x, 'who acts');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      s.is([(await st(s)).act.id, (await st(s)).act.ap], [s.a, 1], 'back to the Geomancer, AP spent');
      await s.run('end');
      s.is((await s.op(x)).ready, true, 'the other operative is still ready');
      await s.meet([CN, 'cnac'], [AoD, 'iw'], { active: 0 });
      const y = await own(s, 'cnwa');
      await cast(s, 'Overcharge', y);
      await cast(s, 'Cranial Overload', s.b);
      await s.run('end');
      s.is([(await s.op(y)).aplNow, (await s.op(s.b)).aplNow], [3, 2], 'APL of both');
      await s.run('activate', y, 'Engage');
      await s.run('end');
      s.is((await s.op(y)).aplNow, 2, 'APL after its activation');
    }],
    ['canoptek.breach', 'Molecular Breach: token until the next action in which it moves; taking the action back restores it', async s => {
      await s.meet([CN, 'cnge'], [AoD, 'iw'], { active: 0 });
      await cast(s, 'Molecular Breach', s.a);
      s.is((await s.op(s.a)).tok.cnmb, 1, 'token');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      s.is((await s.op(s.a)).tok.cnmb || 0, 0, 'token after the Dash');
      s.ok(/wholly within 3"/.test(await text(s)), 'distance');
      await s.run('undo');
      s.is((await s.op(s.a)).tok.cnmb, 1, 'token after the undo');
    }],
    ['canoptek.reanimate', 'Reanimate: 1 wound, both −1 APL, once per Turning Point. Nanoscarab Beam: 3D3 wounds, not for the saved operative', async s => {
      await s.meet([CN, 'cntc'], [AoD, 'iw'], { active: 1, put: [{ w: 2 }] });
      const re = await own(s, 'cnre'),
        wa = await own(s, 'cnwa');
      await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      await btn(s, 'pend');
      const o = await s.op(s.a);
      s.is([o.dead, o.w, o.aplNow, (await s.op(re)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
      await s.run('end');
      await s.run('put', wa, { w: 1 });
      await s.run('activate', s.b, 'Engage');
      await s.run('hit', { mode: 'shoot', att: s.b, def: wa, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      s.is((await s.op(wa)).dead, true, 'a second time in this Turning Point');
      await s.run('end');
      const w2 = await own(s, 'cnwa', 1);
      await s.run('put', w2, { w: 1 });
      await s.run('activate', re, 'Engage');
      await s.run('act', 'unique:Nanoscarab Beam', 1);
      const l = await s.run('targets');
      s.is([l.includes(s.a), l.includes(w2)], [false, true], 'who can be healed');
      await s.run('target', w2);
      await s.run('d3', 5);
      s.is((await s.op(w2)).w, 6, 'wounds');
    }],
    ['canoptek.warriors', 'Expendable Construct: not part of the kill grade. Aggressive Defence: 1 damage on a 2+. A Ceaseless Scuttling: a new Warrior, ready, Conceal', async s => {
      await s.meet([CN, 'cnwa'], [AoD, 'iw'], { active: 1, put: [{ w: 2, order: 'Engage' }] });
      const w = (await s.op(s.b)).w,
        k = await s.run('kills', 1);
      await s.run('near', 0);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      if (await has(s, 'pendx')) await btn(s, 'pendx');
      await s.run('d3', 2);
      s.is([(await s.op(s.a)).dead, (await s.op(s.b)).w], [true, w - 1], 'incapacitated, wounds of the enemy operative');
      s.is(await s.run('kills', 1), k, 'incapacitated operatives for the Kill Op');
      const n = (await st(s)).ops[0].length;
      await s.run('end');
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=cnsc][data-v="Tesla caster"]');
      const l = (await st(s)).ops[0];
      s.is([l.length, l[l.length - 1].ready, l[l.length - 1].order, l[l.length - 1].w], [n + 1, true, 'Conceal', 7], 'the new Warrior');
    }],
    ['canoptek.banish', 'Dimensional Banishment: 2D6 above the remaining wounds incapacitates, Reanimate and Medic! cannot help; only after damage or a critical success', async s => {
      const has2 = async () => /Dimensional Banishment/.test((await st(s)).pend.join());
      await s.meet([CN, 'cntc'], [AoD, 'iw'], { active: 0, put: [{ lo: ['Transdimensional isolator'] }, { w: 14 }] });
      await s.run('near', 0);
      await aim(s, 'Transdimensional isolator');
      await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
      s.is(await has2(), false, 'asked after a miss');
      await s.run('end');
      await s.run('put', s.a, { fresh: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await aim(s, 'Transdimensional isolator');
      await shoot(s, [4, 1, 1, 1, 1], [1, 1, 1]);
      s.is([(await s.op(s.b)).w, await has2()], [9, true], 'wounds, asked after damage');
      await s.run('d3', 10);
      s.is((await s.op(s.b)).dead, true, '10 against 9 wounds');
    }],
    ['canoptek.ploys', 'Animate Obelisk Nodes: instead of an activation, Awakened Obelisk Nodes make it free. Nodal Response: change a Strategy Ploy, pay the difference', async s => {
      await s.meet([CN, 'cntc'], [AoD, 'iw'], { put: [Object.assign({ }, { game: { cnO: [1, 0], cnA: [2, 0], turn: 0 } })] });
      const cp = (await st(s)).cp[0];
      s.is(await s.run('ploy', 0, 'Animate Obelisk Nodes', 'Awakened'), '', 'use of the ploy');
      s.is([(await st(s)).cp[0], (await st(s)).turn], [cp, 1], 'CP, whose turn');
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Hypershielding'), '', 'Hypershielding');
      await s.run('go', 'fire', 2, {});
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      const c = (await st(s)).cp[0];
      s.is(await s.run('ploy', 0, 'Nodal Response'), '', 'Nodal Response');
      await s.run('tap', 'Souldrain' + 'instead of Hypershielding');
      s.is([(await st(s)).cp[0], (await s.run('ployState', 0, 'Souldrain')).used, (await s.run('ployState', 0, 'Hypershielding')).used], [c - 1, true, false], 'CP, Souldrain, Hypershielding');
    }],
    ['canoptek.thrall', 'Sacrificial Thrall: another construct becomes the target of the shot. Shield Flare: one Normal Dmg dice is ignored, in a shot and in a fight', async s => {
      await s.meet([CN, 'cnge'], [AoD, 'iw'], { active: 1, put: [{ order: 'Engage' }] });
      const x = await own(s, 'cntc');
      await s.run('cp', [6, 6]);
      await s.run('near', 0);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('next');
      s.is(await s.run('ploy', 0, 'Sacrificial Thrall'), '', 'use of the ploy');
      await s.run('pickTarget', x);
      await shoot(s, [4, 4, 1, 1], [1, 1, 1], use(s, '#step .react [data-a=ploy]'));
      s.is([(await s.op(s.a)).w, (await s.op(x)).w], [14, 14], 'wounds of the Geomancer, wounds of the Tomb Crawler: one critical (4), one normal saved by cover, one normal ignored');
      await s.meet([CN, 'cntc'], [AoD, 'aiw'], { active: 1 });
      await s.run('cp', [6, 6]);
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.a)) await s.run('pickTarget', s.a);
      let n = 0;
      await s.run('dice', [4, 4, 1, 1, 1, 1, 1, 1, 1, 1]);
      for (let i = 0; i < 40; i++) {
        if (await s.run('count', '#step .react [data-a=ploy]')) n++, await s.run('press', '#step .react [data-a=ploy]');
        else if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) { await s.run('press', '#step [data-a=d-fapply]'); break; }
        else if (!(await s.run('next'))) break;
      }
      s.is([n, 18 - (await s.op(s.a)).w], [1, 4], 'Shield Flare in a fight: times used, damage of one of two normal strikes');
    }],
    ['canoptek.gear', 'Matrix Manipulator once per battle; Nanoscarab Caskets D3 wounds on activation; Phase Shifter once per Turning Point', async s => {
      await s.meet([CN, 'cntc'], [AoD, 'iw'], { put: [{ w: 10, game: { cnO: [1, 0] } }], equip: [['Matrix Manipulator', 'Nanoscarab Caskets', 'Phase Shifter']], active: 0 });
      await s.run('d3', 2);
      s.is((await s.op(s.a)).w, 12, 'wounds');
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=cnmm]');
      s.ok(/fourth Obelisk Node marker/.test(await text(s)), 'no reminder of the Matrix Manipulator');
      await s.run('end');
      await s.nextTP();
      await s.run('activate', s.a, 'Engage');
      s.is(await has(s, 'abt', '[data-k=cnmm]'), false, 'Matrix Manipulator a second time');
      await s.run('end');
      const ge = await own(s, 'cnge');
      for (const want of [true, false]) {
        await s.run('put', s.b, { ready: true });
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 0);
        await aim(s, 'Bolt rifle', 'sht', ge);
        await s.run('dice', [1, 1, 1, 1]);
        for (let i = 0; i < 4 && !(await has(s, 'phs')); i++) if (!(await s.run('next'))) break;
        s.is(await has(s, 'phs'), want, 'Phase Shifter offered');
        if (want) await btn(s, 'phs');
        await through(s);
        await s.run('end');
      }
    }],
  ];
};

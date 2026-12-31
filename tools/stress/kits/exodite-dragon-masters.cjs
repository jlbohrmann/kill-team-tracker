/* Exodite Dragon Masters: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'exodite-dragon-masters',
  SC = 'Solar carbine',
  DF = 'Drakesteed fangs & talons',
  MB = 'Moonblades',
  in0 = { away: '' }, // set up, not in reserve
  sp = (v, x) => Object.assign({}, x, { edV: v, away: '' });
module.exports = ({ both }) => {
  const E = (rule, op, x) => Object.assign({ rule, op, one: in0 }, x);
  return {
    name: 'Exodite Dragon Masters',
    always: {
      'Draconic Cavalry Tactics': x => /^ed(cl|le|st)$/.test(x.op) && x.shoot && x.def && { openLight: 1 },
      Scaleshield: x => x.op === 'edcl' && x.shoot && x.def && { panoply: 1 },
      'Implacable Darkscale': x => x.op === 'edle' && x.fight && x.w.n === DF && { noInjury: 1 },
    },
    effects: [
      E('Mercurial Speed', 'edle', { note: 'SPEED 4+', mode: 'shoot', role: 'def', one: sp(1), c: { cover: 'none' }, own: [{ autoSave: 1 }] }),
      E('Mercurial Speed', 'edle', { note: 'SPEED 7+', mode: 'shoot', role: 'def', one: sp(2), c: { cover: 'none' }, own: [{ autoCrit: 1 }] }),
      E('Mercurial Speed', 'eddr', { note: 'Drakolithe', mode: 'shoot', role: 'def', one: { edV: 2 }, c: { cover: 'none' }, own: [{ autoCrit: 1 }] }),
      E('Wind-swift Precision', 'edcl', { w: SC, mode: 'shoot', role: 'att', strat: ['Wind-swift Precision'], one: sp(1), reroll: 'one' }),
      E('Wind-swift Precision', 'edcl', { note: 'SPEED 3-', w: SC, mode: 'shoot', role: 'att', strat: ['Wind-swift Precision'], one: sp(0), reroll: 'none' }),
      E('Draconic Fury', 'edcl', { note: 'SPEED 4+', w: MB, mode: 'fight', role: 'att', strat: ['Draconic Fury'], one: sp(1), reroll: 'one' }),
      E('Draconic Fury', 'edcl', { note: 'SPEED 7+', w: MB, mode: 'fight', role: 'att', strat: ['Draconic Fury'], one: sp(2), reroll: 'value' }),
      E('Sinuous Flux', 'edle', { mode: 'shoot', role: 'def', strat: ['Sinuous Flux'], one: sp(1), foeReroll: 'none', choice: 1 }),
      E('Survivalist Spirit', 'edcl', { w: SC, mode: 'shoot', role: 'att', wounds: 5, fire: ['Survivalist Spirit'], own: [{ noInjury: 1 }] }),
      E('Survivalist Spirit', 'edcl', { w: MB, mode: 'fight', role: 'att', wounds: 5, fire: ['Survivalist Spirit'], own: [{ noInjury: 1 }] }),
      E('Survivalist Spirit', 'edcl', { note: 'used in its last activation', w: MB, mode: 'fight', role: 'def', wounds: 5, tok: { edsv: 1 }, own: [{ noInjury: 1 }] }),
      E('Lileathan Crystal Matrices', 'edcl', { w: SC, mode: 'shoot', role: 'att', equip: 'Lileathan Crystal Matrices', c: { cover: 'none' }, own: [{ rules: { piercing: 1 } }], choice: 1 }),
      ...both(E('Clan Talismans', 'edcl', { w: MB, equip: 'Clan Talismans', own: [{ oneMore: 1 }], choice: 1 })),
      E('Clan Talismans', 'edcl', { w: SC, mode: 'shoot', role: 'att', equip: 'Clan Talismans', own: [{ oneMore: 1 }], choice: 1 }),
      E('Clanblade Upgrades', 'edcl', { note: 'Speartip of the Clan, SPEED 7+', control: 'Speartip', w: MB, mode: 'fight', role: 'att', cfg: { edcl0: 'Speartip of the Clan' }, one: sp(2), own: [{ dmgN: 1 }] }),
      E('Clanblade Upgrades', 'edcl', { note: 'Speartip of the Clan, SPEED 3-', control: 'Speartip', w: MB, mode: 'fight', role: 'att', cfg: { edcl0: 'Speartip of the Clan' }, one: sp(0), noChange: 1 }),
      E('Stonesinger Upgrades', 'edst', { note: 'Earthen Wrath in the open', w: 'Earthen Wrath', mode: 'shoot', role: 'att', cfg: { edst0: 'Earthen Wrath' }, c: { cover: 'none' }, weapon: 1 }),
      E('Stonesinger Upgrades', 'edst', { note: 'Earthen Wrath, target in cover', control: 'Earthen Wrath', w: 'Earthen Wrath', mode: 'shoot', role: 'att', cfg: { edst0: 'Earthen Wrath' }, c: { cover: 'light', near: 0 }, own: [{ rules: { lethal: 5 } }] }),
    ].map(e => (/Earthen Wrath/.test(e.w || '') ? { ...e, row: ['Earthen Wrath', 'R', 4, 3, 4, 3, 'Devastating 2, Saturate'] } : e)),
    /* the mounted ones Sprint and Turn instead of the four moves */
    moves: {
      more: Object.fromEntries(['edcl', 'edle', 'edst'].map(k => [k, [['Sprint', '0AP'], ['Turn', '1AP']]])),
      may: (x, k) => (/^ed(cl|le|st)$/.test(x.op.k) && /^(rep|dash|fb|chg)$/.test(k) ? 'Drakesteed Agility' : undefined),
      unique: (x, n) => (!/^ed(cl|le|st)$/.test(x.op.k) ? undefined : n === 'Move with Barricade' ? 'Drakesteed Agility' : x.counter && /^(Sprint|Turn)$/.test(n) ? 'not when counteracting' : undefined),
    },
    text: {
      'Leystalker Upgrades': 'choice in the setup; each upgrade has its own check',
      Leap: 'where it is set up again: on the table; what follows from it is in the story dragons.sprint', Beast: 'story dragons.drakolithe' },
    tokens: {
      'Remaining Actions': 'Draconic Cavalry Tactics',
      'Speed (SPEED 3- indicated by no token)': 'Mercurial Speed',
      'Spectral Nimbus': '=used up is counted by the app: once per Turning Point',
      'Song of Renewal': '=used up is counted by the app: once per Turning Point',
      'Fated Shot': '=used up is counted by the app: once per Turning Point',
      'Nexus Sentinel': '=used up is counted by the app: once per Turning Point',
      'Lileathan Crystal Matrices': '=used up is counted by the app: once per Turning Point',
      'Sprint template': '=template for the table',
      'Front/Back Pivot Template': '=template for the table',
      'Centre Pivot Template': '=template for the table',
      'Speed 3-': 'Mercurial Speed', 'Speed 4+': 'Mercurial Speed', 'Speed 7+': 'Mercurial Speed' },
    stories: H => {
      const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, of: field, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, besides } = require('../tale.cjs')(H),
        { gam, btn } = H;
      const meet = (s, a, o) => s.meet([ME, a], [AoD, 'iw'], Object.assign({ put: [{ one: in0 }] }, o));
      return [
        ['dragons.twice', 'Draconic Cavalry Tactics: activated twice per Turning Point, no more than 3AP in one activation and no more than its APL stat in both. Drakesteed Agility: Sprint and Turn instead of the normal moves', async s => {
          await meet(s, 'edcl');
          await go(s, s.a);
          s.is(['rep', 'dash', 'chg', 'fb'].filter(k => s.t && k).length, 4, '');
          const l = await acts(s);
          s.is(['rep', 'dash', 'chg', 'fb'].filter(k => l[k] && !l[k][2]), [], 'normal moves');
          await cast(s, 'Sprint');
          await pend(s, '2n');
          await s.run('act', 'sht', 0, 0);
          await s.run('act', 'pick', 0, 0);
          await cast(s, 'Turn');
          await pend(s, 'n');
          s.is(await besides(s, /^$/), [], 'a fourth AP in the first activation');
          await s.run('end');
          s.is((await s.op(s.a)).ready, true, 'ready for the second activation');
          await go(s, s.a);
          const n = await besides(s, /^$/);
          s.ok(n.length > 0, 'nothing is possible in the second activation');
          await s.run('act', 'sht', 0, 0);
          s.is(await besides(s, /^unique:Sprint$/), [], 'more than 4AP in the Turning Point');
          await s.run('end');
          s.is((await s.op(s.a)).ready, false, 'expended after the second activation');
        }],
        ['dragons.sprint', 'Mercurial Speed: SPEED by the distance of the Sprint; 3- without one. Leap: SPEED 3-. Riding Mastery: mission actions during the Sprint. Ride Them Down: damage after a Sprint', async s => {
          await meet(s, 'edle', { ploys: [['Ride Them Down'], []] });
          await s.run('cp', [6, 6]);
          await go(s, s.a);
          s.is([await ploy(s, 0, 'Riding Mastery'), await ployNo(s, 0, 'Leap')], ['', ''], 'Riding Mastery, Leap before the Sprint');
          await cast(s, 'Sprint');
          await pend(s, '2c');
          s.is(await field(s, s.a, 'edV'), 2, 'SPEED 7+');
          s.ok(await ployNo(s, 0, 'Leap'), 'Leap after the Sprint');
          const w = await left(s, s.b);
          await abt(s, 'edrt');
          await who(s, s.b);
          await s.run('d3', 3);
          s.is(await left(s, s.b), w - 3, 'wounds after Ride Them Down, D3');
          await s.run('end');
          await go(s, s.a);
          await s.run('end');
          s.is(await field(s, s.a, 'edV'), 0, 'SPEED after an activation without a Sprint');
        }],
        ['dragons.drakolithe', 'Preternatural Evasion: SPEED by the distance after Charge, Fall Back or Reposition. Beast: no Shoot, mission actions only while the Leystalker is in play', async s => {
          await meet(s, 'eddr');
          await go(s, s.a);
          s.is([!!(await why(s, 'sht')), await why(s, 'mis')], [true, ''], 'Shoot, mission action');
          await s.run('act', 'rep', 0, 0);
          s.ok(/Preternatural Evasion/.test(await text(s)), 'no question about the distance');
          await pend(s, '2');
          s.is(await field(s, s.a, 'edV'), 2, 'SPEED 7+');
          await s.run('end');
          await s.run('put', await own(s, 'edle'), { w: 0 });
          await go(s, s.a);
          s.ok(await why(s, 'mis'), 'a mission action without the Leystalker');
        }],
        ['dragons.song', 'Song of Renewal: 2D3 wounds for one or D3 for everyone, once per Turning Point. Spirit Stones: 1CP for an incapacitated rider', async s => {
          await meet(s, 'edst', { equip: [['Spirit Stones']] });
          const c = await own(s, 'edcl');
          await s.run('put', c, { w: 5, one: in0 });
          await go(s, s.a);
          await cast(s, 'Song of Renewal', c);
          await s.run('d3', 4);
          s.is(await left(s, c), 9, 'wounds after 2D3 = 4');
          s.ok((await why(s, 'unique:Song of Renewal: everyone')) !== '', 'a second Song in this Turning Point');
          await s.run('end');
          const n = (await st(s)).cp[0];
          await s.run('put', c, { w: 1 });
          await kill(s, c);
          s.is((await st(s)).cp[0], n + 1, 'CP');
        }],
        ['dragons.upgrades', 'Clanblade, Leystalker and Stonesinger Upgrades: up to two of five each; Wails of the World, Cleansing of the Pale Moon, Wind’s Grace once per Turning Point', async s => {
          await meet(s, 'edst', { put: [{ one: in0, cfg: { edst0: 'Wails of the World', edst1: 'Wind’s Grace' } }] });
          await go(s, s.a);
          const l = await acts(s);
          s.is([!!l['unique:Wails of the World'], !!l['unique:Wind’s Grace'], !!l['unique:Cleansing of the Pale Moon']], [true, true, false], 'unique actions of the two upgrades');
          const c = await own(s, 'edcl');
          await s.run('put', c, { one: { away: '', edV: 1 } });
          await cast(s, 'Wind’s Grace', c);
          s.ok(/SPEED one level higher/.test(await text(s)), 'SPEED one level higher');
          const m = (await s.op(s.b)).move;
          await s.run('act', 'unique:Wails of the World', 0, 0);
          await who(s, s.b);
          await s.run('d3', 4);
          s.is((await s.op(s.b)).move, m - 2, 'Move after Wails of the World');
          s.ok((await why(s, 'unique:Wind’s Grace')) !== '', 'Wind’s Grace a second time');
        }],
        ['dragons.aimed', 'Aimed: the stationary profile only without a move of more than 3". Dragonscale Mesh: one normal save becomes critical, once per Turning Point. Feral Hunger: re-rolls against a wounded enemy operative', async s => {
          await meet(s, 'edle', { equip: [['Dragonscale Mesh']] });
          await s.run('cp', [6, 6]);
          await go(s, s.a);
          await cast(s, 'Sprint');
          await pend(s, '2n');
          await s.run('act', 'sht', 1, 0);
          const w = (await s.run('controls', '.', '#step')).filter(x => x.act === 'd-wp' && !x.off).map(x => x.text).join('|');
          s.ok(/mobile/.test(w) && !/stationary/.test(w), 'weapons after a Sprint of more than 3": ' + w);
          await s.run('press', '#step [data-a=at-cancel]');
          await s.run('end');
          await go(s, s.b);
          await aim(s, 'Bolt rifle', 'sht', s.a);
          await roll(s, [4, 4, 4, 4]);
          await s.run('dice', [4, 4, 1]);
          for (let i = 0; i < 4 && !/Dragonscale Mesh\?/.test(await text(s)); i++) await s.run('next');
          await btn(s, 'eddm');
          await through(s);
          await s.run('end');
          await s.run('put', s.b, { w: 7 });
          await go(s, s.a);
          await aim(s, DF, 'fgt');
          await roll(s, [1, 1, 1, 1, 1, 1]);
          s.is(await ployNo(s, 0, 'Feral Hunger'), '', 'Feral Hunger against a wounded enemy operative');
        }],
      ];
    },
  };
};

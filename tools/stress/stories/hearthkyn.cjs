/* Stories about the Hearthkyn Salvagers (parts/teams.cjs) */
const AoD = 'angel-of-death',
  HS = 'hearthkyn-salvager';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, through, roll, shoot, cast, go, kill, pend, who, done, stop } = require('../tale.cjs')(H);
  return [
    ['hearthkyn.grudge', 'Grudge: who incapacitates one of them gains a token. Eye of the Ancestors: one enemy operative, up to two with three losses. Worth It: free mission action before it is removed', async s => {
      await s.meet([HS, 'hswa'], [AoD, 'iw'], { with: ['hsmd', 'hslu'], put: [{ w: 1 }], active: 1 });
      await s.run('cp', [6, 6]);
      await kill(s, s.a);
      await done(s); // no Medic!
      s.is(await s.run('ploy', 0, 'Worth It'), '', 'Worth It');
      s.is((await st(s)).act.id, s.a, 'who acts');
      const l = await acts(s);
      s.is([!!l.sht[2], !!l.rep[2]], [true, true], 'Shoot and Reposition impossible');
      await stop(s);
      s.is([(await st(s)).act.id, (await s.op(s.b)).tok.hsgt], [s.b, 1], 'the enemy goes on, Grudge tokens');
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=hsey]');
      await pend(s, s.b);
      s.is([(await s.op(s.b)).tok.hsgt, await has(s, 'pend')], [2, false], 'tokens after Eye of the Ancestors, a second operative');
    }],
    ['hearthkyn.dozr', 'Knux Smash: D3+1 damage, −1 APL with a 3, then a free Charge even after a Charge; not without an enemy operative in control range', async s => {
      await s.meet([HS, 'hsdo'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.ok((await s.run('range')).far['unique:Knux Smash'], 'possible without an enemy operative');
      await s.run('act', 'chg', 0, 0);
      const w = (await s.op(s.b)).w;
      await s.run('act', 'unique:Knux Smash', 0, 1);
      await s.run('target', s.b);
      await s.run('d3', 3);
      s.is([(await s.op(s.b)).w, (await s.op(s.b)).aplNow], [w - 4, 2], 'wounds and APL after a 3');
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=hskc]');
      s.is((await st(s)).act.ap, 2, 'AP after the free Charge');
    }],
    ['hearthkyn.medic', 'Medic! and Medikit: 1 wound, −1 APL for both, no Medikit for it in this Turning Point', async s => {
      await s.meet([HS, 'hswa'], [AoD, 'iw'], { with: ['hsmd', 'hslu'], put: [{ w: 1 }], active: 1 });
      const m = await own(s, 'hsmd');
      await kill(s, s.a);
      await pend(s, m).catch(() => btn(s, 'pend'));
      s.is([(await s.op(s.a)).dead, (await s.op(s.a)).w, (await s.op(s.a)).aplNow, (await s.op(m)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
      await s.run('end');
      const x = await own(s, 'hslu');
      await s.run('put', x, { w: 2 });
      await go(s, m);
      await s.run('act', 'unique:Medikit', 0, 0);
      s.ok(!(await s.run('targets')).includes(s.a), 'offered for the one that was saved');
      await s.run('target', x);
      for (let i = 0; i < 2 && (await s.run('asks')).length; i++) await s.run('d3', 2);
      s.ok((await s.op(x)).w > 3, 'no wounds regained');
    }],
    ['hearthkyn.grenade', 'Vâyr-3 Utility Grenade: 1 more AP for Pick Up Marker near it, removed after D3 activations of the next Turning Point', async s => {
      await s.meet([HS, 'hsgr'], [AoD, 'iw'], { active: 0 });
      await cast(s, 'Vâyr-3 Utility Grenade');
      s.is(await s.run('markers', 0), ['Utility Grenade Marker 1'], 'marker');
      await s.run('end');
      await go(s, s.b);
      const c = (await acts(s)).pick[1];
      await btn(s, 'hsut');
      s.is((await acts(s)).pick[1], c + 1, 'AP of Pick Up Marker');
      await s.run('end');
      await s.run('go', 'fire', 2, { skip: 1 });
      const n = (await st(s)).ops.flat();
      s.is((await s.run('markers', 0)).length, 1, 'at the start of the next Turning Point');
      for (let i = 0; i < 3; i++) {
        await s.run('activate', n[i].id, 'Engage');
        await s.run('end');
      }
      s.is((await s.run('markers', 0)).length, 0, 'after three activations');
    }],
    ['hearthkyn.beam', 'Beam: D3 damage for others along the line for each critical success', async s => {
      await s.meet([HS, 'hsgu'], [AoD, 'iw'], { active: 0, put: [{ lo: ['EtaCarn plasma beamer'] }] });
      const x = (await st(s)).ops[1].find(o => o.id !== s.b);
      await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'EtaCarn plasma beamer', a: [6, 6, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
      await who(s, x.id);
      await s.run('d3', 5);
      s.is((await s.op(x.id)).w, x.w - 5, 'wounds after 2D3 = 5');
      await done(s);
      await s.run('end');
      await go(s, s.a);
      await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'EtaCarn plasma beamer', a: [4, 4, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
      s.is(await has(s, 'pend'), false, 'without a critical success');
    }],
    ['hearthkyn.kinlynk', 'Signal: +1 APL. System Jam: not activated until all others without a token are expended', async s => {
      await s.meet([HS, 'hski'], [AoD, 'iw'], { active: 0, with: ['hswa'] });
      const w = await own(s, 'hswa');
      await cast(s, 'Signal', w);
      s.is((await s.op(w)).aplNow, 3, 'APL');
      await cast(s, 'System Jam', s.b);
      await s.run('end');
      s.ok(!(await s.run('offered')).includes(s.b), 'offered with the token');
      await s.run('expend', 1, s.b);
      await s.run('turn', 1);
      s.ok((await s.run('offered')).includes(s.b), 'not offered as the last one');
      await go(s, s.b);
      s.is((await s.op(s.b)).tok.hsja, undefined, 'token after it was activated');
    }],
    ['hearthkyn.kognitaar', 'Tactician: Attack or Defence marker until the next Ready step. Accelerated Appraisal: replaces it', async s => {
      await s.meet([HS, 'hsko'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=hstc][data-v=a]');
      s.is(await s.run('markers', 0), ['Attack Marker'], 'after the gambit');
      await s.run('go', 'fire', 2, {});
      await go(s, s.a);
      await cast(s, 'Accelerated Appraisal');
      await btn(s, 'hsmk', '[data-v=d]');
      s.is(await s.run('markers', 0), ['Defence Marker'], 'after the action');
      await s.run('end');
      await s.run('go', 'gambit', 3, { skip: 1 });
      s.is(await s.run('markers', 0), [], 'in the next Turning Point');
    }],
    ['hearthkyn.lugger', 'Well Supplied: 1CP in the first Turning Point and one more option of equipment. I\'ve Got It and Excavation Tools: cheaper mission actions and Pick Up Marker', async s => {
      const eq = [['Plasma Knives', 'Excavation Tools', 'Climbing Rigs', 'Writ of Claim', 'ammo']];
      await s.meet([HS, 'hslu'], [AoD, 'iw'], { equip: eq, with: ['hswa'] });
      const cp = (await st(s)).cp;
      s.is(cp[0] - cp[1] >= 1, true, 'CP');
      await go(s, s.a);
      s.is((await acts(s)).pick[1], 0, 'AP of Pick Up Marker');
      await s.run('end');
      const w = await own(s, 'hswa');
      await go(s, w);
      s.is((await acts(s)).pick[1], 0, 'AP of Pick Up Marker for the Warrior');
    }],
    ['hearthkyn.watching', 'The Ancestors Are Watching: a free Shoot or a free Fight action, only one of them, the same action not twice', async s => {
      await s.meet([HS, 'hsth'], [AoD, 'iw'], { active: 0 });
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'The Ancestors Are Watching'), '', 'the ploy');
      s.is([(await acts(s)).sht[1], (await acts(s)).fgt[1]], [0, 0], 'AP of Shoot and Fight');
      await aim(s, 'Bolt revolver');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.is([(await st(s)).act.ap, (await acts(s)).fgt[1], !!(await acts(s)).sht[2]], [0, 1, true], 'AP spent, AP of Fight now, a second Shoot impossible');
    }],
    ['hearthkyn.writ', 'Writ of Claim: re-roll of the roll-off for the initiative, once per battle', async s => {
      await s.meet([HS, 'hsth'], [AoD, 'iw'], { equip: [['Writ of Claim']] });
      for (const tp of [2, 3]) {
        await s.run('go', 'init', tp, { skip: 1 });
        await s.run('press', '#step [data-a=ro-roll]');
        s.is(await s.run('writ'), tp === 2, 'offered in Turning Point ' + tp);
      }
    }],
    ['hearthkyn.lokatr', 'Spot and Pan Spectral Scan: tokens, marker, gone when it is activated again', async s => {
      await s.meet([HS, 'hslo'], [AoD, 'iw'], { active: 0 });
      await cast(s, 'Spot', s.b);
      await cast(s, 'Pan Spectral Scan');
      s.is([(await s.op(s.b)).tok.hsst, await s.run('markers', 0)], [1, ['Pan Spectral Scan Marker']], 'token and marker');
      await s.run('go', 'fire', 2, { skip: 1 });
      s.is([(await s.op(s.b)).tok.hsst, (await s.run('markers', 0)).length], [undefined, 1], 'in the next Turning Point');
      await go(s, s.a);
      s.is((await s.run('markers', 0)).length, 0, 'after it was activated');
    }],
    ['hearthkyn.acquire', 'Engage to Acquire: after the roll, any attack dice can be re-rolled', async s => {
      await s.meet([HS, 'hswa'], [AoD, 'iw'], { with: ['hsmd', 'hslu'], active: 0 });
      await s.run('cp', [6, 6]);
      await aim(s, 'Autoch-pattern bolter');
      await roll(s, [1, 1, 1, 5]);
      const cp = (await st(s)).cp[0];
      await s.run('press', '#step [data-a=d-rrs][data-g=a][data-k=hsea]');
      await s.run('dice', [6, 6, 6]);
      await s.run('press', '#step [data-a=d-rrgo]');
      s.is(await s.run('rolled', 'a'), [[0, false, true], [6, true, false], [6, true, false], [6, true, false]], 're-roll of all fails');
      s.is((await st(s)).cp[0], cp - 1, 'CP');
      await through(s);
    }],
    ['hearthkyn.sturdy', 'Sturdy: the critical successes of the attacker become normal ones', async s => {
      await s.meet([HS, 'hswa'], [AoD, 'iw'], { with: ['hsmd', 'hslu'], active: 1 });
      await s.run('cp', [6, 6]);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await roll(s, [6, 6, 1, 1]);
      s.is(await s.run('ploy', 0, 'Sturdy'), '', 'the ploy');
      s.ok(/critical successes → normal/.test(await text(s)), 'still critical: ' + (await text(s)).slice(0, 600));
    }],
  ];
};

/* Stories about the Wyrmblade (parts/teams.cjs) */
const AoD = 'angel-of-death',
  WY = 'wyrmblade';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, through, roll, shoot, cast, go, kill, pend, who, done, stop } = require('../tale.cjs')(H);
  const ord = (s, id, o) => s.run('put', id, { order: o });
  return [
    ['wyrmblade.hiding', 'Familiar Territory: a third in hiding, emerging counts as Reposition with an order of choice, Cult Ambush for it; still in hiding after the second Turning Point = incapacitated', async s => {
      const f = '[data-a="f:wyhi"][data-s="0"]:not(.on)';
      await s.meet([WY, 'wyle'], [AoD, 'iw'], { start: { tap: [f, f] } });
      const l = (await st(s)).ops[0].filter(o => o.away).map(o => o.id);
      s.is(l.length, 2, 'operatives in hiding');
      await s.run('activate', l[0]);
      s.is(await has(s, 'wyst'), true, 'can stay in hiding');
      await btn(s, 'wyem', '[data-v=E]');
      s.is([(await s.op(l[0])).away, (await s.op(l[0])).order, (await st(s)).act.ap], ['', 'Engage', 1], 'after emerging');
      s.is([!!(await acts(s)).rep[2], !!(await acts(s)).chg[2]], [true, true], 'Reposition or Charge after emerging');
      await aim(s, 'Autogun').catch(() => aim(s, null));
      s.ok(/Ceaseless/.test(await text(s)), 'no Ceaseless from Cult Ambush');
      await s.run('press', '#step [data-a=at-cancel]');
      await s.run('end');
      await s.run('activate', l[1]);
      await btn(s, 'wyst');
      s.is([(await s.op(l[1])).away !== '', (await s.op(l[1])).ready], [true, false], 'stayed in hiding, ready');
      await s.run('go', 'init', 3, { skip: 1 });
      s.is((await s.op(l[1])).dead, true, 'incapacitated after the second Turning Point');
    }],
    ['wyrmblade.slink', 'Slink into Darkness: Conceal at the end of the activation, once per battle for each. Shadow Vector: 0CP once per Turning Point', async s => {
      await s.meet([WY, 'wyle'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      await go(s, s.a);
      s.ok(await s.run('ploy', 0, 'Slink into Darkness', 'Shadow Vector'), 'before it has done something');
      await s.run('act', 'rep', 0, 0);
      s.is(await s.run('ploy', 0, 'Slink into Darkness', 'Shadow Vector'), '', 'with Shadow Vector');
      s.is([(await st(s)).cp[0], (await s.op(s.a)).order], [6, 'Engage'], 'CP, order before the end');
      s.ok((await acts(s)).dash[2], 'another action possible');
      await s.run('end');
      s.is((await s.op(s.a)).order, 'Conceal', 'order after the activation');
      s.ok(/Shadow Vector/.test((await st(s)).log.join()) || (await s.op(s.a)).used.includes('wysv'), 'Shadow Vector is not marked as used');
      await s.run('go', 'fire', 2, { skip: 1 });
      await go(s, s.a);
      await s.run('act', 'rep', 0, 0);
      s.ok(await s.run('ploy', 0, 'Slink into Darkness'), 'a second time for the same operative');
    }],
    ['wyrmblade.ambush', 'Cult Ambush after a change from Conceal to Engage. Coiled Serpent: a normal success becomes critical, only for the first attack. Expert Gunslinger: two Shoot actions. Heroic Inspiration: Severe', async s => {
      await s.meet([WY, 'wyke'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      await s.run('cp', [6, 6]);
      await go(s, s.a, 'Engage');
      await aim(s, 'Liberator autostubs (short range)');
      await roll(s, [4, 4, 1, 1, 1]);
      s.is(await s.run('count', '#step [data-a=d-rrs][data-k=cea]'), 1, 'Ceaseless');
      s.is(await s.run('ploy', 0, 'Coiled Serpent'), '', 'Coiled Serpent');
      s.ok(/Coiled Serpent/.test(await text(s)) && /2 critical/.test(await text(s)), 'one critical success, and a second one by Rending: ' + (await text(s)).slice(300, 900));
      await s.run('dice', [1, 1, 1]);
      await through(s);
      s.is((await acts(s)).sht[2], '', 'a second Shoot action');
      await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Liberator autostubs (short range)', a: [6, 6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      s.is((await s.op(s.b)).dead, true, 'target incapacitated');
      const n = await own(s, 'wywa');
      await s.run('end');
      await go(s, n);
      const t = (await st(s)).ops[1].find(o => !o.dead).id;
      await aim(s, null, 'sht', t);
      s.ok(/Heroic Inspiration/.test(await text(s)), 'Heroic Inspiration is not asked');
    }],
    ['wyrmblade.locus', 'Expert Swordsman: free Charge after a Fight action, a second Fight, a Dash still possible. Bladed Stance. Quicksilver Strike: interrupts after a move, once per Turning Point', async s => {
      await s.meet([WY, 'wylo'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'fgt', 0, 1);
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=wyes]');
      s.is([(await st(s)).act.ap, (await acts(s)).fgt[2], (await acts(s)).dash[2]], [1, '', ''], 'AP, a second Fight, a Dash');
      await s.run('end');
      await go(s, s.b);
      s.is(await has(s, 'abt', '[data-k=wyqs]'), false, 'before a move');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'abt', '[data-k=wyqs]');
      s.is((await st(s)).act.id, s.a, 'who acts');
      s.is(Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k, x]) => [k, x[1]]), [['chg', 1]], 'possible actions');
      await s.run('act', 'chg', 0, 0);
      if ((await st(s)).act.id === s.a) await stop(s);
      s.is((await st(s)).act.id, s.b, 'the enemy goes on');
      await s.run('act', 'dash', 0, 0).catch(() => 0);
      s.is(await has(s, 'abt', '[data-k=wyqs]'), false, 'a second time');
    }],
    ['wyrmblade.talon', 'Creeping Shadow: Charge with a Conceal order, free Dash after a Fight. Assassinate: 2AP, Charge and Fight against one operative. Familiar\'s Soulsight', async s => {
      await s.meet([WY, 'wyst'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      await go(s, s.a, 'Conceal');
      s.is((await acts(s)).chg[2], '', 'Charge with a Conceal order');
      await cast(s, "Familiar's Soulsight", s.b);
      s.is((await s.op(s.b)).tok.wyso, 1, 'Soulsight token');
      await s.run('act', 'unique:Assassinate', 1, 0);
      await s.run('target', s.b);
      s.is((await st(s)).act.ap, 3, 'AP');
      s.is(await s.run('aims'), [s.b], 'targets');
      s.ok(/Brutal/.test(await text(s)) && /Balanced/.test(await text(s)), 'no Balanced and Brutal');
      await s.run('dice', [1, 1, 1, 1, 1, 1, 1, 1, 1]);
      await through(s);
      await s.run('press', '#step [data-a=d-fend]');
      await s.run('press', '#step [data-a=d-fapply]');
      await btn(s, 'abt', '[data-k=wycd]');
      s.is([(await st(s)).act.done.includes('dash'), (await st(s)).act.ap], [true, 3], 'free Dash, AP');
    }],
    ['wyrmblade.sniper', 'Target Vulnerability: Lethal 5+ for the stationary profile. Soulsight for the Sniper: Saturate, not obscured', async s => {
      await s.meet([WY, 'wysn'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Target Vulnerability');
      await cast(s, "Familiar's Soulsight", s.b);
      await aim(s, 'Sanctus sniper rifle (stationary)');
      const t = await text(s);
      s.is([/Critical on 5\+Defence/.test(t), /no cover save|Soulsight/.test(t)], [true, true], 'Lethal 5+ and Saturate');
    }],
    ['wyrmblade.loyalty', 'Unquestioning Loyalty: a Neophyte takes the attack for a Cult Agent, not the Leader and no other Agent', async s => {
      await s.meet([WY, 'wyke'], [AoD, 'iw'], { active: 1 });
      await s.run('cp', [6, 6]);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('next');
      s.is(await s.run('ploy', 0, 'Unquestioning Loyalty'), '', 'the ploy');
      const w = await own(s, 'wywa'),
        l = await s.run('aims');
      s.is([l.includes(w), l.includes(s.a), l.includes(await own(s, 'wyle'))], [true, false, false], 'who can take it: Warrior, Kelermorph, Leader');
      await s.run('pickTarget', w);
      await s.run('dice', [6, 6, 6, 6]);
      for (let i = 0; i < 4 && !(await s.run('rolled', 'a')).length; i++) await s.run('next');
      await s.run('dice', [1, 1, 1]);
      await through(s);
      s.is([(await s.op(w)).dead, (await s.op(s.a)).w], [true, 9], 'Warrior incapacitated, wounds of the Kelermorph');
    }],
    ['wyrmblade.oppressors', 'Overthrow the Oppressors: free Shoot or mission action before a ready Neophyte is removed, once per Turning Point. A Plan Generations in the Making: free mission action', async s => {
      await s.meet([WY, 'wyic'], [AoD, 'iw'], { active: 1, with: ['wywa', 'wywa'] });
      await s.run('cp', [6, 6]);
      const w = await own(s, 'wywa'),
        v = await own(s, 'wywa', 1);
      await kill(s, w);
      await pend(s, 1).catch(() => btn(s, 'pend'));
      s.is((await st(s)).act.id, w, 'who acts');
      await s.run('tapOrder', 'Engage');
      const l = await acts(s);
      s.is([!!l.rep[2], !!l.fgt[2], (await s.run('range')).far.sht || ''], [true, true, ''], 'Reposition, Fight, Shoot');
      await stop(s);
      s.is([(await st(s)).act.id, (await s.op(s.a)).used.includes('wyov')], [s.b, true], 'the enemy goes on, used');
      await kill(s, v);
      s.is(await s.run('ploy', 0, 'A Plan Generations in the Making'), '', 'the ploy');
      s.is((await st(s)).act.id, v, 'who acts with the ploy');
      await s.run('tapOrder', 'Engage');
      s.ok((await acts(s)).sht[2], 'Shoot with the ploy');
      await stop(s);
      s.is([(await st(s)).act.id, (await s.op(v)).dead], [s.b, true], 'afterwards');
    }],
    ['wyrmblade.traps', 'Explosive Traps: two Mines, not for the own operatives, not together with the universal Mines', async s => {
      await s.meet([WY, 'wywa'], [AoD, 'iw'], { equip: [['Explosive Traps']], active: 0 });
      s.is(await s.run('markers', 0), ['Explosive Traps 1', 'Explosive Traps 2'], 'markers');
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      s.is(await has(s, 'abt', '[data-k=wytp]'), false, 'asked for an own operative');
      await s.run('end');
      await go(s, s.b);
      await s.run('act', 'rep', 0, 0);
      const w = (await s.op(s.b)).w;
      await btn(s, 'abt', '[data-k=wytp][data-v="2"]');
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, await s.run('markers', 0)], [w - 5, ['Explosive Traps 1']], 'wounds after a 2, markers left');
    }],
    ['wyrmblade.divert', 'Divert and Disappear: up to three operatives, a Cult Agent counts as two; free Dash, Charge or Fall Back with −1 APL', async s => {
      await s.meet([WY, 'wylo'], [AoD, 'iw'], {});
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Divert and Disappear'), '', 'the ploy');
      await pend(s, s.a);
      await pend(s, 'Cfb');
      s.is([(await s.op(s.a)).order, (await s.op(s.a)).aplNow], ['Conceal', 2], 'order and APL of the Locus');
      const w = await own(s, 'wywa');
      await pend(s, w);
      await pend(s, 'Edash');
      s.is([(await s.op(w)).order, await has(s, 'pend')], ['Engage', false], 'order of the Warrior, somebody left');
    }],
    ['wyrmblade.strategy', 'The Day Is at Hand: Rending, or +1 Atk. Crossfire: Accurate 1 after another operative has shot it. One with the Shadows', async s => {
      await s.meet([WY, 'wywa'], [AoD, 'iw'], { with: ['wywa'], ploys: [['The Day Is at Hand', 'Crossfire', 'One with the Shadows'], []], put: [{ order: 'Conceal' }], start: { ploys: [['The Day Is at Hand', 'Crossfire', 'One with the Shadows'], []] } });
      await go(s, s.a, 'Engage');
      await aim(s, null);
      const t = await text(s);
      s.is([/The Day Is at Hand/.test(t), /Accurate 1 Weapon rule|\d auto/.test(t)], [true, false], 'The Day Is at Hand, Crossfire with the first shot');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('end');
      const v = await own(s, 'wywa', 1);
      await go(s, v);
      await aim(s, null);
      s.ok(/Accurate 1/.test(await text(s)), 'no Accurate 1 for the second one');
      await s.run('press', '#step [data-a=at-cancel]');
      await s.run('end');
      await ord(s, s.a, 'Conceal');
      await go(s, s.b);
      await s.run('aim', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', c: { cover: 'none' } });
      s.ok(await s.run('says', 'One with the Shadows'), 'One with the Shadows is not asked');
    }],
    ['wyrmblade.group', 'Group Activation: a second ready Warrior before the opponent, not a third', async s => {
      await s.meet([WY, 'wywa'], [AoD, 'iw'], { with: ['wywa', 'wyle'] });
      await go(s, s.a);
      await s.run('finish');
      const l = await s.run('offered'),
        v = await own(s, 'wywa', 1);
      s.is([(await st(s)).turn, l.includes(v), l.includes(await own(s, 'wyle'))], [0, true, false], 'who is next');
      await s.run('press', `#step [data-a=act][data-id="${v}"]`);
      await s.run('tapOrder', 'Engage');
      await s.run('finish');
      s.is((await st(s)).turn, 1, 'after the second one');
    }],
  ];
};

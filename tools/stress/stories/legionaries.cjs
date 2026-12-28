/* Stories about the Legionaries (parts/teams.cjs) */
const AoD = 'angel-of-death',
  LG = 'legionary';
const mk = m => ({ x: { mk: m } });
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
    WIN = [6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1, 1];
  return [
    ['legionary.marks', 'Marks of Chaos: Slaanesh +1" Move; Astartes: counteracts with a Conceal order, two Shoot actions, one of them with a bolt weapon', async s => {
      await s.meet([LG, 'lgas'], [AoD, 'iw'], { active: 0, put: [mk('Slaanesh')] });
      s.is((await s.op(s.a)).move, 7, 'Move with the mark of Slaanesh');
      await s.run('near', 0);
      await aim(s, 'Plasma pistol (standard)');
      await through(s);
      s.is((await s.run('actions')).sht[2], '', 'second Shoot action');
      await s.meet([LG, 'lggu'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
    }],
    ['legionary.champion', 'In the Eyes of the Gods: +1 APL in the activation in which it incapacitates an enemy operative', async s => {
      await s.meet([LG, 'lgas'], [AoD, 'iw'], { active: 0, put: [{}, { w: 3 }] });
      await aim(s, 'Power weapon', 'fgt');
      await fight(s, WIN);
      s.is([(await s.op(s.b)).dead, (await s.op(s.a)).aplNow], [true, 4], 'incapacitated, APL');
      await s.run('end');
      s.is((await s.op(s.a)).aplNow, 3, 'APL afterwards');
    }],
    ['legionary.chosen', 'Soul Gorge: up to D3+1 wounds after a kill in a fight. Daemonic Aura: D6 of 3+ forbids Fall Back in this activation', async s => {
      await s.meet([LG, 'lgch'], [AoD, 'iw'], { active: 0, put: [{ w: 5 }, { w: 3 }] });
      await aim(s, 'Daemon blade', 'fgt');
      await fight(s, WIN);
      const w = (await s.op(s.a)).w;
      await s.run('d3', 2);
      s.is((await s.op(s.a)).w, w + 3, 'wounds after Soul Gorge');
      await s.meet([LG, 'lgch'], [AoD, 'iw'], { active: 1 });
      await s.run('near', 1);
      await btn(s, 'abt', '[data-k=lgaur]');
      await s.run('press', '#step [data-a="f:abt"][data-k=lgaur][data-r="3"]');
      s.is((await s.run('actions')).fb[2], 'Daemonic Aura', 'Fall Back');
      s.is((await s.run('state')).act.ap, 0, 'AP spent');
    }],
    ['legionary.anointed', 'Unleash Daemon: once, when activated; for the battle no Pick Up Marker and mission actions', async s => {
      await s.meet([LG, 'lgan'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.is((await s.run('actions')).pick[2], '', 'Pick Up Marker before');
      await btn(s, 'abt', '[data-k=lgud]');
      s.is([(await s.run('actions')).pick[2], (await s.op(s.a)).tok.lgud], ['Unleash Daemon', 1], 'Pick Up Marker, token');
      s.is(await has(s, 'abt', '[data-k=lgud]'), false, 'a second time');
    }],
    ['legionary.acolyte', 'Siphon Life: 1 wound per normal dice with damage, D3 for a critical one, once per Turning Point', async s => {
      await s.meet([LG, 'lgba'], [AoD, 'iw'], { active: 0, put: [{ w: 9 }] });
      await s.run('near', 0);
      await aim(s, 'Life siphon');
      await s.run('dice', [6, 5, 1, 1, 1]);
      await s.run('next');
      await s.run('dice', [1, 1, 1, 1]);
      await through(s);
      s.ok(/regains 1 \+ D3 lost wounds/.test(await text(s)), 'Siphon Life is not asked');
      await btn(s, 'pend', `[data-v="${s.a}"]`);
      await s.run('d3', 2);
      s.is([(await s.op(s.a)).w, (await s.op(s.a)).used], [12, ['lgsip']], 'wounds, used up');
      await s.run('put', s.b, { w: 14 });
      await aim(s, 'Fell dagger', 'fgt');
      await fight(s, WIN);
      s.ok(!/Siphon Life/.test((await text(s)).slice(0, 400)), 'asked a second time');
    }],
    ['legionary.butcher', 'Devastating Onslaught: asked at the end of each enemy activation, free Charge action also with a Conceal order', async s => {
      await s.meet([LG, 'lgbu'], [AoD, 'iw'], { active: 1, put: [{ order: 'Conceal' }] });
      await s.run('press', '#step [data-a=endact]');
      await s.run('press', '#step .box [data-a=endact]');
      s.ok(/Devastating Onslaught/.test(await text(s)), 'not asked');
      await btn(s, 'pend');
      s.is((await s.op(s.a)).order, 'Engage', 'order');
      await s.run('press', '#step [data-a=endact]');
      await s.run('press', '#step .box [data-a=endact]');
      s.is((await s.run('state')).act, null, 'the activation is over');
    }],
    ['legionary.icon', 'Favoured of the Dark Gods: in the Ready step 1CP for an objective marker that is not tainted yet', async s => {
      await s.meet([LG, 'lgic'], [AoD, 'iw'], {});
      await s.run('go', 'ready', 2, { skip: 1 });
      const cp = (await s.run('state')).cp[0],
        k = '#step [data-a="o:rd"][data-k=lgfa0]';
      await s.run('press', k + '[data-v="1"]');
      s.is((await s.run('state')).cp[0], cp + 1, 'CP');
      await s.run('go', 'ready', 3, { skip: 1 });
      s.is([await s.run('count', k + '[data-v="1"]'), await s.run('count', k + '[data-v="0"]')], [0, 1], 'the tainted marker, another one');
    }],
    ['legionary.shrive', 'Grisly Mark: 2AP, once per battle; within 3" Pick Up Marker costs an enemy 1 AP more. Horrifying Dismemberment: another enemy operative APL −1', async s => {
      await s.meet([LG, 'lgsh'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'unique:Grisly Mark', 0, 0);
      s.is([(await s.run('state')).act.ap, (await s.run('markers', 0)).includes('Grisly Marker')], [2, true], 'AP spent, marker');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('near', 0);
      const c = (await s.run('actions')).pick[1];
      await btn(s, 'lggr');
      s.is((await s.run('actions')).pick[1], c + 1, 'AP of Pick Up Marker');
      await s.meet([LG, 'lgsh'], [AoD, 'iw'], { active: 0, put: [{}, { w: 3 }] });
      await aim(s, 'Flensing blades', 'fgt');
      await fight(s, WIN);
      const x = await s.run('idOf', 1, 'aiw');
      await btn(s, 'pend', `[data-id="${x}"]`);
      s.is((await s.op(x)).aplNow, 2, 'APL of the other operative');
    }],
    ['legionary.warrior', 'Infernal Pact: once per battle another Mark of Chaos', async s => {
      await s.meet([LG, 'lgwa'], [AoD, 'iw'], { active: 0, put: [mk('Undivided')] });
      await s.run('near', 0);
      s.is(await has(s, 'abt', '[data-k=lgpac][data-v=Undivided]'), false, 'the mark it has');
      await btn(s, 'abt', '[data-k=lgpac][data-v=Slaanesh]');
      s.is((await s.op(s.a)).move, 7, 'Move');
      s.is(await has(s, 'abt', '[data-k=lgpac]'), false, 'a second time');
    }],
    ['legionary.ploys', 'Mutability and Change: +1 APL, no action twice. Sickening Captivation: an enemy operative APL −1', async s => {
      await s.meet([LG, 'lggu'], [AoD, 'iw'], { active: 0, put: [mk('Tzeentch')] });
      await s.run('cp', [6, 6]);
      s.ok(await s.run('ployState', 0, 'Sickening Captivation').then(x => x.why), 'Sickening Captivation without Slaanesh');
      s.is(await s.run('ploy', 0, 'Mutability and Change'), '', 'Mutability and Change');
      s.is((await s.op(s.a)).aplNow, 4, 'APL');
      await s.run('near', 0);
      await aim(s, 'Bolt pistol');
      await through(s);
      s.ok((await s.run('actions')).sht[2], 'a second Shoot action');
      await s.meet([LG, 'lggu'], [AoD, 'iw'], { active: 0, put: [mk('Slaanesh')] });
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Sickening Captivation'), '', 'Sickening Captivation');
      await btn(s, 'pend', `[data-v="${s.b}"]`);
      s.is((await s.op(s.b)).aplNow, 2, 'APL of the enemy operative');
    }],
    ['legionary.blood', 'Unending Bloodshed: a Khorne operative strikes once before it is removed', async s => {
      await s.meet([LG, 'lggu'], [AoD, 'iw'], { active: 1, put: [Object.assign({ w: 3 }, mk('Khorne'))] });
      await s.run('cp', [6, 6]);
      await aim(s, '', 'fgt', s.a);
      await s.run('dice', Array(60).fill(6));
      const w = (await s.op(s.b)).w;
      let used = 0;
      for (let i = 0; i < 40; i++) {
        if (!used && (await s.run('reactions')).some(x => x[1] === 'Unending Bloodshed')) used = (await s.run('ploy', 0, 'Unending Bloodshed')) === '' ? 1 : 2;
        else if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) {
          await s.run('press', '#step [data-a=d-fapply]');
          break;
        } else if (!(await s.run('next'))) break;
      }
      s.is([used, (await s.op(s.a)).dead, (await s.op(s.b)).w], [1, true, w - 4], 'ploy used, incapacitated, wounds of the enemy operative');
    }],
    ['legionary.gambits', 'Warded Armour: Save 2+ until the Ready step. Chaos Talismans: a mark is selected; two fails: one becomes a success for D3 damage', async s => {
      await s.meet([LG, 'lggu'], [AoD, 'iw'], { equip: [['Warded Armour', 'Chaos Talismans']], put: [mk('Tzeentch')] });
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=lgwar][data-v="${s.a}"]`);
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=lgtal][data-v=Tzeentch]');
      await s.run('go', 'fire', 2, { skip: 1 });
      s.is((await s.op(s.a)).tok.lgwa, 1, 'Warded Armour');
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      const w = (await s.op(s.a)).w;
      await aim(s, 'Bolt pistol');
      await s.run('dice', [1, 1, 5, 5, 1, 1, 1]);
      for (let i = 0; i < 6 && !(await s.run('count', '#step [data-a=d-eq][data-k=seal]')); i++) await s.run('next');
      await s.run('press', '#step [data-a=d-eq][data-k=seal]');
      s.is((await s.op(s.a)).w, w, 'wounds before the action ends');
      await through(s);
      const n = w - (await s.op(s.a)).w;
      s.ok(n > 0 && n < 4, 'damage of the talismans: ' + n);
      await s.run('end');
      await s.run('go', 'gambit', 3, { skip: 1 });
      s.is((await s.op(s.a)).tok.lgwa, undefined, 'Warded Armour in the next Turning Point');
    }],
  ];
};

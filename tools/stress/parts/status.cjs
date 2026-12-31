/* Statuses over time, in scripted games: what gives them, what they do when the operative is activated, how long they last, what removes
   them, how often a rule may be used, and whether the screen shows them. Expected results: official texts (see README.md).
   A story = [id of the finding, what is checked, async function that throws or calls no(text) when something is wrong]. */
const { roster } = require('./effects.cjs');
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  GM = 'goremonger',
  SA = 'sanctifiers';

/* the game of one story */
class Story {
  constructor(t, app) {
    this.t = t;
    this.app = app;
    this.bad = [];
  }
  run(...a) {
    return this.app.run(...a);
  }
  /* id = the cause, when another part of the test finds the same one */
  no(text, id) {
    this.bad.push([text, id]);
  }
  is(got, want, text, id) {
    this.t.count();
    if (JSON.stringify(got) !== JSON.stringify(want)) this.no(`${text}: ${JSON.stringify(got)} instead of ${JSON.stringify(want)}`, id);
  }
  ok(x, text, id) {
    this.t.count();
    if (!x) this.no(text, id);
  }
  /* two operatives of two teams in the first Firefight phase; o: {equip: [name, name], ploys, choice, put, tactics, active: side or none, order} */
  /* a, b = [team, operative]; o.with = other operatives of the first team that are needed */
  async meet(a, b, o) {
    o = o || {};
    const d = this.t.data,
      eq = i => Object.fromEntries([].concat((o.equip || [])[i] || []).map(n => [d.equip.some(e => e.k === n) ? n : 'f:' + n, 1]));
    await this.run('start', { teams: [a[0], b[0]], rosters: [roster(d, a[0], a[1], o.with), roster(d, b[0], b[1])], equip: [eq(0), eq(1)], tactics: o.tactics || [['Mobile', 'Sharpshooter'], ['Mobile', 'Sharpshooter']] }, 'fire', Object.assign({ ploys: o.ploys || [[], []], choice: o.choice || {} }, o.start));
    this.a = await this.run('idOf', 0, a[1]);
    this.b = await this.run('idOf', 1, b[1]);
    if (o.put) for (const [i, p] of o.put.entries()) if (p) await this.run('put', [this.a, this.b][i], p);
    if (o.active !== undefined) await this.run('activate', [this.a, this.b][o.active], o.order || 'Engage');
    return this;
  }
  op(id) {
    return this.run('op', id);
  }
  /* goes to the Firefight phase of the next Turning Point */
  async nextTP() {
    const s = await this.run('state');
    await this.run('go', 'fire', s.tp + 1, {});
  }
}

const TOKENS = [
  /* ---------- Poison ---------- */
  ['poison.activation', 'Poison: 1 damage on every activation, the token stays', async s => {
    await s.meet([PM, 'champ'], [AoD, 'iw'], { put: [null, { tok: { poison: 1 } }], active: 1 });
    let o = await s.op(s.b);
    s.is([o.w, o.tok.poison], [13, 1], 'wounds and token after the activation');
    await s.run('end');
    await s.run('activate', s.b);
    o = await s.op(s.b);
    s.is([o.w, o.tok.poison], [12, 1], 'wounds and token after the second activation');
  }],
  ['poison.mirror', 'Poison: an enemy Plague Marine gets the token like everybody else; only friendly ones are immune', async s => {
    await s.meet([PM, 'champ'], [PM, 'war'], { active: 0 });
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Plague sword', defWeapon: 'Plague knife', a: [3, 1, 1, 1, 1], b: [1, 1, 1, 1] });
    s.is((await s.op(s.b)).tok.poison, 1, 'token after a wound from a Poison weapon', 'state.poison.mirror');
  }],
  ['poison.counteract', 'Poison: no damage when counteracting (that is no activation)', async s => {
    await s.meet([PM, 'champ'], [AoD, 'iw'], { put: [null, { tok: { poison: 1 } }] });
    await s.run('counter', s.b);
    s.is((await s.op(s.b)).w, 14, 'wounds after counteracting');
  }],
  ['poison.kill', 'Poison can incapacitate on activation; the other player goes on', async s => {
    await s.meet([PM, 'champ'], [AoD, 'iw'], { put: [null, { w: 1, tok: { poison: 1 } }], active: 1 });
    const x = await s.run('state');
    s.is([(await s.op(s.b)).dead, x.act, x.turn], [true, null, 0], 'incapacitated, no active operative, turn of the opponent');
  }],
  ['poison.blessing', 'Grandfather’s Blessing: the Champion regains the wounds lost to Poison, at most 3 per Turning Point', async s => {
    await s.meet([PM, 'champ'], [AoD, 'iw'], { put: [{ w: 5 }, { tok: { poison: 1 } }], active: 1 });
    s.ok((await s.run('state')).pend.some(p => /Grandfather/.test(p)), 'not offered when Poison inflicts damage on activation');
    for (let i = 0; i < 4; i++) {
      if ((await s.run('can', 'Apply')) === '') await s.run('tap', 'Apply');
      await s.run('end');
      await s.run('activate', s.b);
    }
    s.is((await s.op(s.a)).w, 8, 'wounds of the Champion after 5 losses in one Turning Point');
  }],
  ['poison.vents', 'Poison Vents: D3 damage instead of 1 on activation within 3", or a token on a 3', async s => {
    const now = async () => {
        const o = await s.op(s.b);
        return [o.w, o.tok.poison];
      },
      asked = async () => /Poison Vents/.test(await s.run('text', '#step'));
    let first = 1;
    /* [token, equipment, answer, wounds and token after it] */
    for (const [tok, eq, a, want] of [
      [1, 1, 3, [11, 1]], [1, 1, 'Not within', [13, 1]], [0, 1, 3, [14, 1]], [0, 1, 2, [14, undefined]], [0, 1, 'Not within', [14, undefined]], [1, 0, '', [13, 1]],
    ]) {
      await s.meet([PM, 'champ'], [AoD, 'iw'], { equip: [eq ? ['Poison Vents'] : []], put: [null, { tok: tok ? { poison: 1 } : {} }] });
      await s.run('activate', s.b);
      const x = `${tok ? 'with' : 'without'} a Poison token`;
      if (!eq) s.ok(!(await asked()), 'asked although the equipment is not selected');
      else {
        const q = await asked();
        if (first || q) s.ok(q, `neither applied nor mentioned when an operative ${x} is activated`);
        if (!q) return;
        await s.run(typeof a === 'number' ? 'd3' : 'tap', a);
      }
      s.is(await now(), want, `wounds and Poison token of an operative ${x} after the answer "${a}"`);
      first = 0;
    }
    await s.meet([PM, 'champ'], [AoD, 'iw'], { equip: [['Poison Vents']], put: [null, { w: 2, tok: { poison: 1 } }] });
    await s.run('activate', s.a);
    s.ok(!(await asked()), 'asked for a Plague Marine');
    await s.run('end');
    await s.run('activate', s.b);
    await s.run('d3', 3);
    const x = await s.run('state');
    s.is([(await s.op(s.b)).dead, x.act, x.turn], [true, null, 0], 'incapacitated by the damage: dead, activation, turn');
    await s.run('expend', 1);
    if (await s.run('counter', (await s.run('state')).ops[1].find(o => !o.dead).id)) s.ok(!(await asked()), 'asked when an operative counteracts');
  }],
  ['poison.virulent', 'Virulent Poison: gives a Poison token', async s => {
    await s.meet([PM, 'champ'], [AoD, 'iw'], { active: 0 });
    s.is(await s.run('ploy', 0, 'Virulent Poison'), '', 'ploy');
    s.ok(/Virulent Poison/.test(await s.run('text', '#step')), 'nothing on the screen helps to give the token');
    s.ok((await s.run('asksTarget', 'Virulent Poison')), 'the ploy does not ask for the operative that gains the token; it has to be set by hand on its card');
  }],
  ['poison.miasma', 'Poisonous Miasma: Poison token, or 3 damage if it already has one', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Poisonous Miasma');
    await s.run('target', s.b);
    let o = await s.op(s.b);
    s.is([o.w, o.tok.poison], [14, 1], 'first time');
    await s.run('end');
    await s.run('activate', s.a);
    await s.run('act', 'unique:Poisonous Miasma');
    await s.run('target', s.b);
    o = await s.op(s.b);
    s.is([o.w, o.tok.poison], [11, 1], 'second time');
  }],
  ['poison.flail', 'Flail: D3+2 damage on each operative within 2", Poison on a 3', async s => {
    await s.meet([PM, 'fight'], [AoD, 'iw'], { active: 0 });
    const l = (await s.run('state')).ops,
      mate = l[0].find(o => o.id !== s.a),
      foe = l[1].find(o => o.id !== s.b);
    await s.run('act', 'unique:Flail');
    if (!(await s.run('asksTarget', 'Flail'))) return s.no('the tracker does not ask which operatives are hit');
    for (const [id, v, dmg, tok, who] of [[s.b, 3, 5, 1, 'enemy operative, D3 of 3'], [mate.id, 3, 5, undefined, 'friendly operative, D3 of 3'], [foe.id, 1, 3, undefined, 'enemy operative, D3 of 1']]) {
      const w = (await s.op(id)).w;
      await s.run('tapFor', 'f:pend', id);
      await s.run('d3', v);
      const o = await s.op(id);
      s.is([w - o.w, o.tok.poison], [dmg, tok], 'damage and Poison token, ' + who);
    }
    s.ok(!(await s.run('controls', '.', '#step')).some(x => x.act === 'f:pend' && x.id === s.a), 'the operative that performs it can be hit');
    await s.run('tap', 'Done');
    s.is((await s.run('state')).act.done, ['fgt'], 'performed actions');
    s.is(await s.run('takeBack', 'Flail'), false, 'can be taken back although it has inflicted damage');
    await s.meet([PM, 'fight'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Flail');
    await s.run('tap', 'Nobody in range');
    s.is(await s.run('takeBack', 'Flail'), true, 'can be taken back as long as nobody was hit');
  }],
  ['poison.demise', 'Poisonous Demise: Poison tokens or 1 damage when a Plague Marine is incapacitated', async s => {
    await s.meet([PM, 'champ'], [AoD, 'cap'], { put: [{ w: 1 }], active: 1 });
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Power fist', defWeapon: 'Plague sword', a: [6, 6, 6, 6, 6], b: [1, 1, 1, 1, 1] });
    s.is(await s.run('ploy', 0, 'Poisonous Demise'), '', 'ploy after a Plague Marine was incapacitated');
    if (!(await s.run('asksTarget', 'Poisonous Demise'))) return s.no('the ploy does not ask for the operatives within 3"; tokens and damage have to be set by hand');
    const other = (await s.run('state')).ops[1].find(o => o.id !== s.b);
    await s.run('put', other.id, { tok: { poison: 1 } });
    await s.run('tapFor', 'f:pend', s.b);
    await s.run('tapFor', 'f:pend', other.id);
    s.is([(await s.op(s.b)).tok.poison, (await s.op(other.id)).w], [1, other.w - 1], 'token for one operative, wounds of the one that already had a token');
  }],
  /* ---------- Blaze ---------- */
  ['blaze.activation', 'Blaze: D3 damage on activation, then D6 (3+ removes) or APL −1', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { tok: { blaze: 1 } }], active: 1 });
    s.ok((await s.run('asks')).some(x => /Blaze/.test(x)), 'no D3 is asked for');
    await s.run('d3', 3);
    let o = await s.op(s.b);
    s.is([o.w, o.tok.blaze], [11, 1], 'after the D3');
    await s.run('dice', [2]);
    await s.run('tap', 'D6, on a 3+');
    s.is((await s.op(s.b)).tok.blaze, 1, 'token after a 2');
    await s.run('end');
    await s.run('activate', s.b);
    await s.run('d3', 1);
    await s.run('dice', [3]);
    await s.run('tap', 'D6, on a 3+');
    o = await s.op(s.b);
    s.is([o.w, o.tok.blaze, o.aplNow], [10, undefined, 3], 'after a 3');
  }],
  ['blaze.apl', 'Blaze: removed for APL −1 until the end of this activation only', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { tok: { blaze: 1 } }], active: 1 });
    await s.run('d3', 1);
    await s.run('tap', '−1 APL');
    let o = await s.op(s.b);
    s.is([o.aplNow, o.tok.blaze], [2, undefined], 'APL and token');
    s.ok(/APL −1/.test(await s.run('shown', s.b)), 'APL −1 is not shown');
    await s.run('end');
    await s.run('activate', s.b);
    s.is((await s.op(s.b)).aplNow, 3, 'APL in the next activation');
  }],
  ['blaze.kill', 'Blaze can incapacitate on activation; the other player goes on', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { w: 2, tok: { blaze: 1 } }], active: 1 });
    await s.run('d3', 2);
    const x = await s.run('state');
    s.is([(await s.op(s.b)).dead, x.act, x.turn], [true, null, 0], 'incapacitated, no active operative, turn of the opponent');
  }],
  ['blaze.counteract', 'Blaze: nothing happens when counteracting', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { tok: { blaze: 1 } }] });
    await s.run('counter', s.b);
    s.is((await s.run('asks')).length, 0, 'D3 asked for');
  }],
  ['blaze.first', 'Blaze is resolved before the first action and cannot be forgotten', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { tok: { blaze: 1 } }], active: 1 });
    const a = await s.run('actions');
    s.ok(!a.rep || a.rep[2], 'actions are possible although the D3 damage has not been rolled');
    s.ok((await s.run('can', 'End activation')) !== '', 'the activation can be ended without rolling the D3 damage');
  }],
  ['blaze.none', 'Blaze: an operative without the token is asked for nothing', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { active: 1 });
    s.is([(await s.run('asks')).length, await s.run('can', 'D6, on a 3+'), await s.run('can', '−1 APL')], [0, null, null], 'D3 asked for, buttons to remove the token');
  }],
  ['blaze.both', 'Blaze and Poison on the same operative both act', async s => {
    await s.meet([SA, 'conf'], [PM, 'icon'], { put: [{ tok: { poison: 1, blaze: 0 } }, { tok: { blaze: 1 } }], active: 0 });
    s.is((await s.op(s.a)).w, 9, 'wounds of the Sanctifier with Poison');
    await s.run('activate', s.b);
    await s.run('d3', 2);
    s.is((await s.op(s.b)).w, 12, 'wounds of the Plague Marine with Blaze');
  }],
  ['blaze.redeemed', 'Redeemed Through Fire: Blaze tokens when a Sanctifier with a Blaze weapon is incapacitated', async s => {
    await s.meet([SA, 'prea'], [AoD, 'cap'], { put: [{ w: 1 }], active: 1 });
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Power fist', defWeapon: 'Chainsword', a: [6, 6, 6, 6, 6], b: [1, 1, 1, 1, 1] });
    s.is(await s.run('ploy', 0, 'Redeemed Through Fire'), '', 'ploy after a Sanctifier was incapacitated');
    if (!(await s.run('asksTarget', 'Redeemed Through Fire'))) return s.no('the ploy does not ask for the operatives within 2"; the tokens have to be set by hand');
    await s.run('tapFor', 'f:pend', s.b);
    s.is((await s.op(s.b)).tok.blaze, 1, 'Blaze token');
  }],
  /* ---------- Doused ---------- */
  ['doused.used', 'Doused: removed as soon as a Blaze weapon was used against the operative, whether it hit or not', async s => {
    await s.meet([SA, 'prea'], [AoD, 'iw'], { put: [null, { tok: { doused: 1 } }], active: 0 });
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Hand flamer', a: [1, 1, 1, 1], d: [6, 6, 6] });
    s.is((await s.op(s.b)).tok.doused, undefined, 'token after shooting');
    await s.meet([SA, 'miss'], [AoD, 'iw'], { put: [null, { tok: { doused: 1 } }], active: 0 });
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Brazier of holy fire (melee)', defWeapon: 'Fists', a: [1, 1, 1, 1], b: [1, 1, 1, 1] });
    s.is((await s.op(s.b)).tok.doused, undefined, 'token after a fight', 'state.doused');
  }],
  ['doused.orb', 'Sanctification Orb: 1AP, once per Turning Point, D6 per enemy operative, Doused on a 3+', async s => {
    await s.meet([SA, 'prea'], [AoD, 'iw'], { equip: [['Sanctification Orbs']], active: 0 });
    const orb = 'unique:Sanctification Orb',
      ops = (await s.run('state')).ops,
      own = ops[0].map(o => o.id),
      other = ops[1].find(o => o.id !== s.b).id,
      mate = ops[0].find(o => o.id !== s.a && !['dca', 'mira', 'cher', 'cfl'].includes(o.tpl)).id,
      wet = async id => (await s.op(id)).tok.doused || 0;
    if (!(await s.run('actions'))[orb]) return s.no('the action does not exist: no AP is spent, no D6 rolled and the limit of once per Turning Point not checked');
    await s.run('act', orb);
    s.is((await s.run('state')).act.ap, 1, 'AP');
    s.is((await s.run('targets')).filter(id => own.includes(id)), [], 'friendly operatives that can be chosen');
    await s.run('test', s.b, 3);
    s.is((await s.run('targets')).filter(id => own.includes(id)), [], 'friendly operatives that take the test');
    await s.run('test', other, 2);
    await s.run('testEnd');
    s.is([await wet(s.b), await wet(other)], [1, 0], 'Doused tokens after a 3 and a 2');
    await s.run('end');
    await s.run('activate', mate, 'Engage');
    s.ok((await s.run('actions'))[orb][2], 'possible a second time in the same Turning Point');
    await s.nextTP();
    await s.run('activate', mate, 'Engage');
    s.is((await s.run('actions'))[orb][2], '', 'possible in the next Turning Point');
    for (const k of ['dca', 'mira', 'cher']) {
      await s.meet([SA, k], [AoD, 'iw'], { equip: [['Sanctification Orbs']], active: 0 });
      s.is(!!(await s.run('actions'))[orb], false, `${k} can perform it`);
    }
  }],
  ['doused.rack', 'Sanctification Rack: the Conflagrator can perform the Sanctification Orb action without the equipment', async s => {
    await s.meet([SA, 'cfl'], [AoD, 'iw'], { active: 0 });
    const orb = 'unique:Sanctification Orb',
      mate = await s.run('idOf', 0, 'prea');
    if (!(await s.run('actions'))[orb]) return s.no('the action is not offered');
    await s.run('end');
    await s.run('activate', mate, 'Engage');
    s.is(!!(await s.run('actions'))[orb], false, 'offered to the others without the equipment');
    /* with the equipment it does not count for the team */
    await s.meet([SA, 'cfl'], [AoD, 'iw'], { equip: [['Sanctification Orbs']], active: 0 });
    await s.run('act', orb);
    await s.run('test', s.b, 6);
    await s.run('testEnd');
    await s.run('end');
    await s.run('activate', await s.run('idOf', 0, 'prea'), 'Engage');
    s.is((await s.run('actions'))[orb][2], '', 'the others after the Conflagrator');
  }],
];
const STATS = [
  /* ---------- APL −1 ---------- */
  ['stun.lasts', 'Stun: APL −1 until the end of the next activation', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 0 });
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Corrupted staff', defWeapon: 'Fists', a: [6, 1, 1, 1], b: [1, 1, 1, 1] });
    let o = await s.op(s.b);
    s.is(o.aplNow, 2, 'APL after Stun');
    s.ok(/Stun/.test(await s.run('shown', s.b)), 'Stun is not shown');
    await s.run('end');
    await s.run('activate', s.b, 'Engage');
    s.is((await s.op(s.b)).aplNow, 2, 'APL during the next activation');
    await s.run('act', 'rep');
    await s.run('act', 'sht');
    s.ok((await s.run('actions')).dash[2], 'a third AP can be spent');
    await s.run('end');
    s.is((await s.op(s.b)).aplNow, 3, 'APL after that activation');
  }],
  ['stun.expended', 'Stun on an operative that was already activated lasts into the next Turning Point', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 1 });
    await s.run('end');
    await s.run('activate', s.a);
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Corrupted staff', defWeapon: 'Fists', a: [6, 1, 1, 1], b: [1, 1, 1, 1] });
    await s.nextTP();
    s.is((await s.op(s.b)).aplNow, 2, 'APL in the next Turning Point');
  }],
  ['stun.own', 'Stun during the own activation (retaliation) acts now and in the next activation', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 1 });
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Fists', defWeapon: 'Corrupted staff', a: [1, 1, 1, 1], b: [6, 1, 1, 1] });
    s.is((await s.op(s.b)).aplNow, 2, 'APL in this activation');
    await s.run('end');
    s.is((await s.op(s.b)).aplNow, 2, 'APL after this activation');
    await s.run('activate', s.b);
    await s.run('end');
    s.is((await s.op(s.b)).aplNow, 3, 'APL after the next activation');
  }],
  ['apl.limit', 'APL never changes by more than 1, plus and minus cancel each other', async s => {
    await s.meet([GM, 'asp'], [PM, 'mp'], { put: [{ gore: 2 }] });
    await s.run('minus', s.a, 'stun');
    await s.run('minus', s.a, 'sgr');
    s.is((await s.op(s.a)).aplNow, 1, 'APL with Stun and Stun Grenade');
    await s.run('activate', s.a);
    await s.run('tap', 'Mania');
    s.ok([1, 2].includes((await s.op(s.a)).aplNow), 'APL with two reductions and Mania is outside 1 to 2');
  }],
  ['stun.grenade', 'Stun Grenade: 1AP action, D6 per enemy operative, APL −1 on a 3+', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { equip: [['stun']], active: 0 });
    const stun = 'unique:Stun Grenade',
      ids = (await s.run('state')).ops.map(l => l.map(o => o.id)),
      [m1, m2] = ids[0].filter(id => id !== s.a),
      [e1, e2] = ids[1].filter(id => id !== s.b),
      apl = async id => (await s.op(id)).aplNow;
    if (!(await s.run('actions'))[stun]) return s.no('the action is not in the list of actions, so no AP is spent and it can be used after any other action');
    const before = [await apl(s.b), await apl(e1), await apl(e2), await apl(m1)];
    await s.run('act', stun);
    s.is((await s.run('state')).act.ap, 1, 'AP');
    s.is((await s.run('targets')).filter(id => ids[0].includes(id)), [], 'friendly operatives that can be the first one');
    await s.run('test', s.b, 2, true);
    s.ok(!(await s.run('targets')).includes(s.b), 'the same operative can take the test twice');
    await s.run('test', e1, 2, false);
    s.ok(!(await s.run('targets')).includes(s.b), 'the first operative can take the test again after the second one');
    await s.run('test', e2, 3, false);
    await s.run('test', m1, 2);
    await s.run('testEnd');
    s.is([await apl(s.b), await apl(e1), await apl(e2), await apl(m1)], [before[0] - 1, before[1], before[2] - 1, before[3]], 'APL after 2 (valid target), 2 and 3 (no valid targets) and 2 (a friendly operative)');
    s.ok(/Stun/.test(await s.run('shown', s.b)), 'the effect is not shown');
    s.ok((await s.run('actions'))[stun][2], 'possible twice in one activation');
    await s.run('end');
    await s.run('activate', s.b);
    s.is(await apl(s.b), before[0] - 1, 'APL during its next activation');
    await s.run('end');
    s.is(await apl(s.b), before[0], 'APL after its next activation');
    await s.run('activate', m1, 'Engage');
    await s.run('act', stun);
    await s.run('test', s.b, 1, true);
    await s.run('testEnd');
    await s.run('end');
    await s.run('activate', m2, 'Engage');
    s.ok((await s.run('actions'))[stun][2], 'possible a third time in the battle');
  }],
  ['smoke.grenade', 'Smoke Grenade: 1AP action, the smoke is removed after D3 activations of the next Turning Point', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { equip: [['smoke']], active: 0 });
    const act = 'unique:Smoke Grenade',
      left = async () => (await s.run('state')).smoke.map(x => x.left),
      ids = (await s.run('state')).ops.map(l => l.map(o => o.id));
    if (!(await s.run('actions'))[act]) return s.no('the action is not in the list of actions, and the tracker keeps no note of standing smoke and when it goes away');
    await s.run('act', act);
    s.is((await s.run('state')).act.ap, 1, 'AP');
    s.is(await left(), [null], 'standing smoke');
    s.is([await s.run('takeBack', 'Smoke Grenade'), await left()], [true, []], 'the action is taken back, standing smoke');
    await s.run('act', act);
    /* a shot at a target in smoke; within 2" of each other it has no effect */
    await s.run('act', 'sht');
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Bolt rifle', c: { cover: 'none', smoke: 't' } });
    const x = { a: [6, 6, 5, 5], d: [1, 1, 1] },
      shot = async c => (await s.run('cond', c), await s.run('shotNow', x));
    let r = await shot({ cover: 'none', smoke: 't' });
    s.is([r.C, r.N], [0, 3], 'critical and normal successes of 6 6 5 5 at a target in smoke');
    r = await shot({ cover: 'none', smoke: 's' });
    s.is([r.C, r.N], [0, 3], 'the same with the shooter in smoke');
    r = await shot({ cover: 'none', smoke: 't', near: 1 });
    s.is([r.C, r.N], [2, 2], 'the same within 2" of each other');
    await s.run('end');
    s.ok(/smoke/i.test(await s.run('text', '#step')), 'the standing smoke is not shown in the Firefight phase');
    await s.nextTP();
    s.ok((await left()).every(n => n >= 1 && n <= 3), 'no D3 in the Ready step: ' + JSON.stringify(await left()));
    await s.run('press', '#step [data-a=smk][data-v="2"]');
    s.is(await left(), [2], 'the result of a real D3');
    await s.run('activate', ids[1][1]);
    s.is(await left(), [2], 'during the first activation');
    await s.run('end');
    s.is(await left(), [1], 'after one activation');
    await s.run('counter', ids[0][2]);
    await s.run('end');
    s.is(await left(), [1], 'after counteracting');
    await s.run('activate', ids[0][1]);
    await s.run('end');
    s.is(await left(), [], 'after two activations');
    /* one that is placed later stays until the end of the next Turning Point at the latest */
    await s.run('activate', ids[0][2], 'Engage');
    await s.run('act', act);
    await s.run('end');
    s.is(await left(), [null], 'a second Smoke Grenade');
    await s.run('go', 'endtp', 2, {});
    s.is(await left(), [null], 'at the end of the Turning Point in which it was placed');
    await s.run('go', 'endtp', 3, { skip: 1 });
    s.is(await left(), [], 'at the end of the next Turning Point');
    await s.run('go', 'fire', 4, {});
    await s.run('activate', ids[0][1], 'Engage');
    s.ok((await s.run('actions'))[act][2], 'possible a third time in the battle');
  }],
  ['ammo', 'Ammo Cache: Ammo Resupply is a 0AP action, once per Turning Point, one re-roll for this operative', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { equip: [['ammo']], active: 0 });
    const act = 'unique:Ammo Resupply',
      mate = (await s.run('state')).ops[0].map(o => o.id).find(id => id !== s.a);
    if (!(await s.run('actions'))[act]) return s.no('the action is not in the list of actions, and the re-roll is not tied to the operative that used it');
    await s.run('act', act);
    s.is((await s.run('state')).act.ap, 0, 'AP');
    s.ok(/Ammo Resupply/.test(await s.run('shown', s.a)), 'the operative does not show it');
    await s.run('end');
    await s.run('activate', mate, 'Engage');
    s.ok((await s.run('actions'))[act][2], 'possible a second time in the same Turning Point');
    await s.nextTP();
    s.ok(!/Ammo Resupply/.test(await s.run('shown', s.a)), 'still shown in the next Turning Point');
    await s.run('activate', mate, 'Engage');
    s.is((await s.run('actions'))[act][2], '', 'possible in the next Turning Point');
    await s.run('act', act);
    s.is(await s.run('takeBack', 'Ammo Resupply'), true, 'the action can be taken back');
    s.is((await s.run('actions'))[act][2], '', 'possible again after that');
  }],
  ['nurglings', 'Nurglings: APL −1 until the end of the next activation of the selected operative', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { ploys: [['Nurglings'], []], choice: { Nurglings: 'iw' } });
    const chosen = (await s.op(s.b)).minus.includes('nurg');
    if (!chosen) {
      s.ok(await s.run('asksTarget', 'Nurglings'), 'the ploy does not ask for the operative; its APL has to be set by hand on its card');
      await s.run('minus', s.b, 'nurg');
    }
    s.is((await s.op(s.b)).aplNow, 2, 'APL');
    await s.run('activate', s.b);
    await s.run('end');
    s.is((await s.op(s.b)).aplNow, 3, 'APL after its activation');
    if (!chosen) return;
    /* another operative, then the ploy is taken back */
    await s.run('go', 'gambit', 2, { skip: 1 });
    const other = (await s.run('state')).ops[1].find(o => o.id !== s.b).id,
      minus = async () => [(await s.op(s.b)).minus, (await s.op(other)).minus].map(l => l.length);
    if ((await s.run('gambit')).turn !== 0) await s.run('press', '#step [data-a=gb-pass]');
    s.is(await s.run('ploy', 0, 'Nurglings'), '', 'ploy in the next Turning Point');
    await s.run('choose', 0, 'Nurglings', s.b);
    s.is(await minus(), [1, 0], 'APL changes of both operatives after the first selection');
    await s.run('choose', 0, 'Nurglings', other);
    s.is(await minus(), [0, 1], 'after another selection');
    await s.run('unploy', 0, 'Nurglings');
    s.is(await minus(), [0, 0], 'after the ploy was taken back');
  }],
  ['hunt', 'Hunt for Blood: the selected Goremonger gets an Engage order; another selection or taking the ploy back restores the old one', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw']);
    const l = (await s.run('state')).ops[0].filter(o => o.id !== s.a),
      orders = async () => (await s.run('state')).ops[0].filter(o => [s.a, l[0].id, l[1].id].includes(o.id)).map(o => o.id + ' ' + o.order);
    await s.run('go', 'gambit', 2, { skip: 1 });
    for (const [id, order] of [[s.a, 'Conceal'], [l[0].id, 'Conceal'], [l[1].id, 'Engage']]) await s.run('put', id, { order });
    const before = await orders(),
      now = id => before.map(x => (x.startsWith(id + ' ') ? id + ' Engage' : x));
    if ((await s.run('gambit')).turn !== 0) await s.run('press', '#step [data-a=gb-pass]');
    s.is(await s.run('ploy', 0, 'Hunt for Blood'), '', 'ploy');
    await s.run('choose', 0, 'Hunt for Blood', s.a);
    s.is(await orders(), now(s.a), 'orders after the selection');
    await s.run('choose', 0, 'Hunt for Blood', l[0].id);
    s.is(await orders(), now(l[0].id), 'after another selection');
    await s.run('choose', 0, 'Hunt for Blood', l[1].id);
    s.is(await orders(), before, 'after the selection of an operative that has an Engage order');
    await s.run('unploy', 0, 'Hunt for Blood');
    s.is(await orders(), before, 'after the ploy was taken back');
  }],
  /* ---------- APL +1 ---------- */
  ['mania', 'Mania: APL +1 until the start of the next activation', async s => {
    await s.meet([GM, 'asp'], [PM, 'mp'], { put: [{ gore: 2 }], active: 0 });
    await s.run('tap', 'Mania');
    s.is([(await s.op(s.a)).aplNow, (await s.op(s.a)).gore], [3, 1], 'APL and Gore Tank');
    await s.run('end');
    s.is((await s.op(s.a)).aplNow, 3, 'APL after this activation (counts for markers)');
    s.ok(/Mania/.test(await s.run('shown', s.a)), 'Mania is not shown');
    await s.run('activate', s.a);
    s.is((await s.op(s.a)).aplNow, 2, 'APL in the next activation');
  }],
  ['incentivise', 'Incentivise: APL +1 until the end of the next activation; not for Confessor, Death Cult Assassin, Miraculist, ORATOR', async s => {
    await s.meet([SA, 'cher'], [AoD, 'iw'], { ploys: [['ORATOR'], []], active: 0 });
    await s.run('act', 'unique:Incentivise');
    const l = await s.run('targets'),
      wrong = [];
    for (const k of ['conf', 'dca', 'mira']) if (l.includes(await s.run('idOf', 0, k))) wrong.push(k);
    s.is(wrong, [], 'operatives that must not be offered');
    const id = await s.run('idOf', 0, 'prea');
    await s.run('target', id);
    s.is((await s.op(id)).aplNow, 3, 'APL');
    await s.run('activate', id);
    s.is((await s.op(id)).aplNow, 3, 'APL during the next activation');
    await s.run('end');
    s.is((await s.op(id)).aplNow, 2, 'APL after it');
  }],
  ['nullskull', 'Null Skull: the APL of enemy operatives within 4" cannot be added to', async s => {
    await s.meet([GM, 'asp'], [SA, 'drill'], { put: [{ gore: 2 }], active: 0 });
    await s.run('tap', 'Mania');
    s.ok(/Null Skull/.test(await s.run('text', '#step')), 'not mentioned when the APL is raised');
  }],
  ['resolute', 'Resolute: APL changes are ignored', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { tactics: [['Resolute', 'Hardy'], []] });
    await s.run('minus', s.a, 'stun');
    s.is((await s.op(s.a)).aplNow, 3, 'APL with Stun');
  }],
  /* ---------- effects on dice that last ---------- */
  ['optics', 'Optics: until the start of the next activation', async s => {
    await s.meet([AoD, 'es'], [PM, 'mp'], { active: 0 });
    await s.run('act', 'unique:Optics');
    await s.run('end');
    s.ok((await s.op(s.a)).optics && /Optics/.test(await s.run('shown', s.a)), 'not active or not shown after the activation');
    await s.run('activate', s.a);
    s.ok(!(await s.op(s.a)).optics, 'still active in the next activation');
  }],
  ['gorefuel', 'Gore-Fuel: Severe until the fleshskewer is used, also in a later activation', async s => {
    await s.meet([GM, 'imp'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Gore-Fuel');
    s.is([(await s.op(s.a)).gore, (await s.op(s.a)).goreFuel], [0, true], 'Gore Tank and effect');
    await s.run('end');
    await s.run('activate', s.a);
    s.ok((await s.op(s.a)).goreFuel && /Gore-Fuel/.test(await s.run('shown', s.a)), 'lost or not shown in the next activation');
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Fleshskewer (ranged)', a: [1, 1, 1, 1], d: [6, 6, 6], c: { cover: 'none' } });
    s.ok(!(await s.op(s.a)).goreFuel, 'still active after a use without damage');
  }],
  ['injured', 'Injured: below half of the wounds, Move −2" (minimum 4"), Hit 1 worse', async s => {
    for (const x of s.t.data.teams) {
      const all = x.ops.map(o => o.k),
        lead = x.ops.filter(o => o.lead).map(o => o.k),
        lists = lead.length ? lead.map(l => [l].concat(all.filter(k => !lead.includes(k)))) : [all];
      for (const l of lists) {
        await s.run('start', { teams: [x.key, 'sanctifiers'], rosters: [l.slice(0, x.size)], tactics: [['Hardy', 'Dueller']] }, 'fire');
        for (const k of l.slice(0, x.size)) {
          const o = x.ops.find(y => y.k === k),
            id = await s.run('idOf', 0, k);
          for (const w of [Math.ceil(o.w / 2), Math.ceil(o.w / 2) - 1].filter(Boolean)) {
            await s.run('put', id, { w });
            const y = await s.op(id),
              inj = w * 2 < o.w,
              /* Spiritual Chirurgy: with a Fangbearer in the kill team being injured changes nothing, except for the wolf */
              /* Engendered Focus, Chem-mask: changes to its stats are ignored */
              no = /^(exca|iqpe)$/.test(k) || (l.slice(0, x.size).includes('wffa') && k !== 'wffw');
            /* Drone Controller: +2" for the drones, the Spectre Beacon cannot move */
            const mv = o.mv + (/^pf(rd|gd|sd|kd|pa)$/.test(k) && l.slice(0, x.size).includes('pfdc') ? 2 : 0);
            s.is([y.injured, y.move || 0], [inj, inj && !no && mv ? Math.max(4, mv - 2) : mv], `${o.n} with ${w} of ${o.w} wounds: injured, Move`);
            const text = await s.run('shown', id);
            if (inj) s.ok(no ? /injured, but the changes to its stats are ignored/.test(text) : /Injured/.test(text), `${o.n}: injured is not shown`);
            s.ok(y.move == null || text.includes(`Move ${y.move}"`), `${o.n} with ${w} wounds: the Move that counts now is not shown`);
          }
        }
      }
    }
  }],
  ['helper', 'A Shoot or Fight action opens the dice helper with the active operative; nothing is left over from the attack before', async s => {
    await s.meet([SA, 'miss'], [PM, 'champ'], { put: [{ w: 3 }], active: 0 });
    await s.run('act', 'sht');
    s.is((await s.run('helper')).injured, true, 'first attacker: injured');
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, c: { cover: 'heavy', obscured: 1, vantage: 2, near: 1 } });
    await s.run('help', 'Spread the Word', 0);
    await s.run('rollNow');
    const id = await s.run('idOf', 0, 'prea');
    await s.run('activate', id, 'Engage');
    for (const [k, mode] of [['sht', 'shoot'], ['fgt', 'fight']]) {
      await s.run('act', k);
      const h = await s.run('helper');
      s.is([h.tab, h.mode, h.att, h.sides, h.wounds], ['dice', mode, id, [0, 1], (await s.op(id)).w], `${mode}: page, kind of attack, attacker, sides, wounds`);
      s.is([h.injured, h.rolled, h.boxes], [false, false, []], `${mode}: injured, dice, options that are ticked`);
      if (mode === 'shoot') s.is([h.cover, h.vantage, h.obscured, h.near], ['none', 0, false, false], 'cover, Vantage, obscured, within 2" at the start of the next attack', 'status.helper.conditions');
    }
  }],
  ['helper.same', 'A Shoot or Fight action opens the dice helper exactly as if the operative were selected there by hand', async s => {
    for (const x of s.t.data.teams) {
      await s.run('start', { teams: [x.key, x.key === AoD ? PM : AoD] }, 'fire', {});
      const { ops } = await s.run('state');
      for (const o of ops[0]) {
        await s.run('activate', o.id, 'Engage');
        for (const [k, mode] of [['sht', 'shoot'], ['fgt', 'fight']]) {
          const a = (await s.run('actions'))[k];
          if (!a || a[2]) continue;
          const mine = async () => {
            const h = await s.run('helper');
            return [h.mode, h.att, h.wounds, h.injured, h.own];
          };
          const other = () => s.run('aim', { mode, att: ops[1][0].id, def: o.id }); // somebody else is the attacker
          await other();
          await s.run('act', k);
          const first = await mine();
          await other();
          await s.run('aim', { mode, att: o.id, def: ops[1][0].id });
          s.is(first, await mine(), `${o.name}, ${mode}: attacker, wounds, injured and ticked options`);
        }
      }
    }
  }],
  ['helper.poison', 'A fight opened by the action: Toxic weapons of the enemy take the Poison token of the attacker into account', async s => {
    const w = s.t.data.teams.find(x => x.key === PM).ops.find(o => o.k === 'champ').wp.find(x => /Toxic/.test(x[6]) && x[1] === 'M');
    await s.meet([AoD, 'cap'], [PM, 'champ'], { put: [{ tok: { poison: 1 } }], active: 0 });
    await s.run('act', 'fgt');
    await s.run('field', 'dop', s.b);
    await s.run('arm', 1, w[0]);
    const x = await s.run('openFight', { a: [1, 1, 1, 1, 1, 1], b: [6, 1, 1, 1, 1, 1] }),
      y = await s.run('fightDo', 'c', 'strike');
    s.is(x.left[0] - y.left[0], w[5] + 1, `damage of a critical success with the ${w[0]}`);
  }],
  ['camo', 'Stealthy and Camo Cloak: a second cover save or a critical one, the Eliminator Sniper with both options both at once; never more cover saves than defence dice', async s => {
    const d = s.t.data,
      guns = [0, 1, 2].map(p => d.teams.flatMap(x => (x.key === AoD ? [] : x.ops.flatMap(o => o.wp.filter(w => w[1] === 'R' && (p ? new RegExp('Piercing ' + p) : /^((?!Piercing|Saturate).)*$/).test(w[6])).map(w => [x.key, o.k, w[0]])))).find(Boolean));
    for (const [p, [team, k, w]] of guns.entries())
      for (const [op, tactics, both] of [['iw', ['Mobile', 'Stealthy'], 0], ['es', ['Mobile', 'Hardy'], 0], ['es', ['Mobile', 'Stealthy'], 1]]) {
        await s.meet([team, k], [AoD, op], { tactics: [[], tactics], active: 0 });
        for (const opt of ['extra', 'crit']) {
          await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, weapon: w, c: { cover: 'heavy', stealthy: opt } });
          const x = await s.run('shotNow', { a: [4, 4, 4, 4, 4, 4], d: [1, 1, 1] }),
            n = 3 - p; // defence dice
          s.is([x.coverN, x.coverC], both ? (n > 1 ? [1, 1] : [0, 1]) : opt === 'crit' ? [0, 1] : [Math.min(2, n), 0], `${op} with ${tactics[1]}, ${n} defence dice, option ${opt}: normal and critical cover saves`);
        }
        await s.run('clear');
      }
  }],
  ['resilient.devastating', 'Disgustingly Resilient lowers the damage of a dice of 3 or more on a 4+, but never the damage of Devastating', async s => {
    await s.meet([AoD, 'es'], [PM, 'war'], { tactics: [['Mobile', 'Hardy']], active: 0 });
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Bolt sniper rifle (mortis)', a: [6, 1, 1, 1], d: [1, 1, 1], resist: 6 });
    s.is((await s.op(s.b)).w, 9, 'wounds left of 14 after 3 damage of Devastating and 3 of the critical success, all rolls 6', 'dice.resistDev');
  }],
  ['injured.ignored', 'And They Shall Know No Fear, Plague Bells: Move does not change either', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { ploys: [['And They Shall Know No Fear'], []], equip: [[], ['Plague Bells']], put: [{ w: 2 }, { w: 2 }] });
    s.is([(await s.op(s.a)).move, (await s.op(s.b)).move], [6, 5], 'Move of both');
  }],
];
const GORE = [
  /* ---------- Gore Tank and Sanguavitae ---------- */
  ['gore.start', 'Gore Tank: half at the start, for every Goremonger', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw']);
    s.is([...new Set((await s.run('state')).ops[0].map(o => o.gore))], [1], 'levels');
  }],
  ['gore.limits', 'Sanguavitae: at most two per activation, none twice, not Mania and Fury together, not with an empty tank', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2 }], active: 0 });
    await s.run('tap', 'Mania');
    s.ok(await s.run('can', 'Fury'), 'Fury is possible after Mania');
    s.ok(await s.run('can', 'Mania'), 'Mania is possible twice');
    s.ok(await s.run('can', 'Rake'), 'Rake is possible without a Charge');
    await s.run('tap', 'Rejuvenate');
    s.is((await s.op(s.a)).gore, 0, 'Gore Tank after two');
    await s.run('put', s.a, { gore: 2 });
    s.ok((await s.run('can', 'Rage')) !== '', 'a third Sanguavitae is possible');
    await s.run('end');
    await s.run('put', s.a, { gore: 0 });
    await s.run('activate', s.a);
    s.ok(await s.run('can', 'Rejuvenate'), 'possible with an empty tank');
  }],
  ['gore.rejuvenate', 'Rejuvenate: D3+1 wounds, never more than at the start', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2, w: 8 }], active: 0 });
    await s.run('tap', 'Rejuvenate');
    await s.run('d3', 3);
    s.is((await s.op(s.a)).w, 10, 'wounds');
  }],
  ['gore.fury', 'Fury: second Fight is free', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2 }], active: 0 });
    await s.run('tap', 'Fury');
    await s.run('act', 'fgt');
    const a = (await s.run('actions')).fgt;
    s.is([a[1], a[2]], [0, ''], 'cost and reason against the second Fight');
  }],
  ['gore.rage', 'Rage: +1 attack dice for one Fight action only', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2 }], active: 0 });
    await s.run('tap', 'Rage');
    await s.run('act', 'fgt');
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b, weapon: 'Chainglaive', defWeapon: 'Fists' });
    s.is((await s.run('atk'))[0], 5, 'attack dice of the first Fight');
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Chainglaive', defWeapon: 'Fists', a: [1, 1, 1, 1, 1], b: [1, 1, 1, 1] });
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b, weapon: 'Chainglaive', defWeapon: 'Fists' });
    s.is((await s.run('atk'))[0], 4, 'attack dice of the next Fight');
  }],
  ['gore.rake', 'Rake: D3 damage on an enemy operative after the Charge', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2 }], active: 0 });
    await s.run('act', 'chg');
    await s.run('tap', 'Rake');
    if (!(await s.run('asksTarget', 'Rake'))) return s.no('the tracker does not ask which operative is hit; the players have to change the wounds by hand');
    await s.run('tapFor', 'f:pend', s.b);
    await s.run('d3', 3);
    s.is([(await s.op(s.b)).w, (await s.op(s.a)).gore], [11, 1], 'wounds of the target, Gore Tank');
    /* taken back before the dice; an incapacitated operative fills the tank */
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 1 }, { w: 1 }], active: 0 });
    await s.run('act', 'chg');
    await s.run('tap', 'Rake');
    await s.run('tap', 'Do not use Rake');
    s.is([(await s.op(s.a)).gore, await s.run('can', 'Rake')], [1, ''], 'after "Do not use Rake": Gore Tank, possible again');
    await s.run('tap', 'Rake');
    await s.run('tapFor', 'f:pend', s.b);
    await s.run('d3', 1);
    s.is([(await s.op(s.b)).dead, (await s.op(s.a)).gore], [true, 1], 'incapacitated with Rake, Gore Tank: 1 less for the rule, 1 more for the loss');
  }],
  ['gore.surge', 'Surge: only with Charge or Reposition, Move +1"', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 2 }], active: 0 });
    await s.run('act', 'sht');
    await s.run('act', 'fgt');
    s.ok(await s.run('can', 'Surge'), 'Surge can be used without a Charge or Reposition action');
  }],
  ['gore.favour', 'Khorne’s Favour: once per activation with an empty tank', async s => {
    await s.meet([GM, 'her'], [AoD, 'iw'], { put: [{ gore: 0 }], active: 0 });
    await s.run('tap', 'Khorne');
    s.is((await s.op(s.a)).gore, 1, 'Gore Tank');
    await s.run('put', s.a, { gore: 0 });
    s.ok((await s.run('can', 'Khorne')) !== '', 'possible twice in one activation');
  }],
  ['gore.bleeding', 'Bleeding: the token can be removed to increase a Gore Tank', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 0 }, { tok: { bleed: 1 } }], active: 0 });
    await s.run('tapFor', 'f:bleed', s.b);
    s.is([(await s.op(s.a)).gore, (await s.op(s.b)).tok.bleed], [1, undefined], 'Gore Tank and token');
  }],
  ['gore.bleeding.gained', 'Bleeding: an enemy operative gains the token when the dual autopistols of the Inciter inflict damage but do not incapacitate it', async s => {
    const inc = s.t.data.teams.find(x => x.key === GM).ops.find(o => o.k === 'inc'),
      hit = [6, 6, 6, 6, 6, 6],
      miss = [1, 1, 1, 1, 1, 1];
    for (const w of inc.wp.filter(w => w[1] === 'R'))
      for (const [a, wounds, want] of [[hit, 14, true], [miss, 14, false], [hit, 1, false]]) {
        await s.meet([GM, 'inc'], [AoD, 'iw'], { put: [null, { w: wounds }], active: 0 });
        await s.run('act', 'sht');
        await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: w[0], a, d: [1, 1, 1], c: { cover: 'none' } });
        s.is(!!(await s.op(s.b)).tok.bleed, want, `${w[0]}, ${a === hit ? 'hits' : 'no hit'}, ${wounds} wounds: Bleeding token`);
      }
  }],
  ['gore.incite', 'Incite the Hunt: a kill from more than 2" away increases the Gore Tank of one Goremonger within 8"', async s => {
    await s.meet([GM, 'inc'], [AoD, 'iw'], { put: [{ gore: 0 }, { w: 2 }], active: 0 });
    await s.run('act', 'sht');
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Dual autopistols (focused)', a: [6, 6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
    if (!(await s.op(s.b)).dead) return s.no('the target is not incapacitated');
    const up = (await s.run('state')).ops[0].some(o => o.gore > 1);
    s.ok(up || (await s.run('controls', 'Incite|Gore Tank', '#step')).some(b => !b.off && !/Gore Tank \+1/.test(b.text)) || (await s.run('asks')).some(q => /Incite|Gore/.test(q)), 'the tracker only shows a short message; the tank has to be increased by hand afterwards');
  }],
  ['gore.transfusion', 'Transfusion Ritual: own tank down, another one up', async s => {
    await s.meet([GM, 'bt'], [AoD, 'iw'], { active: 0 });
    const id = await s.run('idOf', 0, 'asp');
    await s.run('act', 'unique:Transfusion Ritual');
    await s.run('target', id);
    s.is([(await s.op(s.a)).gore, (await s.op(id)).gore], [0, 2], 'Gore Tanks');
  }],
  ['gore.transfusion.late', 'Transfusion Ritual: a Sanguavitae rule used before the operative is chosen cannot empty the tank twice', async s => {
    await s.meet([GM, 'bt'], [AoD, 'iw'], { put: [{ gore: 1 }], active: 0 });
    await s.run('act', 'unique:Transfusion Ritual');
    if ((await s.run('can', 'Rejuvenate')) !== '') return; // no longer possible: fine
    await s.run('tap', 'Rejuvenate');
    try {
      await s.run('target', await s.run('idOf', 0, 'asp'));
    } catch (e) {
      return; // no operative can be chosen any more: fine
    }
    const g = (await s.op(s.a)).gore;
    s.ok(g >= 0, `the Gore Tank of the Bloodtaker has the level ${g}; the screen shows "${(/Gore Tank: \w+/.exec(await s.run('text', '#step')) || [''])[0]}"`);
  }],
  ['gore.drag', 'Drag: the target is moved 2" for each unblocked success, then any of them can be discarded', async s => {
    await s.meet([GM, 'imp'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'sht');
    const w = (await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, c: { cover: 'none' } })).map(x => x[0]).find(n => /fleshskewer/i.test(n));
    await s.run('arm', 0, w);
    await s.run('shotNow', { a: [6, 5, 5, 1, 1], d: [1, 1, 1] });
    s.ok(await s.run('says', 'Drag'), 'the dice helper does not mention the rule');
    if (!(await s.run('controls', 'discard|without damage|no damage')).length) return s.no('the dice helper explains the rule, but has nothing to tap for a discarded success; the full damage is applied and has to be corrected by hand');
    const dmg = async () => +(/(\d+) damage ·/.exec(await s.run('text', '#p-dice')) || [])[1],
      l = [await dmg()];
    s.ok(await s.run('says', 'up to 6"'), 'the distance is not 6" for 3 unblocked successes');
    for (const b of ['Discard 1 normal', 'Discard 1 critical', 'Discard 1 normal', 'Discard none', 'Discard 1 critical']) {
      await s.run('tap', b, '#p-dice');
      l.push(await dmg());
    }
    s.is(l, [13, 9, 4, 0, 13, 8], 'damage of 1 critical and 2 normal successes with every tap');
    s.ok(await s.run('says', 'up to 6"'), 'the distance changes when a success is discarded');
    await s.run('press', '#p-dice [data-a=d-apply]');
    s.is((await s.op(s.b)).w, 6, 'wounds of the target');
  }],
  ['gore.lacerate', 'Lacerate Flesh: tank +1; at the end of the activation −1, or D3 damage if it is empty', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 1 }], active: 0 });
    s.ok(await s.run('ploy', 0, 'Lacerate Flesh'), 'the ploy can be used although the Gore Tank is not empty');
    await s.meet([GM, 'asp'], [AoD, 'iw'], { put: [{ gore: 0 }], active: 0 });
    s.is(await s.run('ploy', 0, 'Lacerate Flesh'), '', 'ploy with an empty tank');
    s.is((await s.op(s.a)).gore, 1, 'Gore Tank after the ploy');
    await s.run('end');
    s.is((await s.op(s.a)).gore, 0, 'Gore Tank after the activation');
  }],
  ['gore.demise', 'Destructive Demise: D3, D3+1 or D3+2 damage by the level of the tank', async s => {
    await s.meet([GM, 'asp'], [AoD, 'cap'], { put: [{ w: 1, gore: 2 }], active: 1 });
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Power fist', defWeapon: 'Chainglaive', a: [6, 6, 6, 6, 6], b: [1, 1, 1, 1, 1] });
    s.is(await s.run('ploy', 0, 'Destructive Demise'), '', 'ploy after a Goremonger was incapacitated');
    if (!(await s.run('asksTarget', 'Destructive Demise'))) return s.no('the damage is not rolled and not applied; the players have to do it by hand');
    const w = (await s.op(s.b)).w;
    await s.run('tapFor', 'f:pend', s.b);
    await s.run('d3', 2);
    s.is((await s.op(s.b)).w, w - 4, 'wounds after a D3 of 2 with a full tank');
  }],
  ['gore.gorethirst', 'Gorethirst: counteract with a Conceal order, order becomes Engage, only Charge, Shoot, Fight', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw']);
    await s.run('put', s.a, { order: 'Conceal' });
    s.is(await s.run('counter', s.a), null, 'counteraction with a Conceal order without the ploy');
    s.is(await s.run('ploy', 0, 'Gorethirst'), '', 'ploy before a counteraction');
    s.ok(await s.run('counter', s.a), 'no counteraction possible after the ploy');
    s.is((await s.op(s.a)).order, 'Engage', 'order');
    const a = await s.run('actions');
    s.is(Object.keys(a).filter(k => k !== 'free' && !a[k][2]).sort(), ['chg', 'fgt', 'sht'], 'possible actions');
  }],
];
const LIMITS = [
  /* ---------- carried markers ---------- */
  ['assassin', 'Trained Assassin: 1AP, the order changes', async s => {
    await s.meet([SA, 'dca'], [AoD, 'iw'], { active: 0 });
    const x = (await s.run('actions'))['unique:Trained Assassin'];
    if (!x) return s.no('the action is not in the list of actions');
    s.is(x[1], 1, 'AP');
    await s.run('act', 'unique:Trained Assassin');
    s.is((await s.op(s.a)).order, 'Conceal', 'order afterwards');
  }],
  ...[0, 1].map(def => ['bladed.' + (def ? 'defender' : 'attacker'), `Bladed Stance: ${def ? 'retaliating' : 'fighting'}, one success can block before the normal order`, async s => {
    const x = [[SA, 'dca'], [AoD, 'aiw']];
    await s.meet(x[def], x[1 - def], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b });
    s.ok(await s.run('says', 'Bladed Stance'), 'not mentioned before the roll', 'status.bladed.hint');
    await s.run('openFight', { a: [4, 4, 4, 1, 1, 1], b: [4, 4, 4, 1, 1, 1] });
    const there = (await s.run('controls', 'Bladed')).some(b => !b.off);
    s.ok(there, 'the fight offers nothing for it');
    if (!there) return;
    for (const who of ['the attacker', 'both']) {
      await s.run('fightDo', 'n', 'strike');
      s.is((await s.run('controls', 'Bladed')).length, 0, `buttons for it after ${who} resolved a success`);
    }
    await s.run('openFight', { a: [4, 4, 4, 1, 1, 1], b: [4, 4, 4, 1, 1, 1] });
    await s.run('press', '#p-dice [data-a=d-bs]');
    s.is([(await s.run('fightLook')).turn, await s.run('fightCan')], [def, [['n', 'n']]], 'who acts and what is possible after the tap (1 = the defender)');
    const x2 = await s.run('fightDo', 'n', 'n');
    s.is([x2.turn, x2.tok], [0, [[0, 2], [0, 2]]], 'after the block the normal order begins with the attacker; successes left');
    s.is((await s.run('controls', 'Bladed')).length, 0, 'buttons for a second use');
    /* nothing to block: only a critical success of the enemy, only normal ones of the Assassin */
    await s.run('openFight', def ? { a: [6, 1, 1, 1, 1, 1], b: [4, 4, 1, 1, 1, 1] } : { a: [4, 4, 1, 1, 1, 1], b: [6, 1, 1, 1, 1, 1] });
    s.is((await s.run('controls', 'Bladed')).length, 0, 'buttons for it although nothing can be blocked');
  }]),
  ...[0, 1].map(def => ['retribution.' + (def ? 'defender' : 'attacker'), `Fanatical Retribution: incapacitated while ${def ? 'retaliating' : 'fighting'}, the Persecutor strikes with one of its unresolved successes`, async s => {
    const x = [[SA, 'pers'], [AoD, 'aiw']],
      put = [{ w: 1 }, null];
    await s.meet(x[def], x[1 - def], { active: 0, put: def ? put.reverse() : put });
    await s.run('act', 'fgt');
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b });
    await s.run('openFight', { a: [5, 5, 5, 1, 1, 1], b: [5, 5, 5, 1, 1, 1] });
    if (!def) await s.run('fightDo', 'n', 'strike');
    const y = await s.run('fightDo', 'n', 'strike'); // the enemy operative incapacitates the Persecutor
    s.is([y.left[def], y.done, y.turn], [y.left[def] > 0 ? 'incapacitated' : y.left[def], false, def], 'wounds of the Persecutor, fight over, player to act');
    s.is([...new Set((await s.run('fightCan')).map(m => m[1]))], ['strike'], 'what the Persecutor can do');
    const z = await s.run('fightDo', 'n', 'strike');
    s.is([z.left[1 - def] < y.left[1 - def], z.done], [true, true], 'the strike inflicts damage, fight over');
  }]),
  /* ---------- universal equipment ---------- */
  ...['Frag', 'Krak'].map(n => ['equipment.grenade', `${n} Grenade: a ranged weapon for every operative, as often as selected`, async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [[n.toLowerCase()]], active: 0 });
    s.is((await s.run('actions')).sht[2], '', 'Shoot action');
    await s.run('act', 'sht');
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
    s.ok((await s.run('weapons', 0)).some(w => new RegExp(n + ' grenade', 'i').test(w[0])), `the Shoot action is possible, but the ${n.toLowerCase()} grenade is not in the list of weapons: all values by hand, the number of uses is not counted`);
  }]),
  ['equipment.mines', 'Mines: D3+3 damage to the first operative within reach, once per battle', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [['mines']], active: 1 });
    const offered = async () => (await s.run('controls', 'Mines', '#step')).length > 0;
    s.ok(!(await offered()), 'offered before the operative has moved');
    await s.run('act', 'rep');
    if (!(await offered())) return s.no('after a move, the tracker does not ask whether the marker is within control range; wounds by hand');
    await s.run('tap', 'Mines');
    await s.run('tap', 'Cancel');
    s.ok(await offered(), 'not offered any more after "Cancel"');
    await s.run('tap', 'Mines');
    await s.run('d3', 2);
    s.is((await s.op(s.b)).w, 9, 'wounds after a D3 of 2');
    await s.run('act', 'dash');
    s.ok(!(await offered()), 'offered again although the marker is removed');
    /* any operative, from the Ploys & Equipment tab */
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [['mines']] });
    const w = (await s.op(s.a)).w;
    await s.run('show', 'ploy');
    s.ok((await s.run('controls', 'D3\\+3', '#side')).length, 'nothing rolls the damage in the Ploys & Equipment tab');
    await s.run('tap', 'Mines', '#side');
    await s.run('tapFor', 'f:pend', s.a);
    await s.run('d3', 1);
    s.is([w - (await s.op(s.a)).w, (await s.run('controls', 'Mines', '#side')).some(x => !x.off && /left/.test(x.text))], [4, false], 'damage to a friendly operative, second use');
  }],
  ['equipment.barricade', 'Portable Barricade: Move with Barricade is a 1AP action, treated as Reposition', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [['pbar']], active: 0 });
    const act = 'unique:Move with Barricade';
    if (!(await s.run('actions'))[act]) return s.no('the action is not in the list of actions (Reposition can be used instead, the shorter distance is not shown)');
    await s.run('act', act);
    s.is((await s.run('state')).act.ap, 1, 'AP');
    s.ok(/3"/.test(await s.run('text', '#step')), 'the distance (Move 5" less 2") is not shown');
    const x = await s.run('actions');
    s.is(['chg', 'fb'].filter(k => !x[k][2]).concat([x.rep, x[act]].filter(y => y && !y[2]).map(y => y[0])), [], 'possible after it although it counts as a Reposition');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'chg');
    s.ok((await s.run('actions'))[act][2], 'possible after a Charge');
  }],
  ['carry', 'Carrying a marker: shown, only one at a time, placed when incapacitated', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { active: 0 });
    await s.run('act', 'pick');
    s.ok((await s.op(s.a)).tok.carry && /Carried marker/.test(await s.run('shown', s.a)), 'not shown after Pick Up Marker');
    await s.run('end');
    await s.run('activate', s.a);
    s.ok((await s.run('actions')).pick[2], 'a second marker can be picked up');
    await s.run('act', 'place');
    s.ok(!(await s.op(s.a)).tok.carry, 'still carried after Place Marker');
    await s.run('end');
    await s.run('activate', s.a);
    s.ok((await s.run('actions')).place[2], 'Place Marker is possible without a carried marker');
  }],
  ['carry.dead', 'An incapacitated operative must place its marker', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { put: [{ w: 1, tok: { carry: 1 } }], active: 1 });
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Corrupted staff', defWeapon: 'Fists', a: [6, 6, 6, 6], b: [1, 1, 1, 1] });
    /* a hint in the step or the log, a question, or the token on the card of the incapacitated operative */
    const says = [(await s.run('text', '#step')).replace(/Pick Up Marker|Place Marker|Carried marker/g, ''), await s.run('shown', s.a)].concat((await s.run('state')).pend, (await s.run('state')).log);
    s.ok(says.some(x => /marker/i.test(x)), 'nothing reminds the players to place the marker of the incapacitated operative');
  }],
  /* ---------- once per Turning Point / once per battle ---------- */
  ['once.halo', 'Iron Halo: once per battle', async s => {
    await s.meet([PM, 'champ'], [AoD, 'cap'], { active: 0 });
    const x = { mode: 'shoot', att: s.a, def: s.b, weapon: 'Plasma pistol (standard)', a: [4, 4, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
    await s.run('aim', x);
    s.is((await s.run('help', 'Iron Halo', 1)).length, 1, 'boxes for Iron Halo');
    await s.run('shotNow', x);
    await s.run('press', '#p-dice [data-a=d-apply]');
    s.is((await s.op(s.b)).w, 12, 'wounds after ignoring one of two normal successes');
    await s.run('aim', x);
    s.is((await s.run('help', 'Iron Halo', 1)).length, 0, 'boxes for Iron Halo in the next attack');
    s.ok(/Iron Halo[^.]{0,40}used|used[^.]{0,40}Iron Halo/i.test(await s.run('shown', s.b)), 'the card of the Captain does not show that Iron Halo has been used');
  }],
  ['once.skull', 'Claim Skull: 1CP, once per Turning Point', async s => {
    await s.meet([GM, 'sk'], [AoD, 'iw'], { active: 0 });
    const c0 = (await s.run('state')).cp[0],
      kill = async k => {
        const id = await s.run('idOf', 1, k);
        await s.run('put', id, { w: 1 });
        await s.run('hit', { mode: 'fight', att: s.a, def: id, weapon: 'Great chainaxe', defWeapon: 'Fists', a: [6, 6, 6, 6], b: [1, 1, 1, 1] });
        return (await s.run('state')).cp[0] - c0;
      };
    s.is(await kill('iw'), 1, 'CP gained after the first kill');
    s.is(await kill('ig'), 1, 'CP gained after the second kill in the same Turning Point');
  }],
  ['once.miracle', 'Miracle: once per battle', async s => {
    await s.meet([SA, 'mira'], [AoD, 'cap'], { active: 1 });
    const x = { mode: 'fight', att: s.b, def: s.a, weapon: 'Power fist', defWeapon: 'Fists', a: [6, 6, 6, 6, 6], b: [1, 1] };
    await s.run('hit', x);
    let o = await s.op(s.a);
    s.is([o.w, o.dead], [1, false], 'wounds the first time');
    s.ok(/Miracle/.test(await s.run('shown', s.a)) && /Miracle[^.]*used/i.test(await s.run('shown', s.a)), 'the card of the Miraculist does not show that Miracle has been used');
    await s.run('hit', x);
    o = await s.op(s.a);
    s.is([o.w, o.dead], [0, true], 'wounds the second time');
  }],
  ['once.vitality', 'Putrescent Vitality: 2D6, a total of 7 heals 7, otherwise the highest; once per Turning Point', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 0 });
    const id = await s.run('idOf', 0, 'icon');
    await s.run('put', id, { w: 2 });
    await s.run('act', 'unique:Putrescent Vitality');
    await s.run('dice', [3, 4]);
    await s.run('target', id);
    s.is((await s.op(id)).w, 9, 'wounds after 3 + 4');
    await s.run('end');
    await s.run('activate', s.a);
    s.ok((await s.run('actions'))['unique:Putrescent Vitality'][2], 'possible twice per Turning Point');
    await s.nextTP();
    await s.run('activate', s.a);
    await s.run('put', id, { w: 2 });
    await s.run('act', 'unique:Putrescent Vitality');
    await s.run('dice', [2, 6]);
    await s.run('target', id);
    s.is((await s.op(id)).w, 8, 'wounds after 2 + 6 in the next Turning Point');
  }],
  ['once.bloodlust', 'Obsessive Bloodlust: right after a Fight action, not within control range of an enemy, once per Turning Point; afterwards it is within control range', async s => {
    const can = () => s.run('can', 'Obsessive Bloodlust');
    await s.meet([GM, 'asp'], [AoD, 'iw'], { active: 0 });
    s.is(await can(), null, 'offered before the Fight action');
    await s.run('act', 'fgt');
    await s.run('near', 1);
    s.is(await can(), null, 'offered within control range of an enemy operative');
    await s.run('near', 0);
    s.is(await can(), '', 'offered after the Fight action');
    await s.run('tap', 'Obsessive Bloodlust');
    s.ok((await can()) !== '', 'possible twice');
    s.ok(/within control range[^:]*: yes/.test(await s.run('text', '#step')), 'an enemy operative is within its control range after the Charge');
    s.is(await s.run('can', 'Rake'), '', 'Rake with this Charge');
    /* the moment is over with the next action */
    await s.meet([GM, 'asp'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('near', 0);
    await s.run('act', 'dash');
    s.is(await can(), null, 'offered after another action');
  }],
  ['once.leader', 'Heroic Leader: one firefight ploy for 0CP per Turning Point; not for Command Re-roll', async s => {
    const cp = async () => (await s.run('state')).cp[0],
      free = n => s.run('ploy', 0, n, 'Heroic Leader');
    await s.meet([AoD, 'cap'], [PM, 'mp'], { active: 0 });
    const c0 = await cp();
    await s.run('act', 'chg');
    await s.run('act', 'fgt');
    s.ok(await free('Command Re-roll'), 'a Command Re-roll is offered for 0CP');
    s.is(await free('Shock Assault'), '', 'Shock Assault for the Captain');
    s.is(await cp(), c0, 'CP after the free firefight ploy');
    await s.run('end');
    await s.run('activate', s.b, 'Engage');
    await s.run('act', 'sht');
    s.ok(await free('Transhuman Physiology'), 'a second free ploy in the same Turning Point');
    await s.run('end');
    await s.nextTP();
    await s.run('activate', s.b, 'Engage');
    await s.run('act', 'sht');
    const c1 = await cp();
    s.is(await free('Transhuman Physiology'), '', 'a free ploy in the next Turning Point, when the Captain is shot at');
    s.is(await cp(), c1, 'CP after it');
    await s.run('undo');
    s.is(await free('Transhuman Physiology'), '', 'the same after undo');
  }],
  ['once.leader.lost', 'Heroic Leader: the free ploy is only for the Captain', async s => {
    await s.meet([AoD, 'cap'], [PM, 'mp']);
    await s.run('activate', await s.run('idOf', 0, 'aiw'), 'Engage');
    await s.run('act', 'chg');
    await s.run('act', 'fgt');
    s.ok(await s.run('ploy', 0, 'Shock Assault', 'Heroic Leader'), 'offered for 0CP in the activation of another operative');
    const c = (await s.run('state')).cp[0];
    s.is(await s.run('ploy', 0, 'Shock Assault'), '', 'ploy');
    s.is((await s.run('state')).cp[0], c - 1, 'CP after a ploy for another operative');
  }],
  ['once.leader.doctrine', 'Heroic Leader: Combat Doctrine can be used when activating an operative, for its normal price', async s => {
    await s.meet([AoD, 'cap'], [PM, 'mp'], { active: 0 });
    s.ok(await s.run('hasPloy', 0, 'Combat Doctrine'), 'Combat Doctrine is not offered in the Firefight phase');
    const c = (await s.run('state')).cp[0];
    s.is(await s.run('ploy', 0, 'Combat Doctrine', 'Assault'), '', 'Combat Doctrine, Assault');
    s.is((await s.run('state')).cp[0], c - 1, 'CP');
    s.ok(/Combat Doctrine/.test(await s.run('shown', s.a)), 'the doctrine is not among the effects of the operative');
    s.ok(await s.run('ploy', 0, 'Combat Doctrine', 'Tactical'), 'possible twice');
    await s.run('end');
    await s.nextTP();
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'rep');
    s.ok(await s.run('ploy', 0, 'Combat Doctrine', 'Assault'), 'possible after the first action');
  }],
  ['once.leader.adjust', 'Heroic Leader: Adjust Doctrine for 0CP in the activation of any operative, if Combat Doctrine was used', async s => {
    await s.meet([AoD, 'cap'], [PM, 'mp'], { ploys: [['Combat Doctrine'], []], choice: { 'Combat Doctrine': 'Assault' } });
    await s.run('activate', await s.run('idOf', 0, 'aiw'), 'Engage');
    const c = (await s.run('state')).cp[0];
    s.is(await s.run('ploy', 0, 'Adjust Doctrine', 'Heroic Leader'), '', 'Adjust Doctrine');
    s.is((await s.run('state')).cp[0], c, 'CP');
  }],
  ['once.declamation', 'Commanding Declamation: D6 higher than the APL; only once it worked it is used up', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { active: 1, equip: [[], ['stun']] });
    await s.run('dice', [3]);
    await s.run('tap', 'Roll Commanding Declamation');
    s.ok(/no effect/.test(await s.run('text', '#step')), 'a 3 against APL 3 works');
    await s.run('dice', [4]);
    await s.run('tap', 'Roll Commanding Declamation');
    s.ok(/cannot perform/.test(await s.run('text', '#step')), 'a 4 against APL 3 does not work');
    /* the action is not performed, its AP are spent, and it is impossible for the rest of the activation; other actions are not */
    const left = async () => +(/(\d) of \d left/.exec(await s.run('text', '#step')) || [])[1];
    await s.run('tap', 'Shoot');
    s.is(await s.run('can', 'Roll Commanding Declamation'), null, 'still offered after it worked');
    s.is(await left(), 2, 'AP left of 3 after a stopped Shoot action');
    const l = await s.run('actions');
    s.is(['sht', 'chg', 'rep', 'unique:Stun Grenade'].map(k => !(l[k] || [0, 0, 'missing'])[2]), [false, true, true, true], 'Shoot, Charge, Reposition, Stun Grenade possible afterwards');
    await s.run('act', 'rep');
    s.is([await left(), (await s.run('actions')).sht[2]], [1, l.sht[2]], 'AP left and reason against Shoot after a Reposition');
  }],
  ['once.declamation.counter', 'Commanding Declamation: a counteraction ends', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { order: 'Engage' }] });
    await s.run('counter', s.b);
    await s.run('dice', [4]);
    await s.run('tap', 'Roll Commanding Declamation');
    await s.run('tap', 'Shoot');
    s.is((await s.run('state')).act, null, 'operative that is still counteracting');
  }],
  ['once.devotion', 'Imperial Cult Devotion: once per Turning Point', async s => {
    await s.meet([SA, 'reli'], [AoD, 'cap'], { active: 1 });
    const kill = async k => {
      const id = await s.run('idOf', 0, k);
      await s.run('hit', { mode: 'fight', att: s.b, def: id, weapon: 'Power fist', defWeapon: 'Chainsword', a: [6, 6, 6, 6, 6], b: [1, 1, 1, 1] });
    };
    await kill('prea');
    s.is((await s.run('state')).pend.filter(p => /Devotion/.test(p)).length, 1, 'offered after the first kill');
    await s.run('tap', 'Perform the free action');
    await s.run('tapOrder', 'Conceal');
    await s.run('act', 'dash');
    await s.run('tap', 'Remove ');
    await kill('miss');
    s.is((await s.run('state')).pend.filter(p => /Devotion/.test(p)).length, 0, 'offered after the second kill');
  }],
  ['once.equipment', 'Equipment that works once per Turning Point: used state is kept and reset', async s => {
    for (const [team, op, l] of [[AoD, 'iw', ['Purity Seals', 'Tilting Shields', 'Auspex']], [GM, 'asp', ['Chaos Sigil', 'Wrist Chains']], [SA, 'prea', ['Sanctification Orbs', 'Purity Seals', 'Imperial Cult Symbols']]]) {
      await s.meet([team, op], [team === AoD ? PM : AoD, team === AoD ? 'mp' : 'iw'], { equip: [l], active: 0 });
      for (const n of l) s.ok(await s.run('usable', 0, n), `no button marks ${n} (${team}) as used in this Turning Point`);
      const tap = async () => /used/.test(await s.run('useEquipment', 0, l[0]));
      s.is([await tap(), await tap(), await tap()], [true, false, true], `${l[0]} is used after one, two and three taps`);
      await s.nextTP();
      s.ok(await tap(), `${l[0]} is not ready again in the next Turning Point`);
    }
  }],
  ['once.auspex', 'Auspex: a tick without a shot is no use; after a shot it lasts until the end of the activation', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { equip: [['Auspex']], active: 0 });
    const aim = (mode, att) => s.run('aim', { mode, att, def: s.b, c: mode === 'shoot' ? { cover: 'none', obscured: 1 } : {} }),
      boxes = async (att = s.a) => {
        await aim('shoot', att);
        return (await s.run('help', 'Auspex')).length;
      };
    s.is(await boxes(), 1, 'boxes for an obscured target');
    await aim('fight', s.a);
    s.is(await boxes(), 1, 'boxes after a change to Fight and back without a shot');
    await s.run('press', '#p-dice [data-a=d-roll]');
    await s.run('press', '#p-dice [data-a=d-apply]');
    await aim('fight', s.a);
    s.is(await boxes(), 1, 'boxes for another shot in the same activation');
    await s.run('end');
    const x = (await s.run('state')).ops[0].map(o => o.id).find(id => id !== s.a);
    await s.run('activate', x, 'Engage');
    s.is(await boxes(x), 0, 'boxes for the next operative in the same Turning Point');
    await s.nextTP();
    await s.run('activate', x, 'Engage');
    s.is(await boxes(x), 1, 'boxes in the next Turning Point');
  }],
  ['once.auspex.guided', 'Auspex in the guided Shoot action: given back when it is cancelled, used when it is resolved by hand', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { equip: [['Auspex']], active: 0 });
    const press = q => s.run('press', '#step ' + q),
      offered = async () => {
        await s.run('act', 'sht', 1);
        await press(`[data-a=at-tg][data-id="${s.b}"]`);
        await press('[data-df="cond.obs"]');
        return /Auspex: the target/.test(await s.run('text', '#step'));
      };
    s.ok(await offered(), 'not offered for an obscured target');
    await press('[data-df="cond.ausp"]');
    await press('[data-a=at-cancel]');
    s.ok(await offered(), 'not offered again after a cancelled action');
    await press('[data-df="cond.ausp"]');
    await press('[data-a=at-hand]');
    await press('[data-a=at-done]');
    await s.run('end');
    await s.run('activate', (await s.run('state')).ops[0].map(o => o.id).find(id => id !== s.a), 'Engage');
    s.ok(!(await offered()), 'offered again in the next activation of the same Turning Point');
  }],
  ['limited', 'Limited x: the uses of a weapon are counted', async s => {
    const l = [];
    s.t.data.teams.forEach(x => x.ops.forEach(o => o.wp.forEach(w => /Limited (\d)/.test(w[6]) && l.push([x.key, o, w]))));
    for (const [team, o, w] of l) {
      if (/^(Pulsa rokkit|Fuel tank|Gheistskull detonator)$/.test(w[0])) continue; // only after a marker, or when its owner is incapacitated: stories in kits/
      await s.meet([team, o.k], [team === AoD ? PM : AoD, team === AoD ? 'mp' : 'iw'], { active: 0 });
      const mode = w[1] === 'R' ? 'shoot' : 'fight',
        n = +/Limited (\d)/.exec(w[6])[1],
        x = { mode, att: s.a, def: s.b, weapon: w[0], defWeapon: 'Fists', a: [1, 1, 1, 1], b: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
      if (/Detonate/.test(w[6]) && team !== 'wrecka-krew') await s.run('act', 'place'); // the Mine marker
      for (let i = 0; i < n; i++) await s.run('hit', x);
      await s.run('aim', { mode, att: s.a, def: s.b });
      const y = (await s.run('weapons', 0)).find(z => z[0] === w[0]);
      s.ok(!y || y[1], `${w[0]} (${o.n}, ${w[6].match(/Limited \d/)[0]}) can be used again after ${n} use${n > 1 ? 's' : ''}`);
    }
  }],
  ['limited.action', 'Limited x: one use per action, however many targets it has; an action that is taken back is no use', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [['frag']], active: 0 });
    const l = (await s.run('state')).ops[1].map(o => o.id).filter(id => id !== s.b),
      aim = async () => {
        await s.run('act', 'sht', 1);
        await s.run('press', `#step [data-a=at-tg][data-id="${s.b}"]`);
      },
      left = async () => {
        await aim();
        const t = /Frag grenade[^A-Z]*?(\d) left/.exec(await s.run('text', '#step'));
        await s.run('press', '#step [data-a=at-cancel]');
        return t ? +t[1] : 0;
      },
      two = async () => {
        await aim();
        await s.run('press', '#step [data-a=d-wp][data-n="Frag grenade"]');
        await s.run('guidedShot');
        await s.run('guidedShot', l[0]);
        await s.run('press', '#step [data-a=at-next]');
      };
    s.is(await left(), 2, 'uses at the start');
    await two();
    s.is(await s.run('takeBack', 'Shoot'), true, 'the action can be taken back');
    s.is(await left(), 2, 'uses after the action was taken back');
    await two();
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    s.is(await left(), 1, 'uses after one action with two targets');
  }],
  ['limited.own', 'Grenadier: its own grenades are not counted, those of the kill team stay for the others', async s => {
    for (const [team, op, foe] of [[AoD, 'aig', [PM, 'mp']], [PM, 'bomb', [AoD, 'iw']]]) {
      await s.meet([team, op], foe, { equip: [['krak']], active: 0 });
      const x = { mode: 'shoot', att: s.a, def: s.b, weapon: 'Krak grenade', a: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
      for (let i = 0; i < 3; i++) await s.run('hit', x);
      await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
      s.is([...new Set((await s.run('weapons', 0)).filter(w => w[0] === 'Krak grenade').map(w => w[1]))], [false], `${op}: a fourth krak grenade`);
      s.is((await s.run('eq', 0)).krak, 2, `${op}: krak grenades left for the others`);
    }
  }],
  ['limited.blight', 'Blight Grenades: at most twice per battle', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { equip: [['Blight Grenades']], active: 0 });
    for (let i = 0; i < 2; i++) await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Blight grenade', a: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
    const y = (await s.run('weapons', 0)).find(z => z[0] === 'Blight grenade');
    s.ok(!y || y[1], 'can be used a third time');
  }],
  /* ---------- ploys over the Turning Point ---------- */
  ['ploy.ends', 'Strategy ploys end with the Turning Point; Adaptive Tactics gives the original tactic back', async s => {
    await s.meet([AoD, 'iw'], [PM, 'mp'], { ploys: [['Adaptive Tactics'], []], choice: { 'Adaptive Tactics': 'Hardy' }, tactics: [['Mobile', 'Aggressive'], []] });
    s.ok(/Hardy/.test(await s.run('shown', s.a)), 'the new Chapter Tactic is not shown');
    await s.nextTP();
    const x = await s.run('shown', s.a);
    s.ok(!/Hardy|Adaptive/.test(x) && /Aggressive/.test(await s.run('card', s.a)), 'the ploy is still shown in the next Turning Point');
  }],
  ['hot', 'Hot: after the attack one D6 below the Hit stat inflicts twice the result', async s => {
    await s.meet([AoD, 'cap'], [PM, 'mp'], { active: 0 });
    const x = { mode: 'shoot', att: s.a, def: s.b, weapon: 'Plasma pistol (supercharge)', a: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
    await s.run('aim', x);
    await s.run('shotNow', x);
    await s.run('dice', [2]);
    await s.run('press', '#p-dice [data-a=d-hot]');
    await s.run('press', '#p-dice [data-a=d-apply]');
    s.is((await s.op(s.a)).w, 11, 'wounds of the shooter after a 2');
    await s.run('aim', x);
    await s.run('shotNow', x);
    await s.run('press', '#p-dice [data-a=d-apply]');
    s.ok(/Hot/.test(await s.run('text', '#p-dice')) || /Hot/.test(await s.run('text', '#step')), 'the Hot roll can be forgotten: after "Apply damage" it is neither rolled nor asked for');
  }],
  ['hot.kill', 'Hot can incapacitate the shooter and ends its activation', async s => {
    await s.meet([AoD, 'cap'], [PM, 'mp'], { put: [{ w: 2 }], active: 0 });
    const x = { mode: 'shoot', att: s.a, def: s.b, weapon: 'Plasma pistol (supercharge)', a: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
    await s.run('aim', x);
    await s.run('shotNow', x);
    await s.run('dice', [2]);
    await s.run('press', '#p-dice [data-a=d-hot]');
    await s.run('press', '#p-dice [data-a=d-apply]');
    const o = await s.op(s.a);
    s.is(o.dead, true, 'incapacitated');
    s.is((await s.run('state')).act, null, 'active operative', 'state.activeDead');
  }],
  ['persecutor', 'Merciless Castigation: free second Fight only if nobody was incapacitated', async s => {
    await s.meet([SA, 'pers'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Eviscerator', defWeapon: 'Fists', a: [1, 1, 1, 1], b: [1, 1, 1, 1] });
    let a = (await s.run('actions')).fgt;
    s.is([a[1], a[2]], [0, ''], 'second Fight when both are still there: cost, reason against it');
    await s.meet([SA, 'pers'], [AoD, 'iw'], { put: [null, { w: 1 }], active: 0 });
    await s.run('act', 'fgt');
    await s.run('hit', { mode: 'fight', att: s.a, def: s.b, weapon: 'Eviscerator', defWeapon: 'Fists', a: [6, 6, 6, 6], b: [1, 1, 1, 1] });
    a = (await s.run('actions')).fgt;
    s.ok(a[2], 'the free second Fight is offered although the enemy operative was incapacitated');
  }],
  ['medikit', 'Medikit: up to 2D3 wounds', async s => {
    await s.meet([SA, 'salv'], [AoD, 'iw'], { active: 0 });
    const id = await s.run('idOf', 0, 'prea');
    await s.run('put', id, { w: 2 });
    await s.run('act', 'unique:Medikit');
    await s.run('target', id);
    await s.run('d3', 6);
    s.is((await s.op(id)).w, 7, 'wounds, not more than at the start');
  }],
  ['orator', 'ORATOR: must be the Confessor while it is alive; the keyword is shown and lost with the operative', async s => {
    await s.meet([SA, 'conf'], [AoD, 'cap'], { ploys: [['ORATOR'], []], active: 1 });
    s.ok(/ORATOR/.test(await s.run('shown', s.a)), 'not shown');
    await s.run('hit', { mode: 'fight', att: s.b, def: s.a, weapon: 'Power fist', defWeapon: 'Mace of Censure', a: [6, 6, 6, 6, 6], b: [1, 1, 1, 1] });
    await s.run('aim', { mode: 'shoot', att: s.b, def: await s.run('idOf', 0, 'prea') });
    s.ok(!/ORATOR: Sanctifier Confessor/.test(await s.run('text', '#p-dice')), 'the incapacitated Confessor is still shown as ORATOR');
  }],
  ['self', 'An operative is always within range of itself: the boxes start ticked for the ORATOR and the Drill Abbot, not for others', async s => {
    const on = k => s.run('count', `#p-dice input[data-df="opt.1.${k}"]:checked`);
    await s.meet([SA, 'conf'], [AoD, 'iw'], { ploys: [['ORATOR'], []], active: 1 });
    await s.run('aim', { mode: 'shoot', att: s.b, def: s.a });
    s.is(await on('red4'), 1, 'Sermon for the ORATOR');
    await s.run('aim', { mode: 'shoot', att: s.b, def: await s.run('idOf', 0, 'prea') });
    s.is(await on('red4'), 0, 'Sermon for another operative');
    for (const [k, v] of [['drill', 1], ['prea', 0]]) {
      const id = await s.run('idOf', 0, k);
      await s.run('put', id, { w: 2 });
      await s.run('aim', { mode: 'fight', att: s.b, def: id });
      s.is([await s.run('count', '#p-dice input[data-df="opt.1.sch"]'), await on('sch')], [1, v], 'Drill Abbot, box and tick for ' + k);
    }
  }],
  ['texts', 'Ecclesiarchy Texts: 3D6 below the wounds of the ORATOR in the Ready step gives 1CP', async s => {
    await s.meet([SA, 'conf'], [AoD, 'iw'], { equip: [['Ecclesiarchy Texts']], ploys: [['ORATOR'], []] });
    await s.run('go', 'ready', 2, {});
    s.ok(/Ecclesiarchy/.test(await s.run('text', '#step')), 'not mentioned in the Ready step of Turning Point 2');
  }],
  ['cadaver', 'Bloody Cadaver: Gore Tank +1 in the Ready step', async s => {
    await s.meet([GM, 'asp'], [AoD, 'iw'], { equip: [['Bloody Cadaver']] });
    await s.run('go', 'ready', 2, {});
    s.ok(/Cadaver/.test(await s.run('text', '#step')), 'not mentioned in the Ready step of Turning Point 2 (only a short message when a marker was placed on the map)');
  }],
  ['markers', 'Markers of equipment and ploys can be placed only when the equipment was selected or the ploy is in use', async s => {
    for (const x of s.t.data.teams.filter(x => x.markers.length))
      for (const m of x.markers) {
        if (/^(Tunnel Marker [1-4]|Gas Marker)$/.test(m)) continue; // after a gambit: stories in teams.cjs
        /* there only after an action, a gambit, the set-up or a loss (that they appear then: stories/*.cjs), so never at the start */
        const later = /^(Drop Marker|Neutron Fallout|Manifestation|Haywire Mine|Trip Alarm|Booby Trap|Storm|Grisly|Poison Objective|Warp|Temporal Flux|Obelisk Node|Reanimation|Despair|Countertemporal Nanomine|Attack|Defence|Weld Shut|Breach|Malefic Vortex|Nuncio-aquila|Techno-curse|Shadow Portal|Weave Darkness|Auto-broadcaster|Pulsa|Demolition|Pan Spectral Scan|Utility Grenade|Explosive Traps|Fallen Kin|Ambush|Pech’ra|Clearance Sweep|Claim)\b/.test(m);
        const eq = x.eq.includes(m),
          ploy = x.ploys.some(p => p[0] === m);
        for (const on of [0, 1]) {
          await s.run('start', { teams: [x.key, x.key === AoD ? PM : AoD], equip: [eq && on ? { ['f:' + m]: 1 } : {}] }, 'fire', { ploys: [ploy && on ? [m] : [], []] });
          s.is((await s.run('markers', 0)).includes(m), !later && !(/^(brood-brother|inquisitorial-agent)$/.test(x.key) && /Explosives|Mine/.test(m)) && (!!on || !(eq || ploy)), `${x.key}: ${m} ${on ? 'selected' : 'not selected'}: the marker is offered`);
        }
      }
  }],
  ['npo', 'Statuses on NPOs: Poison, Blaze and Stun work in the games against NPOs', async s => {
    for (const [team, op, tok] of [[PM, 'mp', 'poison'], [SA, 'prea', 'blaze']]) {
      await s.run('start', { mode: 'pve', teams: [team, ''], rosters: [roster(s.t.data, team, op)] }, 'fire');
      const x = await s.run('state'),
        n = x.ops[1][0];
      s.a = await s.run('idOf', 0, op);
      await s.run('activate', s.a, 'Engage');
      if (tok === 'poison') {
        await s.run('act', 'unique:Poisonous Miasma');
        await s.run('target', n.id);
        s.ok((await s.op(n.id)).tok.poison, 'Poisonous Miasma gives an NPO no Poison token');
      } else await s.run('put', n.id, { tok: { blaze: 1 } });
      await s.run('activate', n.id);
      if (tok === 'poison') s.is((await s.op(n.id)).w, n.w - 1, 'wounds of an NPO with Poison after activation');
      else {
        s.ok((await s.run('asks')).some(q => /Blaze/.test(q)), 'no D3 for Blaze when an NPO is activated');
        s.ok(/Blaze/.test(await s.run('shown', n.id)), 'Blaze is not shown on an NPO');
      }
    }
  }],
];

const GROUPS = {
  tokens: [TOKENS, 'Poison, Blaze and Doused in scripted games: gained, acting on activation, removed'],
  stats: [STATS, 'changes of APL, Move and dice in scripted games: how long they last, limits, shown on the screen'],
  gore: [GORE, 'Gore Tank, Sanguavitae and the rules of the Goremongers in scripted games'],
  limits: [LIMITS, 'markers, once per Turning Point or battle, limited weapons, ploys over time, NPOs in scripted games'],
};
module.exports.parts = Object.entries(GROUPS).map(([g, [stories, what]]) => ({
  name: 'status ' + g,
  what,
  async run(t) {
    const app = await t.app();
    await tell(t, app, stories, 'status');
  },
}));
/* plays stories; every broken expectation is a finding with the id of the story */
async function tell(t, app, stories, prefix, more) {
  const only = process.env.STRESS_STORY; // regular expression: only these stories, while working on them
  for (const [id, what, f] of stories) {
    if (only && !new RegExp(only).test(id)) continue;
    const s = Object.assign(new Story(t, app), more);
    t.seen(id);
    try {
      await f(s);
    } catch (e) {
      s.no('the story breaks off: ' + String(e.message).split('\n')[0].replace(/^page.evaluate: (Error: )?/, ''));
    }
    t.log(id + ': ' + s.bad.map(b => b[0]).join('; '));
    s.bad.forEach(([b, cause]) => t.find(cause || prefix + '.' + id, `${what}. ${b}`, b));
  }
}
module.exports.stories = Object.values(GROUPS).flatMap(g => g[0]);
module.exports.Story = Story;
module.exports.tell = tell;

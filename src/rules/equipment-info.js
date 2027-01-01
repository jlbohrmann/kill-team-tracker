/* rules/equipment-info: Long equipment explanations */
/* own words, after the official rules */
const EQ_SET =
  'Before the battle, set up on the killzone floor wholly within your territory, more than 2" from other equipment terrain features, access points and Accessible terrain.';
const EQX = {
  ammo: {
    t: 'Marker',
    e: [
      'Before the battle, place an Ammo Cache marker wholly within your territory.',
      'Mission action <b>Ammo Resupply (0AP)</b>: an Ammo Cache marker the operative controls is used for this TP. Until the start of the next TP, whenever this operative shoots with a weapon from its datacard, you can re-roll one of its attack dice.',
      "Not while within control range of an enemy operative, only at your own marker, and only if it hasn't been used this TP.",
    ],
  },
  razor: {
    t: 'Terrain: Exposed, Obstructing',
    e: [EQ_SET, '<b>Obstructing:</b> when an operative crosses the wire within 1" of it, the distance counts as 1" more.'],
  },
  comms: {
    t: 'Marker',
    e: [
      'Before the battle, place a Comms Device marker wholly within your territory.',
      'While a friendly operative controls it, the distances of its SUPPORT rules are increased by 3" for friendly operatives ("within 6"" becomes "within 9"").',
      "Your opponent's Comms Device markers are of no use to you.",
    ],
  },
  mines: {
    t: 'Marker',
    e: [
      'Before the battle, place a Mines marker wholly within your territory, more than 2" from other markers, access points and Accessible terrain.',
      'The first time the marker is within the control range of an operative, from either side, remove it and that operative suffers D3+3 damage.',
    ],
  },
  lbar: { t: 'Terrain: Light, feet Insignificant and Exposed', e: ['Two light barricades.', EQ_SET] },
  hbar: {
    t: 'Terrain: Heavy',
    e: [
      'One heavy barricade.',
      'Before the battle, set up on the killzone floor wholly within 4" of your drop zone, more than 2" from other equipment terrain features, access points and Accessible terrain.',
    ],
  },
  ladder: {
    t: 'Terrain: Insignificant, Exposed',
    e: [
      'Two ladders. Before the battle, set them up upright wholly within your territory against terrain at least 2" tall, more than 2" from other equipment terrain features and more than 1" from doors and access points.',
      'Operatives can move through ladders (but not finish on them) or climb them.',
      'Once per action: if an operative climbs the terrain feature the ladder is against, and the ladder is within its control range the whole time, the vertical distance counts as 1". If it then continues climbing something else, that counts as normal.',
    ],
  },
  pbar: {
    t: 'Terrain: Light, Protective, Portable',
    e: [
      'One portable barricade, feet Insignificant and Exposed. ' + EQ_SET,
      '<b>Protective:</b> an operative in cover from the barricade improves its save by 1 (to a maximum of 2+).',
      "<b>Portable:</b> it only provides cover while an operative is connected to it and the shield is between that operative and the shooter (the feet don't count). Connected means: it is on the inside of the barricade (Rules Commentary Nov. 2026).",
      'Action <b>Move with Barricade (1AP)</b>: like Reposition, but no more than Move −2", without climbing, dropping, jumping or being relocated by team rules. Then the barricade is set up against it again, not within 2" of other equipment terrain features, access points or Accessible terrain; if that isn\'t possible, it is removed. Counts as Reposition. Not while within control range of an enemy operative and not during an activation with Fall Back or Charge.',
    ],
  },
  smoke: {
    t: 'Utility Grenades',
    e: [
      'With this option you select two utility grenades: 2 smoke, 2 stun or 1 of each. That is how often your team can perform the respective action during the battle.',
      'Action <b>Smoke Grenade (1AP)</b>: place a smoke marker within 6" of the operative, visible to it or on the Vantage surface of a visible terrain feature. The smoke extends 1" horizontally and unlimited upwards, but not downwards.',
      'An operative wholly within the smoke is obscured to operatives more than 2" away, and vice versa. When shooting an enemy operative wholly within the smoke, Piercing 2 becomes Piercing 1 and Piercing Crits 2 becomes Piercing Crits 1, unless the two are within 2" of each other.',
      'In the Ready step of the next Strategy phase, roll a D3: the marker is removed after that many activations, at the latest at the end of the TP.',
      'Not while within control range of an enemy operative.',
    ],
  },
  stun: {
    t: 'Utility Grenades',
    e: [
      'With this option you select two utility grenades: 2 smoke, 2 stun or 1 of each. That is how often your team can perform the respective action during the battle.',
      'Action <b>Stun Grenade (1AP)</b>: select an enemy operative visible within 6". It and each other operative within 1" of it takes a stun test: D6, on a 3+ (2+ if it is a valid target for the thrower) it has APL −1 until the end of its next activation.',
      'Not while within control range of an enemy operative.',
    ],
    n: 'With the official errata from November 2026 (2+ against valid targets).',
  },
  frag: {
    t: 'Explosive Grenades',
    e: [
      'With this option you select two explosive grenades: 2 frag, 2 krak or 1 of each. That is how often your team can use the respective weapon during the battle.',
      '<b>Frag grenade</b>: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate.',
    ],
  },
  krak: {
    t: 'Explosive Grenades',
    e: [
      'With this option you select two explosive grenades: 2 frag, 2 krak or 1 of each. That is how often your team can use the respective weapon during the battle.',
      '<b>Krak grenade</b>: Atk 4, Hit 4+, Dmg 4/5, Range 6", Piercing 1, Saturate.',
    ],
  },
  breach: {
    t: 'Rule',
    e: [
      'Once per battle, when a friendly operative performs the Breach action: it costs 1 less AP (minimum 1AP), and it can perform it as if its datacard had “Breach Marker”.',
      'Breach actions exist in killzones with close quarters rules, such as Gallowdark and Tomb World.',
    ],
  },
};
const FEX = {};
const EQGEN =
  "Before the battle, each player selects up to four equipment options in secret, mixed from the universal equipment and their team's faction equipment. Each option only once. Utility Grenades and Explosive Grenades are one option each with two grenades. Equipment set up before the battle is set up alternately piece by piece, the player with the initiative first.";
function eqInfo(k) {
  if (k === 'gen')
    return {
      t: 'Equipment',
      s: 'Core Rules',
      h: `<p>${esc(EQGEN)}</p>${srcLine('equip')}`,
    };
  const e = EQUIP.find(x => x[0] === k);
  const X = EQX[k];
  if (!e) return null;
  return {
    t: e[1].replace(/^(Utility|Explosive): /, ''),
    s: 'Universal equipment' + (X && X.t ? ' · ' + esc(X.t) : ''),
    h: `${X ? `<ul class="rl">${X.e.map(z => `<li>${z}</li>`).join('')}</ul>${X.n ? `<p class="hint">${esc(X.n)}</p>` : ''}` : `<p>${esc(e[3])}</p>`}${srcLine('equip')}`,
  };
}
function feInfo(team, n) {
  const td = TD[team];
  if (!td) return null;
  const e = td.eq.find(x => x[0] === n);
  if (!e) return null;
  const X = FEX[team] && FEX[team][n];
  return {
    t: n,
    s: 'Faction equipment · ' + esc(TEAM[team] || team),
    h: `${X ? `<ul class="rl">${X.map(z => `<li>${z}</li>`).join('')}</ul>` : `<p>${esc(e[1])}</p>`}${srcLinks(team)}`,
  };
}

function infoContent(k) {
  if (k === 'src' || /^fx\|/.test(k)) return fxInfo(k);
  {
    const x0 = ssInfo(k);
    if (x0) return x0;
  }
  const r = String(k).split('|');
  const ty = r[0];
  if (ty === 'vdr') return K.door(r[1]);
  if (ty === 'mlog') return mlInfo();
  if (ty === 'free') return freeInfo();
  if (ty === 'rr') return r[3] ? freeDo(() => rrInfo(r[1], +r[2])) : rrInfo(r[1], +r[2]);
  if (ty === 'nm' || ty === 'nd' || ty === 'nr') return nInfo(r);
  if (ty === 'tok') return tokInfo(r);
  if (ty === 'su') return suInfo(r);
  if (ty === 'eq') return eqInfo(r[1]);
  if (ty === 'ua') return uaInfo(r[1]);
  if (ty === 'fe') return feInfo(r[1], r.slice(2).join('|'));
  if (ty === 'p') return ployInfo(+r[1], r.slice(2).join('|'));
  if (ty === 'o') return opInfo(r[1], r.slice(2).join('|'));
  if (ty === 'kw') return kwInfo(r[1]);
  if (/^(tp|tf|tr|ta|cdx|na|kz|ms|xr|wrs)$/.test(ty)) return glInfo(r);
  if (ty === 'opt') return optInfo(r);
  if (ty === 'ctx') {
    const v = r.slice(1).join('|');
    if (!CTX[v]) return null;
    return {
      t: v,
      s: 'Chapter Tactic · Angels of Death',
      h: `<p>${esc(CTX[v])}</p><p class="hint">Each Angels of Death kill team selects a primary and a secondary Chapter Tactic; all its operatives have both. A Sergeant with Chapter Veteran has one more.</p>${srcLinks('angel-of-death')}`,
    };
  }
  if (ty === 'g' || ty === 'cr') {
    const q = GENX[ty === 'cr' ? 'cr' : r[1]];
    if (!q) return null;
    return {
      t: q[0],
      s: ty === 'cr' ? 'Firefight Ploy · 1CP · Core Rules' : 'Approved Ops',
      h: `<p>${esc(q[1])}</p>${r[1] === 'kill' ? killTable(true) : ''}${srcLine(ty === 'cr' ? CR + '#Ploys' : pkKey())}`,
    };
  }
  if (ty === 'ch') {
    const s = +r[1],
      pl = r[2],
      v = r.slice(3).join('|');
    const X = plx(s, pl);
    const d = X && X.ch ? (X.ch.find(z => z[0] === v) || [])[1] : '';
    const isCD = pl === 'Combat Doctrine',
      isCT = pl === 'Adaptive Tactics';
    const note = isCD
      ? 'Combat Doctrine is a Strategy Ploy and applies to all your Angels of Death operatives until the end of the Turning Point. With the Adjust Doctrine Firefight Ploy you change the doctrine during an activation.'
      : isCT
        ? 'You select the primary and secondary Chapter Tactic when assembling your team; in tournaments they stay the same every battle. Adaptive Tactics swaps the secondary one until the end of the Turning Point.'
        : '';
    return {
      t: v,
      s: isCD ? 'Combat Doctrine' : isCT ? 'Chapter Tactic' : esc(pl),
      h: `<p>${esc(chText(pl, v, d))}</p>${note ? `<p class="hint">${esc(note)}</p>` : ''}${srcLinks(S.cfg.p[s] && S.cfg.p[s].team)}`,
    };
  }
  if (ty === 'cts')
    return {
      t: 'Chapter Tactics',
      s: 'Faction rule · Angels of Death',
      h: `<p>When assembling your team you select a primary and a secondary Chapter Tactic, which all your Angels of Death operatives have for the battle. Selecting the same Tactic twice achieves nothing. In tournaments both stay the same every battle; Adaptive Tactics swaps the secondary one until the end of the Turning Point.</p>${ctDet()}${srcLinks('angel-of-death')}`,
    };
  /* Reset in the Menu, always there, and in the setup (Herbert, 1 Jan 2027): asks twice and keeps only the favourite teams */
  if (ty === 'reset')
    return {
      t: 'Reset everything?',
      s: g() ? 'The current game ends' : 'Start from scratch',
      h: `<p>This deletes on this device:</p><ul class="rl">${g() ? '<li>the current game with its history and scoring</li>' : ''}<li>all settings: game mode, mission pack, map, names, kill teams, Tac Ops, operatives and equipment</li><li>the selections of the free mode and of the dice</li><li>the rosters, ploys and weapons remembered for each team</li><li>the match log, the simple score and the tutorial progress</li></ul><p><b>Your favourite teams stay.</b></p>${$('x-name') ? '<p>To keep a game or the match log, save a backup in the Menu first.</p>' : ''}<div class="row" style="margin-top:12px"><button class="pri warn" data-a="info" data-k="reset2">Yes, reset everything</button><button data-a="info-x">Cancel</button></div>`,
    };
  /* the second warning. Cancel stands first here, so that two quick taps on the same place delete nothing */
  if (ty === 'reset2')
    return {
      t: 'Are you sure?',
      s: 'Second warning',
      h: `<p>${g() ? 'The game in progress ends and everything' : 'Everything'} except your favourite teams is deleted. This can't be undone.</p><div class="row" style="margin-top:12px"><button data-a="info-x">Cancel</button><button class="pri warn" data-a="resetall-go">Reset now</button></div>`,
    };
  /* from the setup straight into the new game */
  if (ty === 'newstart')
    return {
      t: 'Start a new game?',
      s: 'The current game is replaced',
      h: `<p>The current game is deleted with its scoring and history. This can't be undone.</p><p>${
        lateSel()
          ? 'The new game uses the game mode, mission and map selected here. Names, kill teams, Tac Ops and equipment are reset.'
          : 'The new game uses everything selected here in the setup.'
      }${$('x-name') ? ' To keep the current game, save a backup in the Menu first.' : ''}</p><div class="row" style="margin-top:12px"><button class="pri warn" data-a="start">Yes, new game</button><button data-a="info-x">Cancel</button></div>`,
    };
  return null;
}
let INFO_RET = null,
  INFO_CUR = null,
  INFO_ST = [],
  INFO_SRC = false, // opened from the Rules tab: with its source, also in the boxes opened from this one
  INFO_AT = null; // what was tapped last
['click', 'keydown'].forEach(t => document.addEventListener(t, e => (INFO_AT = e.target), true));
function showInfo(k, back) {
  if ($('info').hidden) INFO_SRC = !!(INFO_AT && INFO_AT.closest && INFO_AT.closest('#p-rules'));
  const c = srcOn(INFO_SRC, () => infoContent(k));
  if (!c) return;
  const m0 = $('info');
  if (!back) {
    if (m0 && !m0.hidden && INFO_CUR && INFO_CUR !== k) INFO_ST.push(INFO_CUR);
    else if (m0 && m0.hidden) INFO_ST = [];
  }
  INFO_CUR = k;
  const bk = m0 && m0.querySelector('.iback');
  if (bk) bk.hidden = !INFO_ST.length;
  $('info-t').textContent = c.t;
  $('info-s').innerHTML = c.s || '';
  $('info-b').innerHTML = c.h;
  const m = $('info');
  if (m.hidden) INFO_RET = document.activeElement;
  m.hidden = false;
  m.querySelector('.icard').scrollTop = 0;
  setTimeout(() => {
    const x = m.querySelector('.ix');
    if (x) x.focus({ preventScroll: true });
  }, 0);
}
function hideInfo() {
  const m = $('info');
  if (!m || m.hidden) return;
  m.hidden = true;
  INFO_ST = [];
  INFO_CUR = null;
  if (INFO_RET && document.contains(INFO_RET) && INFO_RET.focus) INFO_RET.focus({ preventScroll: true });
  INFO_RET = null;
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideInfo();
});

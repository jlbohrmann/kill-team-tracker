# Extending the Kill Team Tracker

From v10 the tracker reads new content from one place: the **EXTENSIONS** block in
`src/core/ktx.js` (`window.KTX = {...}`). It is empty by default. Anything added there is merged into the
built-in data at start-up, so new kill teams, mission packs, killzones, equipment and game modes do
not need changes to the game engine.

Edit `src/core/ktx.js`, then build, test and release as described in CLAUDE.md.
`node tools/stress.cjs` plays new teams, packs, modes and equipment by itself and lists every official rule of a
new team that no check looks at yet; what to add then is explained in `tools/stress/README.md`.

## Rules for every entry

- Texts are English. A pair `{de: '…', en: '…'}` also works; the app shows the English one while German is switched off.
- Keys (`slug`, pack id, killzone id, mode id) are lower-case, without spaces, and must be new.
  An entry whose key already exists is ignored, so a built-in entry can never be overwritten by mistake.
- A broken entry is skipped with a warning in the browser console; the rest of the app keeps working.
- Saved games that point to something that no longer exists fall back to safe defaults
  (mode `pvp`, pack `ao26`, killzone `volkus`).

## Kill teams

```js
window.KTX.teams.push({
  group: 'Imperium',               // existing group (Imperium, Chaos, Aeldari, Xenos) or a new one
  slug: 'new-team',                // Wahapedia slug: https://wahapedia.ru/kill-team3/kill-teams/<slug>
  name: 'New Team',
  pdf: 'https://assets.warhammer-community.com/…pdf',   // optional: official team rules
  data: {                          // optional: stored stats (enables one-tap operatives and dice helper)
    upd: 'Jan. 2027', arch: ['Security', 'Seek & Destroy'], size: 6,
    sel: {de: 'Auswahlregel…', en: 'Selection rule…'},
    ops: [ {k: 'leader', n: 'Leader', apl: 3, mv: 6, sv: 3, w: 15, base: 32, lead: 1,
            wp: [['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"']],   // name, R/M, atk, hit, dmg, crit dmg, rules
            ab: [['Ability', 'Text']]} ],
    fac: [['Faction rule', 'Text']],
    ploys: [['Ploy name', 'S', 'Text'], ['Other ploy', 'F', 'Text']],   // S = Strategy, F = Firefight
    eq: [['Faction equipment', 'Text']],
  },
});
```

Next to `data`:

- `alg`: the allegiance that decides which Nemesis fits the team: IMPERIUM, CHAOS, AELDARI, VOTANN, NECRON, ORK, TAU or TYRANID. Not needed in
  the groups Imperium, Chaos and Aeldari.

In `data`: everything that is left out counts as empty. `size` is the number of operatives. `ast` sets the conditions for two Shoot actions in
one activation (`{one: 'bolt', t: 'a bolt weapon'}`: one of the two needs such a weapon; all fields: comment at `shot2` in
`src/rules/action-limits.js`).

For an operative:

- `base: 32`: the size of its base in mm, for the map. `'25/32'`: the model has one of these sizes, the player chooses; `'75x42'`: oval,
  length and width. Without it the player chooses the size when the operative is placed.
- `lead: 1`: a leader. The setup says so when a kill team has none or several.
- `multi: 1`: any number of them can be selected, `multi: 2` up to two. Without it only one.
- `slots: 2`: this operative exists twice on the list, for example with two sets of weapons.
- `lo: [[['Boltgun', 'Bolt pistol'], ['Chainsword', 'Bayonet']], [['Plasma pistol'], ['Bayonet']]]`: the weapon options of the datacard. Each line is one option:
  one of the first list with one of the second (the second list can be missing). `'A + B'` = both together. The player chooses during the selection, afterwards the
  operative only has these weapons. A missing choice or one that breaks the selection rules of the team gives a note (it does not block the game).
- In the team: `min: { key: 4 }` = at least four of this operative, `loMax` = how often a weapon may be chosen in the kill team, `ploy0: { tpl: key, max: 4 }` = up to four
  of this operative can be left out, each for one 0CP ploy that is chosen instead. See `death-korps` and `sanctifiers` in `src/data/teams.js`.
- `must: 1`: every kill team has to include it.
- `opt: 'Text'`: weapons to choose from. Unique actions belong into the tables below.

The number of operatives and these rules are a hint, not a lock: the battle can start anyway.

### Tokens and markers of a team

Add `tokens` and `markers` next to `data` (both also work for a team without `data`):

```js
  tokens: [
    // a level on the team's own operatives, always shown beside the health bar, with − and + on its card (automatic for every entry with lv)
    {k: 'rage', n: 'Rage', t: 'What it does, one sentence.', sym: 'tank', col: '#ff5a4d', on: 'own', lv: ['0', '1', '2', '3'], start: 0},
    // a token put on enemy operatives, shown while they have it
    {k: 'marked', n: 'Marked', t: 'What it does.', sym: 'Ma', col: '#6fc3ff', on: 'foe', bad: 1},
  ],
  markers: [ {k: 'beacon', n: 'Beacon', t: 'What it does.', sym: 'star', col: '#ffd34d', r: 3} ],   // placed on the map, see "Things on the map"
```

`sym` is a symbol from `TSYM` in `src/rules/tokens.js` (tank, drop, poison, flame, splash, voice, flag, skull, shield, star, cloud, dot)
or one or two letters. `col` must be a six-digit hex colour. All fields: comments in that file. The tokens are then drawn beside the
health bars, can be set by hand (Effects, or the Operatives tab), and are listed in the active effects. Effects that should happen
automatically still need engine code. Built-in teams have their entries in the same file; `node tools/test-tokens.cjs` checks all of them.

### Things on the map

Equipment, markers and barricades are placed by the players on the map: the app asks at the right moment, suggests a place that keeps to the
official conditions, and shows which condition is broken. One entry per thing is enough, the rest is automatic (question, symbol, touch,
arrow buttons, heights, undo, list in the Killzone tab):

| What | Table | Asked for |
|---|---|---|
| Universal equipment that is set up before the battle | `PLEQ` in `src/rules/placing.js` | step Set up, item by item |
| Marker of a team | `markers` of the team, or `TMKT` in `src/rules/tokens.js` | `eq: 'Name', set: 1` (faction equipment) in the step Set up; `ploy: 'Name'` right after the ploy; without them it is only offered in the Killzone tab |
| Marker of a mission action; of a Strategic Gambit (`gam:Op`); of an incapacitated enemy (`inc:Op`) | `PLOV` in `src/rules/placing.js` | right after the action, the gambit or the attack |
| An action that concerns one of several markers | `PLWH`, same file | "Which one?" |
| Objective markers that the players may move (Nemesis missions whose map is only an example) | `PLMK`, same file | never: they stand where the map shows them, a tap offers “Move it” |

```js
  Banner: { n: 'Banner', sym: 'flag', pick: 2, c: 'foe side5', h: 'within control range of the operative' },
  wall: { n: 'Heavy Barricade', sh: 'Heavy bar.', sym: 'bricks', b: [1.57, 0.5, 1.77], c: 'dz4 floor eq2 door2' },
```

- `n` name, `sh` short name for the map, `sym` and `col` symbol and colour as above, `x` how many of them, `r` distance circle in inches.
- `b: [width, depth, height]` in inches: a terrain feature that can be turned; without `b` it is a round marker (20 mm), or an oval one with `oval: 1, d: [length, width], h0: height`. `wall: 1`: it stands against a wall (ladders).
- `c`: the conditions as words with their distance, `own` / `foe` = wholly within the territory, `dz4` = within 4" of the drop zone, `floor`, `gap2` other markers,
  `eq2` other equipment terrain, `door2`, `mid2` centreline, `side5` neutral edges, `edge3` all edges, `same4` markers of the same kind. All words: `PLCT` in the same file;
  a new condition is one line there. `h`: a condition that the app cannot see, it is only shown.
- `tp: 1`: it is removed in the next Ready step. `pick: 1` own operatives can pick it up, `pick: 2` all of them; `lost: 1` it is destroyed then; `by: 1` the operative carries it from the start; `mv`: conditions when it is moved later.

Operatives can be placed as well (`src/rules/positions.js`): voluntary, the app never asks for it, because it is only an overview and a way to
set up the table again another day. It is possible at every stage of a game as soon as the operatives are known (`posCan`), also on the empty board
of a game without a map; a button below every step leads there. New teams, NPOs and modes need nothing but `base`; the height in the 3D view follows from it, exceptions stand in `src/shared/heights.js`. The place belongs to the
operative (`o.at`), so saving, undo and the backup work by themselves. An operative that is out of play disappears from the map and is only named:
in the list, and with its number beside the name of its side on the map if it is incapacitated. An action with a move marks the place as
old; a rule that moves an operative without a normal action calls `posMove(o)`.

`node tools/test-placing.cjs` fails when a rule text places something that has no entry. A mission action that changes a thing itself uses `plAct`
(it can then be taken back together with the action).

### What is used up

- A weapon with `Limited x` in its rules is counted by itself, once per action, and cannot be selected any more after x uses.
- Faction equipment once per Turning Point: `['Name', 'Text', {tp: 1}]` in `eq`. It can be marked as used and is ready again in the next Ready step.
- Faction equipment that is a weapon: `xw: {'f:Name': ['Weapon', 'R', 4, 3, 2, 4, 'Range 6"']}` next to `eq`. If the name contains "Grenades", the team
  has two uses per battle.
- `gren: ['frag', 'krak']` on an operative: it has these grenades without the equipment and without counting them.
  `solo: 1`: it uses only the weapons and unique actions of its own datacard.
- An ability once per battle or Turning Point: a token with `on: 'own', op: ['leader'], used: 1` (plus `tp: 1` for once per Turning Point).
  Its symbol is crossed out while the ability is used up; a tap changes it.
- Equipment with an action of its own (Stun Grenade, Ammo Resupply ...): one entry in `EQACT` in `src/rules/equipment-actions.js`.

### Rules that the app carries out by itself

Without `data` the team appears in the team list and players enter operatives by hand. With `data` all texts, weapons and prices work.
What a rule *does* needs an entry in one of these tables, with the slug of the team or the name of the rule as the key:

| The rule | Table | Where |
|---|---|---|
| Firefight Ploy: the moment at which the app asks for it | `MOM` | `src/ui/activation.js` |
| Ploy: short text, choices, effect on dice; `act: 1` = only during an activation, not while counteracting | `PLOYX` | `src/ui/steps.js` |
| Strategy Ploy for one operative: `pick` in `PLOYX`, and what it does | `PICK` | `src/ui/gambit.js` |
| Price of a ploy, free or used at another moment | `ployWays`, `freeP` | `src/rules/ploy-price.js` |
| Unique action of an operative, and its text | `UACT`, `UTX` | `src/rules/operative-abilities.js` |
| ... that is possible within control range of an enemy operative | `UACR` | `src/ui/activation.js` |
| Free mode of the Dice tab: what the rule does to the dice when it is switched on by hand. Without an entry the weapon rules in `PLOYX` are used, otherwise only the text is shown | `FREEFX` | `src/rules/free-effects.js` |
| Damage outside of attacks. A ploy with `at: 'inc'` in `MOM` that inflicts damage needs an entry, too | `HARM` | `src/rules/harm.js` |
| A free action of an incapacitated operative before it is removed | `LASTACT` | `src/rules/last-action.js` |
| APL lower until the end of the next activation | `APE` | `src/rules/effects.js` |
| Text of a new weapon rule | `XR` (one team) or `KW` | `src/dice/team-helpers.js`, `src/rules/keywords.js` |
| Nemesis or NPO: something that only the players see, a box in the dice helper | `NBOX` | `src/nemesis/dice.js` |
| ... that ignores the damage of one dice, asked for when the damage is known | `ABRX` | `src/ui/activation.js` |
| NPO with conditions for two Shoot actions | `NSHOT2` | `src/nemesis/firefight.js` |

Most tables explain their fields in a comment; otherwise copy a similar entry. Everything else (like Chapter Tactics) needs engine code.
"Counteracting isn't an activation" (Core Rules): a rule "during its activation" must not work while `G.act.ca` is set.

## Mission packs

```js
window.KTX.packs.ao27 = {
  n: 'Approved Ops 2027', url: 'the-rules/approved-ops-2027',
  prim: true,       // Primary Op at the end of the battle
  cards: true,      // initiative cards (Re-roll etc.)
  scout: false,     // Scouting step (AO 2024 style)
  // kill: [[...]]  // kill op table rows for 5..14 starting operatives; default = AO 2024/2025 table
  crit: [['Secure', 'Short text']],
  tac: {'Security': [['Op name', 'When it is revealed', 'Short text']]},
};
```

The pack appears in the mission pack list after the built-in ones (set `hidden: true` to keep it out
of the list, e.g. for a pack used only by a mode).

## Killzones

```js
window.KTX.killzones.newzone = {n: 'New Zone', url: 'the-rules/killzones', d: 'Short description',
  act: [['newact', 'New action', 1]], rules: [['Rule name', 'Text']]};
```

New killzones have no 3D model; the 3D view is available for the built-in killzones listed in `KZ3D`.

## Universal equipment

```js
window.KTX.equip.push(['newkit', 'New Kit', 1, 'Text']);   // key, name, uses per battle (0 = no counter), text
```

## Game modes

```js
window.KTX.modes.tourn27 = {
  like: 'pvp',                 // built-in flow it follows: pvp, pve, njo or nvs
  n: {de: 'Turnier 2027', en: 'Tournament 2027'},
  pack: 'ao27',                // optional: fixed mission pack for this mode
  secret: true,                // offer "secret selection on one device"
  secretItems: ['ops', 'equip', 'tac'],   // what is shown as hidden in the setup hint
};
```

## Secret selection

Modes with `secret: true` (built-in: player vs player and Nemesis/Adversary Ops) split the setup into
General · Player 1 · Player 2. With "Secret selection on one device" on, each player's section is
behind a cover; the player opens it, makes their choices and confirms with "Done", which hides it
again. Changing a confirmed section makes it unconfirmed again.

In player-vs-player modes (`like: 'pvp'`) the game starts with the battle setup. Operatives, equipment
and Tac Op are selected in the step after the drop zones are allocated, as in the official sequence;
the game only moves on once both players have confirmed. In Nemesis/Adversary Ops the selection
happens before the game starts.

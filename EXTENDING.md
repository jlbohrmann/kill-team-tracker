# Extending the Kill Team Tracker

New content is data in one place; the engine stays as it is.

| New | Where | Then |
|---|---|---|
| Kill team | copy a file in `src/teams/`, `addTeam('slug', { … })` | name in `TEAMS` (`src/core/registries.js`, all 50 current teams are there), file in `src/order.json` |
| Mission pack | copy a file in `src/packs/`, `addPack('key', { … })` | file in `src/order.json`; the last one is the newest and the default |
| Killzone, map | `src/killzones/<name>.js`, one line per map | file in `src/order.json`; terrain pieces: `src/shared/volkus-pieces.js` |
| Game mode | one line in `MODES` (`src/core/registries.js`), `like` = the flow it follows | |
| Nemesis mission, NPO | `src/nemesis/missions.js`, `src/nemesis/npos.js` | |
| Example game | one file in `src/example/` | order of the list: `SCNO` in `20-compile.js` |
| Language | `src/lang/<key>.js`, see "Languages" | file in `src/order.json` (`shared`, before `core/lang`) |
| Source of all of these | one line in `src/data/sources.js`, see "Sources" | |

The same content can also come from outside through `window.KTX = {...}` (`src/core/ktx.js`), empty by default: useful for a trial, and for the
examples below, which are written that way. The fields are the same as in the files.

Then build, test and release as described in CLAUDE.md. `node tools/stress.cjs` plays new teams, packs, modes and equipment by itself and lists every
official rule of a new team that no check looks at yet; what to add then is explained in `tools/stress/README.md`.

## Rules for every entry

- Texts are English and in our own words, never copied from Games Workshop or a website: the app is public.
- Keys (`slug`, pack id, killzone id, mode id) are lower-case, without spaces, and must be new.
  An entry in `window.KTX` whose key already exists is ignored, so a built-in entry can never be overwritten by mistake.
- A broken entry in `window.KTX` is skipped with a warning in the browser console; the rest of the app keeps working.
- Saved games that point to something that no longer exists fall back to safe defaults
  (mode `pvp`, the newest pack, killzone `volkus`).

## Sources

`src/data/sources.js` is the only place with links to rules: per document its title, the date of the official version, its file, the page of the
second full text (Wahapedia; replace `WEB` there if the website disappears, or set its `url` to `''` to remove the links), and the day on which our texts
were last compared with it. Every info box ends with this line (shown only in the Rules tab and in boxes opened from there): `srcLine('key')`, for a team `srcLinks('slug')`; a place on the page follows a colon,
`srcLine('core:killzones/#Guard')`. Keyword texts name their source in the last field of their entry in `KW`.

Check for new versions: `python3 tools/sources.py STATE.json` lists every document that is newer than the table. Then compare our texts with it, correct them, and
`python3 tools/sources.py STATE.json --accept key` writes the new version and the date of the check. `--links` does the same for the teams without rules in the app.

## Languages

```
window.KTX.langs.de = {
  n: 'Deutsch',
  t: { 'Go to game': 'Zum Spiel', 'Player {1}': 'Spieler {1}' },
  kw: { ctrl: 'Kontrollbereich\\w*' },
};
```

`t` holds whole texts as they stand between two tags on the screen; `{1}`, `{2}` … stand for anything, and what they find is translated as well. `kw` is the pattern
of a keyword in that language (keys: first field in `KW`, `src/rules/keywords.js`). A missing text stays English, so a translation can grow step by step; the setup offers the choice as
soon as one language is registered. The code itself stays English and knows nothing about it (`src/core/lang.js`, also for the labels on the maps).
`node tools/test-lang.cjs --list` prints about 2700 texts to translate, `--lang de` those that are still missing. The former German wording is in `archive/german/`.

## Kill teams

```js
window.KTX.teams.push({
  group: 'Imperium',               // existing group (Imperium, Chaos, Aeldari, Xenos) or a new one
  slug: 'new-team',
  name: 'New Team',
  src: ['New Team team rules', '2027-01-13', 'https://assets.warhammer-community.com/….pdf', 'kill-teams/new-team', '2027-01-14'],   // see "Sources"
  data: {                          // optional: stored stats (enables one-tap operatives and dice helper)
    arch: ['Security', 'Seek & Destroy'], size: 6,   // archetypes: only their Tac Ops can be selected
    about: 'One or two short sentences: who they are and how they play',   // info box of the team
    sel: 'Selection rule…',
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
  one of the first list with one of the second (the second list can be missing), ranged weapons first, never more than two lists. Alternatives of a single weapon are ONE list:
  `[[['Flamer', 'Meltagun']]]`. The names are those in `wp` without the profile in brackets; R or M there decides the group (Ranged, Melee) in the selection. `'A + B'` = both together. The player chooses during the selection, afterwards the
  operative only has these weapons. A missing choice or one that breaks the selection rules of the team gives a note (it does not block the game).
- In the team: `min: { key: 4 }` = at least four of this operative, `loMax` = how often a weapon may be chosen in the kill team (in a datacard: only for this operative), `ploy0: { tpl: key, max: 4 }` = up to four
  of this operative can be left out, each for one 0CP ploy that is chosen instead. See `src/teams/death-korps.js` and `src/teams/sanctifiers.js`.
- Also in the team: `leadFree: 1` = no leader is required, `half: [keys]` with `halfT` = these operatives count as half a selection each (Warpcoven), `cnt: { key: 2 }` = this one counts as so many (Wyrmblade, Brood Brothers),
  `grp: [[[keys], number, text]]` = no more than this number of them together, `legal(roster, nemesis)` = own checks as `[[text, 1 = something is missing]]`.
  `grpA: 1` on a datacard = Group Activation: afterwards another ready one of them is activated before the opponent (Neophyte Warrior).
  `noKill: 1` on a datacard = it does not count for the Kill Op of the opponent (Canoptek Warrior). Unique actions that last until the next activation of the
  operative: `lstCast`, `lstOn`, `lstE` in `src/rules/shared-abilities.js`; examples `src/teams/hierotek-circle.js`, `src/teams/warpcoven.js`.
  A choice for each operative (Mark of Chaos, Boon of Tzeentch): hook `sel` with `xSel`, read with `opX(o, key)`; examples `src/teams/legionary.js`, `src/teams/warpcoven.js`.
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
automatically still need engine code. `node tools/test-tokens.cjs` checks all of them.

### Things on the map

Equipment, markers and barricades are placed by the players on the map: the app asks at the right moment, suggests a place that keeps to the
official conditions, and shows which condition is broken. One entry per thing is enough, the rest is automatic (question, symbol, touch,
arrow buttons, heights, undo, list in the Killzone tab):

| What | Table | Asked for |
|---|---|---|
| Universal equipment that is set up before the battle | `PLEQ` in `src/rules/placing.js` | step Set up, item by item |
| Marker of a team | `markers` of the team | `eq: 'Name', set: 1` (faction equipment) in the step Set up; `ploy: 'Name'` right after the ploy; without them it is only offered in the Killzone tab |
| Marker of a mission action; of a Strategic Gambit (`gam:Op`); of an incapacitated enemy (`inc:Op`) | `PLOV` in `src/rules/placing.js` | right after the action, the gambit or the attack |
| An action that concerns one of several markers | `PLWH`, same file | "Which one?" |
| Objective markers that the players may move (Nemesis missions whose map is only an example) | `PLMK`, same file | never: they stand where the map shows them, a tap offers “Move it” |

```js
  Banner: { n: 'Banner', sym: 'flag', pick: 2, c: 'foe side5', h: 'within control range of the operative' },
  wall: { n: 'Heavy Barricade', sh: 'Heavy bar.', sym: 'bricks', b: [1.57, 0.5, 1.77], c: 'dz4 floor eq2 door2' },
```

- `n` name, `sh` short name for the map, `sym` and `col` symbol and colour as above, `x` how many of them, `r` distance circle in inches (always drawn), `rg: [inches, 'text']` the distance of its rule, drawn and explained only while it is being placed.
- `b: [width, depth, height]` in inches: a terrain feature that can be turned; without `b` it is a round marker (20 mm), or an oval one with `oval: 1, d: [length, width], h0: height`. `wall: 1`: it stands against a wall (ladders).
- `c`: the conditions as words with their distance, `own` / `foe` = wholly within the territory, `dz4` = within 4" of the drop zone, `floor`, `gap2` other markers,
  `eq2` other equipment terrain, `door2`, `mid2` centreline, `side5` neutral edges, `edge3` all edges, `same4` markers of the same kind. All words: `PLCT` in the same file;
  a new condition is one line there. `h`: a condition that the app cannot see, it is only shown.
- `c` of a thing with `x` pieces can be a list, one entry for each piece (Item markers of Approved Ops 2024).
- `tp: 1`: it is removed in the next Ready step. `pick: 1` own operatives can pick it up, `pick: 2` all of them; `lost: 1` it is destroyed then; `by: 1` the operative carries it from the start; `mv`: conditions when it is moved later.

Operatives can be placed as well (`src/rules/positions.js`): voluntary, the app never asks for it, because it is only an overview and a way to
set up the table again another day. It is possible at every stage of a game as soon as the operatives are known (`posCan`), also on the empty board
of a game without a map; a button below every step leads there. New teams, NPOs and modes need nothing but `base`; the height in the 3D view follows from it, exceptions stand in `src/shared/heights.js`. The place belongs to the
operative (`o.at`), so saving, undo and the backup work by themselves. An operative that is out of play disappears from the map and is only named:
in the list, and with its number beside the name of its side on the map if it is incapacitated. An action with a move marks the place as
old; a rule that moves an operative without a normal action calls `posMove(o)`.

`node tools/test-placing.cjs` fails when a rule text places something that has no entry. A mission action that changes a thing itself uses `plAct`
(it can then be taken back together with the action).

### Distances and control answered by the map
- `ask: 'it is within 3" of the target'` in a rule of the dice helper: `mSay` in `src/rules/measure.js` reads the sentence and ticks the box by itself if everybody
  concerned stands on the map. It understands distances (`within`, `more than`), `visible to`, names of operatives and markers. `node tools/test-measure.cjs --list` shows sentences
  it does not understand; those stay a box to tick.
- `ctl: [...]` of a team: rules that change the control of markers. Fields: `n` name, `op` operatives, `if`, `me` / `foe` / `own` change of the APL, `d` distance, `mk` only at this marker,
  `sel` the player selects the marker, `win` controls it against any total, `no` does not count. All fields stand at the top of `src/rules/control.js`.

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
What a rule *does* needs an entry in one of these tables. They stand in the file of the team, next to `data`, under the name of the table (`MOM: { … }`); the key is the
name of the rule. The last column says where the fields are explained:

| The rule | Table | Where |
|---|---|---|
| Firefight Ploy: the moment at which the app asks for it | `MOM` | `src/ui/activation.js` (table for all teams), otherwise in the team file |
| **Effects on the dice**, boxes for distances, limits per Turning Point or battle | `RULES` | `src/rules/team-rules.js` |
| Strategic gambits of the team, buttons in an activation, reminders, what a unique action does, questions with several operatives | `GAMB`, `ABTN`, `HINT`, `UAX`, `OPSQ` | `src/rules/team-rules.js` |
| Ploy: short text, choices, effect on dice; `act: 1` = only during an activation, not while counteracting | `PLOYX` | `src/ui/steps.js` |
| Strategy Ploy for one operative: `pick` in `PLOYX`, and what it does | `PICK` | `src/ui/gambit.js` |
| Price of a ploy, free or used at another moment | `ployWays`, `freeP` | `src/rules/ploy-price.js` |
| Unique action of an operative, and its text | `UACT`, `UTX` | `src/rules/operative-abilities.js` |
| ... that is possible within control range of an enemy operative | `UACR` | `src/ui/activation.js` |
| Free mode of the Dice tab: what the rule does to the dice when it is switched on by hand. Without an entry the weapon rules in `PLOYX` are used, otherwise only the text is shown | `FREEFX` | `src/rules/free-effects.js` |
| Damage outside of attacks. A ploy with `at: 'inc'` in `MOM` that inflicts damage needs an entry, too | `HARM` | `src/rules/harm.js` |
| A free action of an incapacitated operative before it is removed | `LASTACT` | `src/rules/last-action.js` |
| APL lower until the end of the next activation | `APE` | `src/rules/effects.js` |
| Long text of a faction equipment | `FEX` | `src/rules/equipment-info.js` |
| A ploy that gives the attack to another operative of the team (`t` text, `l(s)` the operatives) | `SWAP` | `src/dice/attack.js` |
| Operative that saves another one from being incapacitated, like Medic! | `MEDK` | `src/rules/shared-abilities.js` |
| Unique action that every operative of the team has | `UACTT` | `src/rules/team-hooks.js` |
| Text of a new weapon rule | `XR` (one team) or `KW` | `src/dice/team-helpers.js`, `src/rules/keywords.js` |
| Nemesis or NPO: something that only the players see, a box in the dice helper | `NBOX` | `src/nemesis/dice.js` |
| ... that ignores the damage of one dice, asked for when the damage is known | `ABRX` | `src/ui/activation.js` |
| Weapon options of an NPO (loadouts, "1 in n", behaviour that follows the weapon) | `NLO`; Core Book: `lo` in `NPOW` | `src/nemesis/npos.js`, `src/data/packs.js`; how it works: `src/ui/npo-loadouts.js` |
| NPO with conditions for two Shoot actions | `NSHOT2` | `src/nemesis/firefight.js` |

Most tables explain their fields in a comment; otherwise copy a similar entry. Rules that interrupt or change the sequence of the game: `hooks: { … }`,
functions that the engine calls at certain moments (list: `src/rules/team-hooks.js`, examples: `src/teams/raveners.js`, `src/teams/death-korps.js`, `src/teams/tempestus-aquilons.js`, `src/teams/vespid-stingwings.js`,
short ones: `src/teams/murderwing.js`, `src/teams/scout-squad.js`).
Before writing a new effect look at `src/rules/shared-kits.js` (parts that several teams use: two Shoot actions, vox actions, talisman, questions with yes and no `ynH`, own questions `pendH`,
`kits` = several sets of hooks for one team, `barrage`, `ignOne`), `src/rules/tau.js` and `src/rules/orks.js` (Bomb Squig, shared Ork ploys).
A ploy whose name is in `OPSQ` asks its question by itself; do not ask it again in the hook `ploy` (or set `own: 1`). A `HARM` entry with exactly the name of the ploy is used for the
question of the ploy by itself, too: give it another name when the hook decides which damage it is.
Operatives that only appear in the battle: `noSel: 1`; operatives of another kill team that can be requisitioned: `req` (example: `src/teams/inquisitorial-agent.js`, which has to stay the last team in `src/order.json`).
All 50 official kill teams have `data` (31 Dec 2026).
"Counteracting isn't an activation" (Core Rules): a rule "during its activation" must not work while `G.act.ca` is set.

## Mission packs

```js
window.KTX.packs.ao27 = {
  n: 'Approved Ops 2027', sh: 'AO 2027',   // sh = short name for its maps
  src: ['Approved Ops 2027', '2027-11-10', 'https://assets.warhammer-community.com/….pdf', 'the-rules/approved-ops-2027', '2027-11-11'],
  prim: true,       // Primary Op at the end of the battle
  cards: true,      // initiative cards (Re-roll etc.)
  scout: false,     // Scouting step (AO 2024 style)
  // kill: [[...]]  // kill op table rows for 5..14 starting operatives; default = AO 2024/2025 table
  crit: [['Secure', 'Short text']],
  tac: {'Security': [['Op name', 'When it is revealed', 'Short text']]},
};
```

`OPX` (full texts), `OPSC` and `OPST` (what the app does with a Crit Op or Tac Op) make the ops of the pack guided: fields in `src/rules/ops.js`, example `src/packs/ao26.js`.
Without them the VP are entered by hand. The pack appears in the mission pack list after the built-in ones (set `hidden: true` to keep it out
of the list, e.g. for a pack used only by a mode).

## Killzones

```js
window.KTX.killzones.newzone = {n: 'New Zone', d: 'Short description',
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
  n: 'Tournament 2027',
  pack: 'ao27',                // optional: fixed mission pack for this mode
  secret: true,                // two players: each selects behind a cover (always on, no switch)
};
```

## Example games

One file in `src/example/`; copy the newest one, `90-generatorium.js`. Every activation and counteraction stands in the steps in its order.

| In a step | What it does |
|---|---|
| `act(id, order)`, `ctr(id, order)` | activation or counteraction; warns when a side is out of turn or a counteraction is missing |
| `shot(a, b, weapon, o)`, `ft(a, b, weapon, weapon of b, o)` | the attack, before the damage is taken: collects the active effects of both sides. Options (further effects, cover, other Save or number of dice): top of `07-attacks.js` |
| `AD([[a, dice], [b, dice]], result)` | the box with the effects and the dice, two rows for each attack in the same order |
| Dice | `c6 n4 f2`; changed by a rule `n5>c:Severe` (`_` for a space in the name); dropped `f1>x:Purity_Seals`; re-rolled `r1>n4` |

Fields of the scenario: `teams` (whose names and rules are tappable), `al` `{ 'Gunner': id }` (short names of operatives), `ctl`, `ctlx`, `ctlOn` (who controls a marker), `crit`, `tac`,
`emis: 1` (Sickening Emissions near the markers). A ploy that matters for attacks: one line in `PLYFX`, a Chapter Tactic: `TACFX` (`07-attacks.js`). One short line for the selection screen: `SCNT` in `20-compile.js`.
`node tools/test.cjs` fails on every warning.

Range ring on the map: `r` of a marker or piece of equipment is the distance of its rule; `rg: [inches, text]` when the ring means something else, `rg: 0` for none (`plRg` in `src/rules/placing.js`).

## Secret selection

The setup has only the game mode, the mission and the map; the one way on is "Start the game". The kill teams
are selected in their step of the game sequence (`pre-select`): a highlighted box with "Select now" for each player,
and the game only moves on once everybody has confirmed (`ssWhy(s)` in `src/ui/setup-split.js` lists what is missing;
starting a new game resets the confirmations). This is the same against NPOs (`lateSel()` in `src/ui/late-selection.js`).
Only the Nemesis modes select in the setup, with the same box, because their mission depends on the selection.

Modes with `secret: true` (built-in: player vs player and Nemesis/Adversary Ops) always hide each player's section
behind a cover; the player opens it, makes their choices and confirms with "Done", which hides it
again. Changing a confirmed section makes it unconfirmed again.

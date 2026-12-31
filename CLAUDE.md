# Kill Team Tracker: how to change it cheaply

`src/` is the source of truth. The Claude artifact and the GitHub Pages app are both built from it.
Never read or edit `index.html`, `source/`, `download/`, `versions/`, `2p/` (generated, about 1 MB each); `rg` skips them via `.ignore`.

## Make a change
1. Find the place: `src/MAP.md` (one line per file), then `grep -rn "name" src`. Read only that part of the file.
2. Edit the file in `src/`. One file per kill team (`src/teams/`) and per mission pack (`src/packs/`) holds everything about it: data, texts, tables, special rules.
   What to add for a new team, pack, map, mode or language: EXTENDING.md. Texts are English only, in our own words. Maps: `src/killzones/volkus.js`, one line per map (where each piece stands);
   the shapes of the terrain pieces A-N: `src/shared/volkus-pieces.js` (one definition for all maps).
   Their surface (rivets, pipes, stones; drawing only, no effect on lines of sight): `src/shared/volkus-detail.js`. Touch handling: `src/shared/fingers.js`.
   Example missions: one file each in `src/example/` (2025: `1x-*.js`), order of the list: `SCNO` in `20-compile.js`; Player 1 red, Player 2 blue, NPOs green (`sides()`),
   base sizes come from `base` of the datacard. App-only parts (Menu, backup, offline): `src/app/`.
3. `python3 tools/build.py && node tools/test.cjs && node tools/test-flow.cjs` (about 40 s: random clicks in all modes, all example steps, movement rules; then the scripted game flow: undo, gambits, action limits, re-rolls, D3).
   Activation: fixed steps and the moment of every Firefight Ploy (table `MOM`) in `src/ui/activation.js`, guided attacks in `src/dice/attack.js`;
   `node tools/test-attack.cjs` plays every kind of attack, every ploy and every interruption (20 s, `--only shot|fight|...`, `--shots DIR`).
   Crit Ops and Tac Ops (mission actions, gambits, questions at the end of the Turning Point, VP): tables in `src/rules/ops.js`, screens in `src/ui/ops.js`;
   `node tools/test-ops.cjs` plays every one of 2025 and 2026 and checks the VP (30 s, `--only NAME`, `--shots DIR`). An op without an entry falls back to the
   general “Mission action”, VP entered by hand and confirmed (all of Approved Ops 2024).
   Games against NPOs (guided NPO turn, end of the battle, Sabotage, Escape): `src/rules/joint.js`; Nemesis missions: `src/nemesis/`;
   Scouting of Approved Ops 2024: `src/ui/scouting.js`. `node tools/test-modes.cjs` plays these steps (2 min, `--only npo|end|must|scout|weapons`, `--shots DIR`).
   After changing steps or what they require: `node tools/test-stuck.cjs` plays every mode, pack and mission to the end with random taps and fails when a step cannot be left
   or a selected button (class `on` or `sel`) looks like the others (about 1 min; `--only pvp|pve|njo|nvs`; `--teams all` or `--teams a,b` plays these kill teams, about 30 s each).
   Named save file (Menu), score corrected by hand (`vpAdjust` in `src/tutorial/pack-chapters.js`), search in the Rules tab (`rqIndex` in `src/ui/side-panels.js`), folded killzone rules, size of the menu: `node tools/test-app.cjs` (10 s, `--shots DIR`).
   Look: text sizes, corners and colours only from the lists at the top of `src/style.css` (the build stops at another size or corner).
   Speed: the 3D map is only drawn while it is on the screen and something changed (`touch()` in `src/map/killzone3d.js`); what measures the page after a tap runs once, in `upSoon` and `src/ui/hold.js`.
   Saved games of older versions: `node tools/test-saves.cjs` (20 s, real saves in `tools/saves/`; `--make N` adds those of version N after a change of how a game is stored).
   `.github/workflows/quick-tests.yml` runs the quick tests for every pull request.
   How the app gets a new version (`tools/sw.template.js`, message “Version N is available” at the end of `src/app/app.js`): `node tools/test-update.cjs` (10 s).
   Rules changed by Games Workshop: change the rule in the data. The app shows only the current rule, without marks or old values (Herbert, 26 Dec 2026);
   what changed is written in the patch notes doc and CHANGELOG.md.
   After changing the layout or adding screens, teams or modes: `node tools/test-ui.cjs` opens every screen on phone and PC and fails on overlaps,
   cut-off text, boxes that stick out and names of rules that open no text (all teams take more than 5 min, so use `--only REGEX` for what was changed, `--size all`, `--shots DIR` marks the fault in a picture, `--hints` lists duplicates and long screens).
   Map view (zoom, move, turn, recenter; `src/shared/map-view.js`; two fingers in 3D: `twoFingers` in `src/shared/fingers.js`): `node tools/test-map.cjs`.
   The sides of every map are red and blue; a player is white until the side is chosen (`sideOpen()`), then gets its colour in the whole app (`swapped()` in `src/map/mini-map.js`): use `col(s)`, `sideRgb(s)`, never a fixed colour.
   Sources of the rule texts (official document, version, link, day of the last check): only in `src/data/sources.js`; `python3 tools/sources.py STATE.json` lists documents
   that are newer. Source lines (`srcLine`) only appear in the Rules tab and in boxes opened from there (`srcOn`, `INFO_SRC`), never with the day of the check (Herbert, 29 Dec 2026).
   The topics of the Rules tab only link to Wahapedia (`srcWeb`), search results name both sources (Herbert, 30 Dec 2026).
   Lists where something with a rule is selected (mode, pack, mission, Crit Op, Tac Op, Nemesis ...) are fold-out lists with an i on every row: `pickSel` in `src/ui/pick-list.js`, never a plain drop-down.
   One of several rules of a kill team (Chapter Tactics, Marks, Boons, Commune ...): `ruleSel` in `src/rules/team-rules.js`, the same look. Every mission has [goal, how, end]: `br` in `src/nemesis/missions.js`, `MISSIONS[k][4]` in `src/data/packs.js`.
   Free mode of the Operatives tab: `src/ui/ops-free.js` (`ofDo()` runs the boxes of the setup with its own state; checked by `test-select.cjs --only opsfree`).
   Objective markers on the map (who controls it, the mission action, the check before scoring): `src/ui/marker-claims.js`; when Guard is asked for: `src/rules/guard.js`. `node tools/test-markers.cjs` (`--only NAME`, `--shots DIR`).
   Look of the example missions: `src/ui/example-look.js` (`KT_UI`) hands the drawing functions of the tracker to `src/example/`; never copy a look there. Checked by `test-app.cjs`.
   Titles that name a kind of effect (Strategy Ploy, Operative ability, Equipment ...) get the colour, outline and letter of its badge by themselves: `src/rules/categories.js`.
   Other languages: `src/core/lang.js`, `node tools/test-lang.cjs` (40 s).
   After a tap the page stays where it is (`src/ui/hold.js`); code that moves the page on purpose calls `noHold()` or `toTop()`: `node tools/test-jump.cjs` (1 min).
   Heights of operatives in 3D: `src/shared/heights.js`; sizes of equipment: `PLEQ` in `src/rules/placing.js`.
   Markers, equipment and barricades placed on the map: what exists when, official conditions, heights, ladders: `src/rules/placing.js` (tables explained in
   EXTENDING.md, "Things on the map"); questions, panel and list: `src/ui/placing.js`; touch and drawing: `src/map/killzone3d.js` (`PL`). `node tools/test-placing.cjs`
   (2 min, `--only TEXT`, `--part 1/3`, `--shots DIR`). Operatives on the map (voluntary; base sizes, places, "moved"): `src/rules/positions.js`, `--only operatives`. Which maps a mode offers, drop zones and the small pictures: `src/map/mini-map.js`.
   Measuring on the map (both operatives stand on it): distances, visible, cover, obscured and the conditions of the rules in words (`ask`): `src/rules/measure.js`, lines of sight
   `src/shared/sight.js`; who controls a marker with every rule that changes it: `src/rules/control.js`, one list `ctl` per team; without places on the map the app asks as before.
   Breach markers (`brk`, walls outlined by `plBreach`): `src/rules/placing.js`; they change movement, never lines of sight. `node tools/test-measure.cjs` (20 s, `--only TEXT`, `--shots DIR`,
   `--list` shows the conditions that the map cannot answer).
   Tappable keywords: fixed terms in `src/rules/keywords.js`, names from the data (ploys, abilities, equipment, ops ...) in
   `src/rules/glossary.js` (automatic for new teams); `node tools/test-keywords.cjs` checks that each one opens a text.
   Tokens beside the health bars and team markers on the map: one table in `src/rules/tokens.js`; `node tools/test-tokens.cjs` checks every entry.
   Free mode of the Dice tab (every rule selectable by hand, `src/dice/free.js`; what each rule does to the dice: table `FREEFX` in
   `src/rules/free-effects.js`): `node tools/test-free.cjs` switches on every rule of every team (3 min, `--part 1/2`, `--teams a,b`, `--shots DIR`).
   What is used up (Limited x, grenades, once per Turning Point): `src/rules/used-up.js`; actions that come with equipment, D6 tests and smoke:
   `src/rules/equipment-actions.js`. Damage outside of attacks ("who is hit?"): `src/rules/harm.js`; the free action of an incapacitated operative,
   which interrupts the activation: `src/rules/last-action.js`; rules of Nemesis operatives and NPOs in the dice helper: `src/nemesis/dice.js`.
   Loadouts (`lo` of a datacard, `loMax`), several operatives for one selection (`ploy0`), smallest number (`min`), and the note about illegal selections: `src/ui/loadouts.js` (`loLegal`).
   Weapon buttons in groups Ranged / Melee for kill teams and NPOs: `loGroups`, `loPick`, `loBox` in the same file. List of the teams with favourites (`FAVS`), filter buttons (`TFIL`) and the labels
   Classified / Legacy (list `CLASSIFIED` in `src/data/sources.js`, compared with the official table by `tools/sources.py`): `src/ui/team-list.js`. `node tools/test-select.cjs` (15 s, `--only NAME`, `--shots DIR`).
   Weapons of NPOs, their limits (1 in 3, 1 in 5) and the note about the selection: `src/ui/npo-loadouts.js`, table `NLO` in `src/nemesis/npos.js`; `node tools/test-modes.cjs --only weapons`.
   Rules of single teams that interrupt or change the sequence: `src/teams/raveners.js` (underground, Tunnel, Subterranean Ambush), `src/teams/death-korps.js` (orders, Medic!, successive
   activations), `src/teams/tempestus-aquilons.js` (set up above, Drop markers, landing, Gunfight), `src/teams/vespid-stingwings.js` (Communion points, Skytorch
   Assault, Neutron Fallout), `src/teams/legion-of-the-damned.js` (Pyromortis, materialising), `src/teams/murderwing.js` (BOOST, Damnation), `src/teams/warpcoven.js`
   (Boons, reserved dice, two operatives active at once: `a.pair`), `src/teams/canoptek-circle.js` (Obelisk Node Matrix, Nodal Response, new Warriors), `src/teams/hierotek-circle.js`
   (Living Metal and Reanimation Protocols in the Ready step, Vision of Madness, Interstitial Command), `src/teams/hernkyn-yaegir.js` (Resourceful points, Minefield, Fallen Kin marker), `src/teams/hearthkyn-salvager.js` (Grudge tokens, Knux Smash, System Jam, markers),
   `src/teams/wyrmblade.js` (in hiding, Quicksilver Strike, Assassinate), `src/teams/brood-brother.js` (Crossfire tokens, Patriarch activated twice, Jam, Mental Onslaught, Mind Control, Mastermind),
   `src/teams/pathfinders.js` (Markerlights, Art of War, Remote Pilot, Point-Blank Fusillade), `src/teams/xv26-stealth-battlesuits.js` (Kauyon, Ambush and Homing Beacon markers, sensor package), both share
   `src/rules/tau.js` (drones, Saviour Protocols), all Ork teams `src/rules/orks.js`, `src/teams/farstalker-kinband.js` (Call the Kill, change of order, Quick Draw, Bad-tempered, Gather, Pech’ra marker). The 24 teams of v71 are lists with short hooks, too; what several of them share: `src/rules/shared-kits.js`. Rules of Angels of Death, Plague Marines, Goremongers and Sanctifiers: hooks in their own files, too. Most rules of the nine Space Marine teams are lists (`RULES`, `GAMB`, `ABTN`, `HINT`, `UAX`), explained in
   `src/rules/team-rules.js`: start there for a new team. The engine calls them through hooks: `src/rules/team-hooks.js`. Played by `node tools/stress.cjs --only teams` (10 s; one group: `--only "teams xenos"`; `STRESS_TEAM=REGEX`, `STRESS_STORY=REGEX` and `STRESS_EX=99` limit teams and stories or show more examples; stories in `tools/stress/parts/teams.cjs` and `tools/stress/stories/`, short words for them in `tools/stress/tale.cjs`).
   Rules (teams, operatives, weapons, statuses, ploys, equipment, NPOs, modes): `node tools/stress.cjs` compares everything with an independent reference of the
   official rules (about 5 min; `--quick`, `--only NAME`, `--list`, `--report DIR`). It fails only when something new is wrong; known weaknesses are listed in
   `tools/stress/known.json` (none at the moment): delete an entry once it is fixed. New content is played by itself; how to add checks for its rules: `tools/stress/README.md`.
   For a pure clean-up, `node tools/test.cjs --compare versions/vN/artifact.html` proves nothing changed; `node tools/stress.cjs --save FILE` before and
   `--compare FILE` after it does the same for all results of the rules.
   3D views (killzone tab and example game): solid shapes are drawn by the graphics chip (`src/shared/gl-view.js`, WebGL 2, depth per pixel; terrain is sent once,
   everything pushed to `faces` each time; ground, rings and names stay on the 2D canvas; without WebGL 2 the faces are sorted and painted as before, `dSort`).
   `node tools/test-3d.cjs` (15 s, `--maps N`, `--shots DIR`) compares it with a picture worked out pixel by pixel.
   Lines of sight on a Volkus map: `node tools/los.cjs ao25-volkus-1 2,11.5 20.6,14.8` (x,y[,height] of both models); after changing a terrain piece: `node tools/los.cjs --check`.
   Two-device prototype (`src/twop/`, own address `/2p/`, own number, own saved games): the same sources plus the `twop` files; the normal app and the artifact do not contain it.
   `python3 tools/build.py proto` builds the next prototype into `2p/` (on hold since 28 Dec 2026: only when Herbert takes it up again, not after releases).
   Both players make entries: `sync.js` (state, secrets, merging; each device writes only its own entry of the online service, the first one puts them together),
   `turns.js` (`k2Owner`: whose entry a button is; own dice in an attack), `share.js` (choice "One device / Two devices" in the setup, hooks into the app).
   The code has 6 digits (2-9), the second place starts with a letter (`k2Code`, `k2Pair`), so the access rules stay as they are. The device that sets up is Player 1;
   each device can only open its own kill team (`ssRows` in `share.js`).
   A new secret choice of a mode or team needs a line in `K2SEC` or `k2Out()` (`sync.js`); a new button whose `data-s` is not the player who taps: `K2NOS` (`turns.js`).
   Online service: `src/twop/config.js`, its access rules `src/twop/rules.json` (after a change they must also be pasted into the Firebase console).
   `node tools/test-2p.cjs [--shots DIR]` (two phones and a local copy of the service; `--only play|random`, `--taps N --seed N`; `--live`: the real one).
4. Collect several changes, then release once. Herbert (25 Dec 2026): quick iterations, run only the tests of what was changed; the full suite and `stress.cjs` only when he asks.

## Release
1. Publish `source/artifact.html` as `index.html` of artifact `3ab52ccb-271d-485a-af18-ef501fa12636` with `publish_files`
   (the file goes straight from disk; never paste the page into a tool call). Note the new version id.
2. `python3 tools/build.py release --artifact-version <id> --note "what changed"`
3. Commit `vN: …`, push the branch, open a pull request, merge once Herbert has approved. Pages deploys in 1-2 minutes.

If the artifact's live version is not the `artifact_version` in `version.json`, somebody edited the artifact directly:
compare it with `versions/vN/artifact.html` and carry the change into `src/` before publishing.

## Structure
- `src/order.json`: file order. The `main` files share one scope (functions and constants are visible across files);
  the `example` files share another; `shared` is visible to both. Teams and packs are loaded last (just before `core/boot`), when all tables exist.
- `src/core/register.js` (`addTeam`, `addPack`) + EXTENDING.md: add teams, packs, modes without touching the engine.
- Switched off, kept for later: `archive/killzones/`, `archive/german/` (each with a README).

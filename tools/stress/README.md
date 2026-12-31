# Stress test of the rules

Plays every kill team, operative, weapon, status, ploy, piece of equipment and game mode of the tracker and compares what happens with an
independent reference. The reference was written from the official rules, never from the code of the tracker.

    python3 tools/build.py && node tools/stress.cjs             everything, more than an hour; for a shorter answer use --only
    node tools/stress.cjs --quick                               fewer dice and shorter games, about 25 minutes
    node tools/stress.cjs --only "effects goremonger,status"    only some parts; --list shows them all
    node tools/stress.cjs --report DIR                          also writes report.md (to read) and findings.json
    node tools/stress.cjs --keep DIR --limit 500                writes the result of each part to DIR and stops after 500 s; the same call again goes on
                                                                with the parts that are missing (DIR/times.txt = duration of each part). A new DIR after each change
    node tools/stress.cjs --seed 2                              other dice and other random games; --long for a night

    STRESS_TEAM='kasrkin|mandrakes' STRESS_STORY='range' STRESS_EX=99 node tools/stress.cjs --only "actions rules" --verbose
                                                                only these kill teams (actions, texts, pairs) and stories; up to 99 examples of each finding
    STRESS_FOE='hunter-clade' STRESS_PAIR='Contagion.*Bells'    only enemies of this kill team (effects, pairs), only these two rules together (pairs)

The last line is `OK` or `FAILED` (exit code 1). It fails when something is wrong that `known.json` does not list, when a part breaks off,
or when `--compare` finds a difference.

## What to do with the result

| Line | Meaning |
|---|---|
| `NEW <id>` | A difference to the official rules that nobody has seen before. Each id stands for one cause, with an example of how to get there. |
| `known (<how bad>) <id>` | A weakness of the tracker that is listed in `known.json` and not fixed yet. |
| `no longer happens: <id>` | It was fixed: delete its entry in `known.json`, so that the test fails when it comes back. |
| `suite.…` | The test itself needs something: a new rule has no check yet, a dice effect showed no difference, facts are missing. |

First ask who is wrong. Look up the rule; if the tracker is right, correct the reference. If the tracker is wrong, fix it, or add the id to
`known.json`: `sev` (critical = wrong without any hint, or not there at all; important = the players have to do it by hand, or something
forbidden is allowed; small = rare, ambiguous or a matter of convenience), `area`, `title`, `fix`, `code` (where), `part` (which part finds it),
`chance: true` if only random games find it, `on` (what exactly is wrong; copy it from `findings.json`). An entry with `on` covers nothing
else: when something else breaks at the same place, it is reported as `NEW <id>: <what>`.

At the moment `known.json` is empty: all weaknesses found so far are fixed.

## New content

New teams, NPOs, packs, missions, modes, tokens and equipment are found by themselves: they are played in all random games, their weapons
are compared with the reference, their tokens are switched on and looked for on the screen. What a machine cannot know is what a new rule
*should* do. The part `coverage` therefore lists every official rule that no check looks at yet (`suite.coverage.<team>`).

**New kill team**

1. `python3 -I tools/stress/official.py <slug>` stores the official facts of the team in `official/` (numbers, base sizes, names, kinds of effects; no
   texts). From then on `stats` compares every number of the tracker with them, and the story `actions.range` the conditions of its actions
   (`near` = not within control range of an enemy operative, `hidden` = not with a Conceal order).
2. `node tools/stress.cjs --only coverage` lists its rules without a check. For each of them:
   - it changes dice: one line in `effects.cjs` (`ALWAYS` = always on; `EFFECTS` = ploys, abilities and equipment that are switched on).
     Once the tracker applies it, the parts `pairs` also play it together with every other rule;
   - it gives an action with equipment: one line in `GEAR` in `parts/actions.cjs`;
     Pairs are far too many for one run: each run takes a sample, another `--seed` another one, `--long` all of them. A finding says whether each of
     the two rules is right alone with the same operatives;
   - it changes wounds, tokens, AP, actions or limits: a story in `parts/status.cjs` or `parts/actions.cjs` (ten lines, copy a similar one);
   - it works "during its activation": check that a counteraction does not get it (story `counter.activation`);
   - it is about positions or what the players do on the table: one line with the reason in `TEXT` of `parts/coverage.cjs`.
3. A weapon rule that only this team has: one line in `TEAM_WEAPON_RULES` of `rules.cjs`.
4. Tokens that its attacks give or remove: `EFFECTS` in `duel.cjs`.

All of this can stand in one file, `kits/<key of the team>.cjs`; the 24 newest teams are written this way, copy one of them:

| Field | What it holds |
|---|---|
| `always` | rules that change dice and are always on, as in `ALWAYS` |
| `effects` | ploys, abilities, equipment that change dice, as in `EFFECTS`. `apart: [names]` = never on together with these rules (they exclude each other or contain the other one); `only1: 'x'` = only one rule with the same word |
| `after(o, x)` | what an attack leaves behind (tokens, damage) |
| `text` | rules about positions or the table: name and reason why no check is needed |
| `tokens` | which check looks at a token; a value that starts with `=` is the reason why there is no token |
| `stories` | short games: `[id, what it proves, async s => ...]`; `s.meet(a, b, { with: [...] })` brings further operatives |
| `moves` | which actions are possible and what they cost, see below |

Fields of `moves`; x is the operative with its order, its actions so far and its target:

| Field | Meaning |
|---|---|
| `may(x, k)`, `unique(x, name, ap)` | is this action possible? undefined = as in the core rules, `''` = yes, a text = the reason why not |
| `cost(x, k)`, `costU(x, name)` | AP of an action or a unique action |
| `two(x, k)`, `times(x)` | actions that are possible twice; unique actions and how often |
| `handy`, `handyU`, `slow`, `slips` | operatives with 1 AP less for one marker or mission action, unique actions that count for that, 1 AP more for markers, 1 AP less for Fall Back |
| `as`, `not`, `loud`, `barrage`, `more` | unique actions that count as a core action, that exclude core actions, that need Engage, that give two free Shoot actions, additional ones |
| `bold`, `idle`, `armed(x)`, `absent(x, name)` | operatives that never have Conceal, that cannot counteract, further weapons, buttons that may be missing |

**New Nemesis mission or NPO card**: `official.py --npo`, then `CARDS`, `ON` or a story in `parts/nemesis.cjs`.
**New killzone rule**: a story in `parts/killzone.cjs`. **Changed official rules**: run `official.py --known` and `--npo` again; `stats` shows what is different.

**Does a new check work?** A check that cannot fail is worth nothing. Build the mistake into a copy of the tracker and run that part:

    cp -r src tools version.json /tmp/try/ && cd /tmp/try       then change one rule in /tmp/try/src
    python3 tools/build.py && node tools/stress.cjs --quick --only "status tokens" --file /tmp/try/source/artifact.html

It has to print `NEW`. When the suite was built, this was done with 148 mistakes: 36 typical ones chosen by hand (all are noticed) and 112
at random places of the code (a number, a comparison, a missing line). Of the 98 random ones that change anything, 95 are noticed here and
two by `test-flow.cjs`; the last one only writes a line into the log twice.

## Before and after a clean-up of the code

    node tools/stress.cjs --save /tmp/before.json        before
    node tools/stress.cjs --compare /tmp/before.json     after: every single result has to be the same
    node tools/stress.cjs --compare versions/v30/artifact.html      the same against an older version, without a stored run

`--compare` also fails when a fault was fixed, so keep fixes and clean-ups apart. Only `app.cjs` knows the inside of the tracker. When a
function gets another name, the test says which one is missing; adapt it there and nowhere else.

## Files

| File | What it does |
|---|---|
| `../stress.cjs` | starts the parts, four at a time, each in its own browser; prints the result |
| `app.cjs` | the only connection to the tracker: starts games, taps buttons, reads the screen. Its functions `T.…` are called with `s.run('name', …)`, for example `near` (is an enemy within control range?), `tapOrder`, `next` (one tap further in an attack), `refuse` (no to all questions) |
| `rules.cjs` | the reference for shooting and fighting with all weapon rules |
| `effects.cjs` | the reference for ploys, faction rules, abilities and equipment that change dice |
| `duel.cjs` | a complete attack in a game and what must have changed afterwards |
| `official/`, `official.py` | official facts, and the program that fetches them |
| `parts/` | the checks; a new file there is found by itself |
| `known.json` | weaknesses that are known and not fixed yet |
| `worker.cjs`, `report.cjs` | runs one part; writes the report |

A part is `{ name, what, run(t) }`; the longest ones have `order: 1` or `2` and start first. `t.app()` opens the tracker,
`app.run('start', …)` starts a game, `t.check(ok, id, example)` counts a check and reports a difference, `t.log(x)` remembers a result for
`--compare`. In every part each tap is watched: one that changes the game without an undo step is reported as `battle.noundo`.

## What it cannot see

- Where the models stand. The tracker does not know it either, so a control to tap or a reminder counts as correct for rules about distance.
- Layout: that is `tools/test-ui.cjs`. Lines of sight: `tools/los.cjs`. Touch gestures on the map: `tools/test-map.cjs`.
- A real iPhone. Everything runs in Chromium in the size of a phone and of a PC; `BROWSER=webkit` in front of the call uses the engine of the iPhone instead (three to five times slower, so only for some parts).
- Rules that the reference understood wrongly. Unclear rules have a comment with the reading that was chosen.

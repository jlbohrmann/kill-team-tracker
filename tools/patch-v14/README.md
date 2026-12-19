# v14 example-game movement check

- `mv()` in the example script now counts moves by the core rules: each straight increment rounded up to the next inch,
  climbs add their vertical distance once, rounded up, minimum 2" (ladder: 1" before the minimum). It warns (console, `KTEX._KX.warn`)
  on: more than the allowed Move, walls, bases crossing rubble/stronghold terrain, Reposition/Dash within control range
  of a visible enemy, and charges that do not end in control range. Arrow labels show the counted distance.
- `fix14.py` holds the route and text changes made on top of v13 (later small position tweaks were applied by hand; `versions/v14/artifact.html` is the reference).
- `plan.py` is the small path finder used to find legal routes on the Volkus map 1 grid.

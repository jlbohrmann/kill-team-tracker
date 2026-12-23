# Game sequence, round 1: the activation

Goal: points 1-7 of the approved list (https://claude.ai/artifact/FawrrGi5uvdHexBLY2y3n5).

- `src/ui/activation.js`: steps of an activation (start effects, order, control range, action, end), list of possible actions with
  the hidden ones under "Why not?", table of ploy moments `MOM`, prompts, questions after an operative is incapacitated, automatic
  skipping of a counteraction nobody can perform. `flowTick()` runs after every tap.
- `src/dice/attack.js`: the guided attack `G.act.atk = {k, st, i}` inside the step card, on top of the existing dice state `D()`.
  Shoot: aim, target, atk, def, res, more, hot. Fight: aim, target, roll, roll2, fight. `hand` = resolved freely in the Dice tab.
- `D().fx` = firefight ploys that change the dice of this attack.
- A new killzone reaction (Guard) = one more entry in `MOM` with its own moment after an enemy action.
- Tests: `tools/test-attack.cjs` (new), `test-flow`, `test-stuck`, adapter of the stress test.

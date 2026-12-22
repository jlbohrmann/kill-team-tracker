# v13 example-game changes

The example game (the `window.KTEX` script at the end of `source/artifact.html`) was edited directly for v13.
These files are the step blocks and the script that replaced the v12 steps:

- `apply.py` replaces the v12 step blocks with the files below and fixes the mine ring, door label and distances.
  Usage: extract the KTEX `<script>` from `versions/v12/artifact.html` to a file, then `python3 apply.py <in.js> <out.js>`.
  The phone layout (scrolling below the map, Map/Text button), the ring renderer rename (`ring3`) and the mine z-order
  were further small edits made by hand afterwards; `versions/v13/artifact.html` is the reference.
- `steps_*.js`: one activation or one action per step (83 steps instead of 46).

Equipment positions were checked against the universal equipment rules:
Portable Barricade (12.6, 7.9) on the floor, >2" from ruin D's doorway; Mines (15.75, 11.3, on light rubble I) >2" from
the stronghold A door and other markers; Ladder 1 (16.6, 8.85) touching ruin D's south wall.

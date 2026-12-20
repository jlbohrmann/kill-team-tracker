# v17 patch (fix list 1–16)

`python3 tools/patch-v17/apply.py versions/v16/artifact.html out.html` reproduces artifact 1797725428-f5fe.

- main.py: tracker (both language branches): Chapter Tactics keywords and boxes, Engage/Conceal colours,
  marker states (G.mks), default official map instead of the Volkus placeholder, 3D map: doorFix (wider doors,
  closed wall slits, hatch/breach labels), dSort (per-object depth order against flicker), pan + recenter,
  territory tint, 40 mm markers, marker/door labels and info.
- ex.py: example game: tappable ploys/equipment (EXW), ploys per TP in the scoreboard, incapacitated
  operatives greyed until the next Ready step, Cloud of Flies area, brighter ladders, door labels, pan/recenter.
- window.KTK is a small test hook (setSel, doors, cmd).

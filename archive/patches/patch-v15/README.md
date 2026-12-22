# v15 patch: AO2024 maps

- `vol24.json` – Volkus AO2024 maps 1–6, `bheta24.json` – Bheta-Decima AO2024 maps 1–6.
  Built from photos of the printed Approved Ops 2024 map sheet (Volkus pieces use the
  piece shapes of the AO2025 data, placed and rotated to match the sheet).
  Coordinates follow the tracker convention: x from the left, y from the **bottom** edge
  of the printed map (Edge A), quarter inches.
- Gallowdark AO2024 maps 1–6 are identical to the AO2025 ones (compared wall by wall and
  hatch by hatch), so they are aliased in the artifact with neutral markers.
- AO2024 maps without a set killzone (generic) are not built yet (Herbert: leave out for now).
- `PRELIM` in the artifact lists maps with missing information; they are labelled
  "preliminary map" / "vorläufige Karte" in italic (currently AO2025 Octarius 1–6: no
  official terrain layout, and AO2024 generic 1–6: not built).

Apply: `python3 apply.py <v14 artifact.html>` (both language branches).

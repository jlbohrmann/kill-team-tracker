# Kill Team Tracker – standalone app

The Kill Team Tracker from Claude as an installable offline web app for iPhone, iPad and PC.

**Live app:** https://jlbohrmann.github.io/kill-team-tracker/

## Install
- **iPhone/iPad:** open the link in Safari → Share → **Add to Home Screen**.
- **PC:** open the link in Chrome or Edge → install icon in the address bar.
- **PC, single file:** `download/KillTeamTracker.html`, double-click, runs offline (does not auto-update).

Open the app once while online; afterwards it works offline. Each time it is opened online it loads
the newest published version automatically.

## Versions and updates
- Claude checks the tracker artifact weekly (Sunday evening, Swiss time) and whenever asked. When it changed, it rebuilds, publishes a new version
  `vN`, archives it in `versions/vN/` and adds it to [CHANGELOG.md](CHANGELOG.md).
- The current version is shown in the app under **⋯** and in `version.json`.
- To go back to an older version, see [RECOVERY.md](RECOVERY.md).

## Data
Everything is stored on the device. Use **⋯ → Backup speichern / Backup laden…** to move data between devices.

## Repository layout
| Path | What |
|---|---|
| `source/artifact.html` | The Claude artifact, unchanged |
| `tools/build.py` | Turns the artifact into the app (`python3 tools/build.py --artifact-version <id>`) |
| `tools/sw.template.js` | Offline cache template |
| `versions/vN/` | Archive of every published version (see RECOVERY.md) |
| `index.html`, `sw.js`, `version.json`, `download/` | Build output (generated, do not edit by hand) |
| `fonts/`, icons, `manifest.webmanifest` | Static app files |

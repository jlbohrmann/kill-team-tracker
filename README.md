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
- Claude checks for official rule changes monthly (1st of the month, Swiss time) and whenever asked. When the tracker changes, it publishes a new version
  `vN`, archives it in `versions/vN/` and adds it to [CHANGELOG.md](CHANGELOG.md).
- The current version is shown in the app under **⋯** and in `version.json`.
- To go back to an older version, see [RECOVERY.md](RECOVERY.md).

## Data
Everything is stored on the device. Use **⋯ → Save backup / Load backup…** to move data between devices.

## Repository layout
| Path | What |
|---|---|
| `src/` | The tracker's source, split by topic (`src/MAP.md` lists every file) |
| `tools/build.py` | Joins `src/` into the artifact page and the app |
| `tools/test.cjs` | Automatic test |
| `archive/` | Switched off for now: other killzones, the German version; old patch scripts |
| `versions/vN/` | Archive of every published version (see RECOVERY.md) |
| `source/`, `index.html`, `sw.js`, `version.json`, `download/` | Build output (generated, do not edit by hand) |
| `fonts/`, icons, `manifest.webmanifest` | Static app files |

How to change something: [CLAUDE.md](CLAUDE.md).

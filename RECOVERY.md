# Recovery: going back to an older version

Every published version has a number (`v1`, `v2`, …), a line in [CHANGELOG.md](CHANGELOG.md), and its own
archive folder `versions/vN/` with:

| File | What |
|---|---|
| `KillTeamTracker.html` | That version of the app as one offline file |
| `artifact.html` | The Claude artifact it was built from, byte for byte |
| `version.json` | App version, artifact version, SHA-256 of the artifact, build date |

The commit that published a version has a message starting with `vN:`. Nothing is ever deleted.

**Which version am I running?** In the app, tap **⋯** (top right). It shows the app version (e.g. `v8`),
the artifact version it was built from, and the build date.

## 1. Quickest: open an older version right now (no changes needed)
Open `https://jlbohrmann.github.io/kill-team-tracker/versions/vN/KillTeamTracker.html`
(replace `vN`, e.g. `v2`). It runs from the same address as the app, so your rosters and games are there.
To keep it offline on a PC, save that page (Ctrl+S) and double-click the saved file.

## 2. Put an older version back on the live app (with Claude)
Ask Claude in this project: *"Roll the Kill Team app back to vN."* Claude does:
```bash
cp versions/vN/artifact.html source/artifact.html
python3 tools/build.py --artifact-version <artifact_version from versions/vN/version.json> --note "Rollback to vN"
git add -A && git commit -m "vM: rollback to vN" && git push origin main
```
The rollback is published as a **new** version number (vM) so devices notice the change and reload.
Claude also pauses the weekly auto-update, otherwise it would republish the newer artifact.

## 3. Put an older version back on the live app (by hand, without Claude)
1. On github.com open the repository, go to `versions/vN/KillTeamTracker.html` and download it (Download raw file).
2. Rename it to `index.html`.
3. In the repository, upload it to the top folder with **Add file → Upload files**, replacing `index.html`.
4. Open `sw.js`, click the pencil icon, and raise the number in `const VERSION = 'kt-v…'` above the current one. Commit.
GitHub Pages republishes within 1–2 minutes. The app then loads the old version the next time it is opened online.

## 4. Restore the tracker in Claude itself
`versions/vN/artifact.html` is exactly the artifact of that time. Ask Claude to republish it to the
"Kill Team Tracker" artifact.

## Your game data
Rosters, ploys and games live on each device, not in the repository, and survive updates and rollbacks.
Before a rollback, save a backup with **⋯ → Backup speichern** to be safe.

# Recovery: going back to an older version

Every published version has a git tag (`v1`, `v2`, …) and a line in [CHANGELOG.md](CHANGELOG.md).
Each tag contains the exact tracker that was live, including the untouched Claude artifact in
`source/artifact.html`. Nothing is ever deleted, so any version can be restored.

**Which version am I running?** In the app, tap **⋯** (top right). It shows the app version (e.g. `v3`),
the artifact version it was built from, and the build date.

## 1. Quickest: use an old version right now on a PC (no changes needed)
1. Open https://github.com/jlbohrmann/kill-team-tracker/tags and click the version you want.
2. Open `download/KillTeamTracker.html` and click **Download raw file**.
3. Double-click the downloaded file. It runs offline. Use **⋯ → Backup laden…** to bring your data in.

## 2. Put an older version back on the live link (with Claude)
Ask Claude in this project: *"Roll the Kill Team app back to vN."* Claude follows these steps:
```bash
git checkout vN -- source/artifact.html
python3 tools/build.py --artifact-version <artifact_version from vN's version.json> --note "Rollback to vN"
git add -A && git commit -m "vM: rollback to vN" && git tag vM && git push origin main --tags
```
The rollback is published as a **new** version number (vM), so devices notice the change and reload.
Never re-push an old tag over `main` unchanged: devices would keep the newer cached copy.
Also pause the hourly auto-update (ask Claude), or it will republish the newer artifact.

## 3. Put an older version back on the live link (by hand, without Claude)
1. On https://github.com/jlbohrmann/kill-team-tracker/tags download the zip of version vN.
2. In the repository on github.com, upload `index.html` and `download/KillTeamTracker.html` from that zip
   (Add file → Upload files), replacing the current ones.
3. Edit `sw.js` on github.com and raise the number in `const VERSION = 'kt-v…'` above the current one.
4. Commit. GitHub Pages republishes within 1–2 minutes.

## 4. Restore the tracker in Claude itself
`source/artifact.html` in tag vN is byte-for-byte the artifact of that time (its SHA-256 is in
`version.json` and CHANGELOG.md). Ask Claude to republish it to the "Kill Team Tracker" artifact.

## Your game data
Rosters, ploys and games live on each device, not in the repository, and are kept across updates and
rollbacks. Before a rollback, save a backup with **⋯ → Backup speichern** to be safe.

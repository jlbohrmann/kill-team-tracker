# Kill Team Tracker – standalone app

The same tracker as in Claude, as a self-contained web app. No Claude, no account and no internet
needed once it is installed. Everything (games, rosters, ploys, saved weapons) is stored on the device.

## PC (Windows/Mac), quickest
Open `KillTeamTracker.html` (the single file) by double-clicking it. It runs fully offline in any browser.
Keep the file in one place: the browser remembers your data per file location.

## Live app
**https://jlbohrmann.github.io/kill-team-tracker/** (GitHub Pages, deployed from `main`).

## iPhone / iPad (and PC as an installed app)
iOS only installs web apps from an https address. The live link above is that address; the steps below are for hosting a copy elsewhere:

1. Unzip `kill-team-tracker-app.zip`.
2. Go to https://app.netlify.com/drop and drag the unzipped folder onto the page
   (free; sign up so the link does not expire). You get an address like `https://something.netlify.app`.
   Any static host works too (GitHub Pages, Cloudflare Pages, your own web space).
3. iPhone/iPad: open that address in **Safari** → Share button → **Add to Home Screen**.
   PC: open it in Chrome or Edge → install icon in the address bar (or menu → "Install app").
4. Open it once while online. After that it works offline, also in airplane mode.

## Moving your data between devices
Each device keeps its own data. Use the **⋯** menu (top right) → **Backup speichern** to export a
`.json` file, and **Backup laden…** on the other device to import it.
Data from the Claude version is not carried over automatically.

## Updating
Replace the files on the host and bump `VERSION` in `sw.js` (e.g. `kt-v2`). The app picks up
the new version the next time it is opened online.

# Two-device version (archived in v74, 31 Dec 2026)

Prototype 5, based on v53: two phones play one game, connected with a 6-digit code. It never was part of the normal app; it had its own address `/2p/`.
The built page is not kept here: it is in `2p/` of commit 5165769 and earlier.

- `twop/`: the sources (were `src/twop/`), `test-2p.cjs`: its test (was in `tools/`)
- `build.patch`: what was taken out of `tools/build.py`

## Take it up again
1. `git mv archive/two-devices/twop src/twop`, `git mv archive/two-devices/test-2p.cjs tools/`, `patch -R -p1 < archive/two-devices/build.patch`
2. `src/order.json`: add `"twop": ["twop/config", "twop/qr", "twop/net", "twop/sync", "twop/turns", "twop/share"],`
3. `tools/sw.template.js`, in the fetch handler after the check of the origin:
   `if (!registration.scope.endsWith('/2p/') && new URL(req.url).pathname.includes('/2p/')) return;`
4. `proto_page` in `tools/build.py` renames the stored keys, so that both apps do not share games. New ones since v53: `kt-log-v1`, `kt-awake-v1`.
5. New since v53 and not known to it: the question about cover (`at-cv`), the question after a move (`f:trapno`, `f:hwm`, `f:sctrap`), all teams from v57 on, the map measuring of v73.

## How it works
Two-device prototype (`src/twop/`, own address `/2p/`, own number, own saved games): the same sources plus the `twop` files; the normal app and the artifact do not contain it.
`python3 tools/build.py proto` builds the next prototype into `2p/` .
Both players make entries: `sync.js` (state, secrets, merging; each device writes only its own entry of the online service, the first one puts them together),
`turns.js` (`k2Owner`: whose entry a button is; own dice in an attack), `share.js` (choice "One device / Two devices" in the setup, hooks into the app).
The code has 6 digits (2-9), the second place starts with a letter (`k2Code`, `k2Pair`), so the access rules stay as they are. The device that sets up is Player 1;
each device can only open its own kill team (`ssRows` in `share.js`).
A new secret choice of a mode or team needs a line in `K2SEC` or `k2Out()` (`sync.js`); a new button whose `data-s` is not the player who taps: `K2NOS` (`turns.js`).
Online service: `src/twop/config.js`, its access rules `src/twop/rules.json` (after a change they must also be pasted into the Firebase console).
`node tools/test-2p.cjs [--shots DIR]` (two phones and a local copy of the service; `--only play|random`, `--taps N --seed N`; `--live`: the real one).

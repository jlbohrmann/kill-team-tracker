# Archived killzones

Herbert asked on 20 Dec 2026 to use only Volkus for now. These files are complete and tested (v18: all 84 official maps
drew exactly as in v17). Mission "Betrayal" (Archivist, Tomb World) stays in src/nemesis/data.js and is offered again
automatically when Tomb World is switched on.

Switch one on:
1. `git mv archive/killzones/<name>.js src/killzones/`
2. add `<name>` to `killzones` in `src/order.json` (the killzone choice in the setup appears when there is more than one)
3. put back the sentences about it that v18 removed: `git log -p --grep="Only Volkus" -- src/tutorial src/ui/steps.js`

Test build with everything on: `python3 tools/build.py --all-killzones --out /tmp/all.html`

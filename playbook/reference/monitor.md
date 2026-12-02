# Figma Console Monitor

The monitor **observes** design systems. ds-ops may **report** a status pack into it after Check! so the desktop/phone board matches. It must **never change or ship** the monitor application.

## Hard boundary

Allowed from ds-ops / Check! / Go! on a target DS:

- Call the monitor’s sync API / script to write/update the **status pack** consumed by the running app
- Soft-skip when the monitor repo is absent

Forbidden:

- Edit files under `figma-console-monitor` (or `FIGMA_CONSOLE_MONITOR_ROOT`) except via that sync API’s own pack outputs if they land in monitor `.tmp`/pack paths the sync owns
- Scaffold agent/repo rules, contracts, or check scripts into the monitor
- `git commit` / merge / push / release / tag / branch cleanup in the monitor repo
- Treat New! / Go! as applying to the monitor
- “Fix” monitor UI, Electron, scoring, or packaging as part of a DS ops session

If the monitor itself needs changes, that is a **separate** task outside ds-ops.

## Resolve monitor root

1. `process.env.FIGMA_CONSOLE_MONITOR_ROOT` (or profile `monitor.rootEnv`)
2. Sibling folder named `figma-console-monitor` (or profile `monitor.siblingName`) next to the DS root

Requires `lib/sync-system-status.js` in the monitor repo.

## Soft-skip

If missing: log skip; Check! offline can still pass. Do **not** claim “monitor updated.”

## Sync (report only)

Prefer `require(monitor/lib/sync-system-status.js).sync({ dsRoot })` (or `sdsRoot` alias). Fallback spawn monitor’s sync script with `DS_ROOT` / `SIMPLE_DS_ROOT` set to the target DS.

That sync updates packs the monitor reads. It is not permission to modify the monitor’s source tree or ship the app.

# Figma Console Monitor

After system-status refresh, push the pack so the desktop/phone board matches Check!.

## Resolve monitor root

1. `process.env.FIGMA_CONSOLE_MONITOR_ROOT` (or profile `monitor.rootEnv`)
2. Sibling folder named `figma-console-monitor` (or profile `monitor.siblingName`) next to the DS root

Requires `lib/sync-system-status.js` in the monitor repo.

## Soft-skip

If missing: log skip; Check! offline can still pass. Do **not** claim “monitor updated.”

## Sync

Prefer `require(monitor/lib/sync-system-status.js).sync({ dsRoot })` (or `sdsRoot` alias). Fallback spawn monitor’s sync script with `DS_ROOT` / `SIMPLE_DS_ROOT` set to the target DS.

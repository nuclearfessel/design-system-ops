# design-system-ops playbook

Ops layer for design systems. **Not** a UI framework. Simple DS is one adapter example.

Start from the kit root [`AGENTS.md`](../AGENTS.md), then use this folder.

## When operating

1. Read [`AGENTS.md`](../AGENTS.md), then this file, then only the refs you need under [`reference/`](reference/).
2. Inventory **Figma Console MCP / Desktop Bridge** first when available; then the target repo.
3. Load or draft `ds.profile.json` (stack-agnostic adapter).
4. Classify stage → scaffold/connect → run **enabled** gate lanes only.
5. Never invent Figma Agree from packs/snapshots. Never rewrite product components to “look like Simple DS.”
6. **Figma Console Monitor is read/report-only.** Soft-sync status packs when present. Never edit, scaffold into, commit, merge, push, release, or otherwise ship the monitor app (`figma-console-monitor`). Only the target design system ships.

## Stages

| Stage | Signal | Action |
| --- | --- | --- |
| Infancy | Bridge libraries; no usable code | Ops-first greenfield optional; stub contracts from published masters; Figma-first gate |
| Partial | Some code + Figma; gaps | `fill-gaps` templates; enabled lanes only |
| Disconnected | Rich Figma + implementation + docs; weak ops | `connect` overlay; map paths; pair contracts; full enabled gate |
| Wired | Profile + contracts + checks + monitor hook | Operate Check! for enabled lanes |

Details: [maturity.md](reference/maturity.md), [connect-existing.md](reference/connect-existing.md), [profile-adapters.md](reference/profile-adapters.md).

## Commands (when the human says them)

Quoting these words while explaining is not a command.

- **Check!** → [check-gate.md](reference/check-gate.md) (Figma-first subset if infancy)
- **New!** / **Go!** → [ship-commands.md](reference/ship-commands.md)
- Monitor report → [monitor.md](reference/monitor.md)

## Kit CLIs

From the kit root:

```bash
node bin/apply-templates.mjs --mode greenfield|connect|fill-gaps --target <dsRoot> --profile <profile.json>
```

## Hard rules

- Stack-agnostic: no required React, Storybook, or CSS-vars; capabilities follow the profile.
- Live Bridge only for Figma pass/fail; reconnect + `refreshCache` before Foundations audit.
- Burn findings you can fix; defer with blockers (tokens-only Foundations false positives, product API mismatches on disconnected systems).
- Soft-skip monitor if absent; do not pretend monitor updated.
- Never change the Figma Console Monitor codebase or ship it via New!/Go!/Check!; report packs only.

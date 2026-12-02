---
name: ds-ops
description: >-
  Stack-agnostic design-system ops: inventory maturity (Figma-only infancy,
  partial, disconnected Carbon-class, wired), draft ds.profile.json, scaffold or
  connect contracts/Check!/New!/Go!/Figma Console MCP rails without rewriting
  product code. May report status packs into Figma Console Monitor; never edits
  or ships the monitor. Use when wiring or booting a design system, connecting
  Carbon-like stacks, Figma-only libraries, or Check!.
disable-model-invocation: true
---

# ds-ops

Ops layer for design systems. **Not** a UI framework. Simple DS is one adapter.

Non-Cursor hosts: start from repo root [`AGENTS.md`](../../AGENTS.md) (same playbook; no `skill:install` required).

## When invoked

1. Read this file, then open needed refs under `reference/` (same skill folder or kit `skill/ds-ops/reference/`).
2. Inventory **Figma Console MCP / Desktop Bridge** first when available; then the target repo.
3. Load or draft `ds.profile.json` (stack-agnostic adapter).
4. Classify stage → scaffold/connect → run **enabled** gate lanes only.
5. Never invent Figma Agree from packs/snapshots. Never rewrite product components to “look like Simple DS.”
6. **Figma Console Monitor is read/report-only from this skill.** Soft-sync status packs into it when present. Never edit, scaffold into, commit, merge, push, release, or otherwise ship the monitor app (`figma-console-monitor`). Monitor changes are out of scope for ds-ops — only the target design system ships.

## Stages

| Stage | Signal | Action |
| --- | --- | --- |
| Infancy | Bridge libraries; no usable code | Ops-first greenfield optional; stub contracts from published masters; Figma-first gate |
| Partial | Some code + Figma; gaps | `fill-gaps` templates; enabled lanes only |
| Disconnected | Rich Figma + implementation + docs; weak ops | `connect` overlay; map paths; pair contracts; full enabled gate |
| Wired | Profile + contracts + checks + monitor hook | Operate Check! for enabled lanes |

Details: [maturity.md](reference/maturity.md), [connect-existing.md](reference/connect-existing.md), [profile-adapters.md](reference/profile-adapters.md).

## Commands (when user says them)

- **Check!** → [check-gate.md](reference/check-gate.md) (Figma-first subset if infancy)
- **New!** / **Go!** → [ship-commands.md](reference/ship-commands.md)
- Monitor report → [monitor.md](reference/monitor.md)

## Kit CLIs

From the `design-system-ops` kit root:

- `npm run skill:install` — install this skill into `~/.cursor/skills/ds-ops`
- `node bin/apply-templates.mjs --mode greenfield|connect|fill-gaps --target <dsRoot> --profile <profile.json>`

## Hard rules

- Stack-agnostic: no required React, Storybook, or CSS-vars; capabilities follow the profile.
- Live Bridge only for Figma pass/fail; reconnect + `refreshCache` before Foundations audit.
- Burn findings you can fix; defer with blockers (tokens-only Foundations false positives, product API mismatches on disconnected systems).
- Soft-skip monitor if absent; do not pretend monitor updated.
- Never change the Figma Console Monitor codebase or ship it via New!/Go!/Check!; report packs only.

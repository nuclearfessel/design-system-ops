# design-system-ops

Stack-agnostic **ops kit** for design systems at any maturity. It is **not** a UI framework. Simple DS is one adapter example — React, Web Components, Vue, mixed monorepos, or Figma-only libraries all adapt through `ds.profile.json`.

| Stage | Meaning |
| --- | --- |
| Infancy (Figma-only) | Libraries in Figma Desktop Bridge; little or no code |
| Partial | Some implementation + Figma; missing ops lanes |
| Disconnected | Full product DS (e.g. Carbon-class) without Check!/contracts/monitor wiring |
| Wired mature | Profile + contracts + enabled checks + Console MCP + monitor report hook |

**Figma Console Monitor** is a separate observer app. This kit may soft-sync status packs into it; it must never edit, commit, or ship the monitor.

---

## Instructions for any agent

These steps work in Cursor, Claude Code, Codex, or any other coding agent. Prefer the skill pack under `skill/ds-ops/` when the host can load skills; otherwise treat that folder as the source of truth and follow it from this repo.

### 0. Prerequisites

- Node.js **≥ 20**
- This kit cloned (or available as a sibling of the target design-system repo)
- For Figma gates: **Figma Desktop** + **Figma Console MCP / Desktop Bridge** (`user-figma-console`). Do **not** use the official Figma plugin MCP for Check! lint/parity/Foundations audit
- Optional: sibling `figma-console-monitor` (or `FIGMA_CONSOLE_MONITOR_ROOT`) for status **reporting only**

### 1. Load the playbook

1. Read [`skill/ds-ops/SKILL.md`](skill/ds-ops/SKILL.md).
2. Open only the refs you need under [`skill/ds-ops/reference/`](skill/ds-ops/reference/):
   - Maturity → `maturity.md`
   - Profile shape → `profile-adapters.md`
   - Connect Carbon-class / existing DS → `connect-existing.md`
   - **Check!** → `check-gate.md`
   - **New!** / **Go!** → `ship-commands.md`
   - Monitor boundary → `monitor.md`
3. Work in the **target design-system repo** (or create one via greenfield). Do not treat this kit as the product app unless the task is updating the kit itself.

### 2. Inventory, then classify

1. If Bridge is available: reconnect, diagnose, list open files; note Foundations-like and Components-like file keys.
2. Scan the target repo (package manager, exports, tokens, docs host, existing checks).
3. Classify **Infancy / Partial / Disconnected / Wired** using `maturity.md`.
4. Draft or load `ds.profile.json` at the target root (start from `templates/profiles/*.example.json`). Enable only lanes that apply.

### 3. Scaffold or connect (do not rewrite product UI)

From this kit root:

```bash
# Ops-first greenfield (no framework app by default)
node bin/apply-templates.mjs --mode greenfield --target ../my-ds --profile templates/profiles/figma-only.example.json

# Connect overlay beside an existing repo (does not overwrite product sources)
node bin/apply-templates.mjs --mode connect --target ../carbon-or-other --profile templates/profiles/disconnected.example.json

# Fill only missing ops files
node bin/apply-templates.mjs --mode fill-gaps --target ../simple-ds --profile templates/profiles/simple-ds.example.json
```

Use `--force` only when intentionally overwriting kit-owned files.

**Never:** restyle their components to “look like Simple DS,” invent Figma Agree from packs/snapshots, or edit/ship `figma-console-monitor`.

### 4. Pair contracts

- Add/update contracts under the profile `paths.contractsDir`.
- Attach `figma.nodeId` via Console MCP when unambiguous.
- Keep unpublished `_` / `.` Figma masters out of published parity failures.
- Composition masters (`Form*`, `Card Grid*`, `Hero*`, `Panel*`, `Page*` — or profile allowlist) are not missing React components.

### 5. User commands (exact words)

When the human says these, treat them as commands (quoting them while explaining is not):

| Command | Agent action |
| --- | --- |
| **Check!** | Run the gate in `check-gate.md`: enabled offline `check*` lanes + live Figma Console MCP. Burn every finding you can fix (all severities). Write `.tmp/figma-system-status.json`, refresh system-status when enabled, **report** packs to the monitor if present. Do not commit unless they also said **Go!**. |
| **New!** | Update default branch; recreate local `updates-fixes` from it; continue the request on that branch. |
| **Go!** | Ship the **target DS** (or this kit if that is the workspace): commit, merge/push default branch, release/tag only when consumer impact, delete other branches. **Never** New!/Go! the monitor app. |

### 6. Check! minimum path (any agent)

1. Offline, from the **target** root: run enabled scripts (usually `npm run check`).
2. Live Bridge: `figma_reconnect` → diagnose / list files → enable toolsets → pin Foundations + Components from the profile.
3. Foundations: `figma_get_variables` with `refreshCache: true`, then `figma_audit_design_system` / `figma_audit_design_system_report` with `forceRefresh: true`.
4. Lint contract nodes + composition pages from the profile (`wcag`, `design-system`, `layout`).
5. Library parity + design↔code adherence per `check-gate.md` (consumer dirs only for code adherence).
6. Refresh system-status; soft-skip monitor if absent — never claim it updated if skipped.
7. Report: every finding (critical / warning / info) with fix or deferral + blocker.

Infancy may use the **Figma-first subset** (Bridge + Foundations + inventory + known page lints; code lanes Not checked).

### 7. Cursor-only skill install (optional)

Hosts that use Cursor user skills:

```bash
npm run skill:install
```

Copies `skill/ds-ops` → `~/.cursor/skills/ds-ops` (Windows: `%USERPROFILE%\.cursor\skills\ds-ops`).

Other hosts: point the agent at `skill/ds-ops/SKILL.md` (or copy that tree into the host’s skill/prompt directory).

### 8. Hard rules (all agents)

1. Stack-agnostic — capabilities follow `ds.profile.json`, not React/Storybook assumptions.
2. Live Bridge only for Figma pass/fail — no packs/snapshots as truth.
3. Burn findings; defer only with an explicit blocker.
4. Monitor is **read/report-only** — sync status packs; never edit, scaffold into, commit, merge, push, or release the monitor.
5. Only the target design system (or this kit) ships via **Go!**.

---

## Layout

| Path | Role |
| --- | --- |
| `skill/ds-ops/` | Agent playbook (SKILL + references) |
| `templates/` | Profiles, contracts schema, check scripts, system-status stubs |
| `bin/install-skill.mjs` | Install skill into Cursor user skills |
| `bin/apply-templates.mjs` | greenfield / connect / fill-gaps onto a target DS |

## Invoke examples

- “Using design-system-ops, connect this Carbon-like repo — don’t change product components.”
- “Classify maturity and draft `ds.profile.json`.”
- “Check!”
- “New! then wire contracts for Button and Input.”
- “Go!”

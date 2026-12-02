<p align="center">
  <img src="docs/brand/directions/B-gatehouse.svg" alt="design-system-ops — the ops layer for design systems" width="100%">
</p>

---

## Install & use

### 1. Prerequisites

- Node.js **≥ 20**
- This kit cloned next to (or reachable from) the **target** design-system repo
- For Figma gates: **Figma Desktop** + **[Figma Console MCP](https://docs.figma-console-mcp.southleft.com/) / Desktop Bridge** — not the official Figma plugin MCP
- Optional: `figma-console-monitor` sibling / `FIGMA_CONSOLE_MONITOR_ROOT` for status **reporting only**

### 2. Attach an agent

Add this repo (or at least `AGENTS.md` + `playbook/`) to the agent’s context and tell it to follow [`AGENTS.md`](AGENTS.md). No IDE-specific install is required.

Optional Cursor skill:

```bash
npm run skill:install
```

### 3. Classify, then apply templates

From this kit root, pick a mode for the target:

```bash
# Figma-first / little or no code
node bin/apply-templates.mjs --mode greenfield --target ../my-ds --profile templates/profiles/figma-only.example.json

# Existing product DS (Carbon-class) — do not restyle components
node bin/apply-templates.mjs --mode connect --target ../carbon-or-other --profile templates/profiles/disconnected.example.json

# Some ops already present
node bin/apply-templates.mjs --mode fill-gaps --target ../simple-ds --profile templates/profiles/simple-ds.example.json
```

Draft or load `ds.profile.json` at the target root. Enable only applicable lanes. Pair contracts under `paths.contractsDir`; attach `figma.nodeId` via Console MCP when unambiguous.

| Stage | Rule of thumb | Mode |
| --- | --- | --- |
| **Infancy** | Bridge libraries; little or no code | `greenfield` |
| **Partial** | Some code + Figma; gaps | `fill-gaps` |
| **Disconnected** | Rich product DS; weak ops | `connect` |
| **Wired** | Profile + contracts + checks + monitor hook | Operate |

Details: [maturity.md](playbook/reference/maturity.md) · [profile-adapters.md](playbook/reference/profile-adapters.md)

### 4. Run commands (when you mean them)

Quoting these words while explaining is not a command.

| Command | Meaning |
| --- | --- |
| **Check!** | Gate: offline checks + live Figma Console. Fix findings. Do not commit. |
| **New!** | Recreate branch `updates-fixes` from the latest default branch; continue there. |
| **Go!** | Ship the **target design system** (or this kit). Never ship `figma-console-monitor`. |

```text
Follow design-system-ops AGENTS.md. Connect this existing design system — do not change product components.
```

```text
Classify maturity and draft ds.profile.json.
```

```text
Check!
```

```text
New! then wire contracts for Button and Input.
```

```text
Go!
```

Full gate: [check-gate.md](playbook/reference/check-gate.md) · ship: [ship-commands.md](playbook/reference/ship-commands.md)

---

## What you get

| You get | You don’t get |
| --- | --- |
| Maturity classification and a profile adapter | A new component library to adopt |
| Contracts + enabled check lanes | A forced React / Storybook stack |
| Live Figma Console / Desktop Bridge gates | Pass/fail invented from monitor packs |
| Soft status sync into Figma Console Monitor | Edits, commits, or releases of the monitor |

**Figma Console Monitor** is a separate observer app. This kit may soft-sync status packs into it; it must never edit, commit, or ship the monitor.

Live Bridge is truth for Figma pass/fail. Packs and System Status snapshots are not.

---

## Hard rules

1. Stack-agnostic — follow `ds.profile.json`, not React/Storybook defaults.
2. Do not invent Figma Agree from monitor packs or System Status snapshots.
3. Do not restyle product components to match another design system.
4. Figma Console Monitor is **read/report-only**.
5. Only the target design system (or this kit) ships via **Go!**.

---

## Layout

| Path | Role |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Agent entrypoint |
| [`playbook/`](playbook/) | Ops playbook + reference |
| `templates/` | Profiles, contracts schema, check scripts, status stubs |
| `bin/apply-templates.mjs` | greenfield / connect / fill-gaps onto a target DS |
| `docs/brand/` | Logo package (not part of the ops loop) |

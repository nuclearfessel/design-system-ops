# Agent instructions (any host)

Use this file when you are **not** Cursor, or when Cursor skills are unavailable.  
Cursor may also follow it; the optional Cursor skill install only copies the same playbook into `~/.cursor/skills/ds-ops`.

**You are operating design-system ops, not shipping a UI framework.** The product under change is the **target design-system repo** (or this kit when editing ops itself). Simple DS is one adapter example.

## First actions

1. Read this file fully.
2. Read [`skill/ds-ops/SKILL.md`](skill/ds-ops/SKILL.md) next.
3. Open refs under [`skill/ds-ops/reference/`](skill/ds-ops/reference/) as needed — do not invent gate steps that contradict those files:
   - `maturity.md` — classify Infancy / Partial / Disconnected / Wired
   - `profile-adapters.md` — `ds.profile.json`
   - `connect-existing.md` — Carbon-class / existing systems
   - `check-gate.md` — **Check!**
   - `ship-commands.md` — **New!** / **Go!**
   - `monitor.md` — monitor is report-only
4. Work in the **target DS root**. Clone or locate this kit as a sibling if you need `bin/apply-templates.mjs`.

## How to load this kit on common hosts

| Host | How to attach the playbook |
| --- | --- |
| **Any agent** | Open this repo (or add it to context). Start from `AGENTS.md` → `skill/ds-ops/SKILL.md`. |
| **Claude Code** | Point the session at this repo, or copy/symlink `skill/ds-ops/` into the project’s skill/plugin path your host documents. Prefer instructing: “Follow `AGENTS.md` and `skill/ds-ops/` in design-system-ops.” |
| **Codex / GPT coding agents** | Include `AGENTS.md` + `skill/ds-ops/SKILL.md` in the task context or project instructions. Run CLIs from the kit root with absolute paths to `--target`. |
| **Generic / CI agents** | Same as any agent: checkout kit + target; no Cursor skill install required. Figma Console MCP must be available for live Figma gates. |
| **Cursor** | Optional: `npm run skill:install` from the kit root, then invoke skill **ds-ops**. Or follow this file without installing. |

There is **no** separate non-Cursor skill binary. The playbook **is** `skill/ds-ops/` (Markdown). Hosts that cannot load “skills” simply **read those files**.

## Operating loop

1. **Inventory** — Figma Console MCP / Desktop Bridge first when available (`reconnect`, diagnose, list open files); then the target repo.
2. **Classify** maturity (`maturity.md`).
3. **Profile** — draft or load `ds.profile.json` at the target root from `templates/profiles/*.example.json`. Enable only applicable lanes.
4. **Scaffold / connect** from the kit root (never rewrite product components to match another DS):

```bash
node bin/apply-templates.mjs --mode greenfield|connect|fill-gaps --target <dsRoot> --profile <profile.json>
```

5. **Pair contracts** under `paths.contractsDir`; attach `figma.nodeId` via Console MCP when unambiguous. Composition allowlist / `_`/`.` unpublished rules: see SKILL + `check-gate.md`.
6. Run **user commands** only when the human says them (quoting while explaining is not a command):

| Command | Meaning |
| --- | --- |
| **Check!** | Full gate per `check-gate.md`. Do not commit. |
| **New!** | Recreate `updates-fixes` from latest default branch; continue there. |
| **Go!** | Ship the **target DS** (or this kit). Never ship `figma-console-monitor`. |

## Check! (summary)

Details: [`skill/ds-ops/reference/check-gate.md`](skill/ds-ops/reference/check-gate.md).

- Offline: enabled `check*` scripts from the **target** root (often `npm run check`).
- Figma: **Console MCP / Desktop Bridge only** — not the official Figma MCP.
- Live Bridge for pass/fail; `refreshCache` / `forceRefresh` before Foundations audits; no packs/snapshots as truth.
- Burn every finding you can fix (critical, warning, info). Defer only with a blocker.
- Write `.tmp/figma-system-status.json`; refresh system-status when enabled; **report** packs to Figma Console Monitor if present (soft-skip if absent — do not claim updated).

## Hard rules

1. Stack-agnostic — follow the profile, not React/Storybook defaults.
2. Do not invent Figma Agree from monitor packs or System Status snapshots.
3. Do not restyle product components to “look like Simple DS.”
4. **Figma Console Monitor is read/report-only** — never edit, scaffold into, commit, merge, push, release, or New!/Go! the monitor app.
5. Only the target design system (or this kit) ships via **Go!**.

## Kit paths

| Path | Role |
| --- | --- |
| `AGENTS.md` | This entrypoint (any host) |
| `skill/ds-ops/` | Full playbook |
| `templates/` | Profiles, schema, check scripts, status stubs |
| `bin/apply-templates.mjs` | Apply ops overlay to a target DS |
| `bin/install-skill.mjs` | Cursor-only convenience copy into user skills |

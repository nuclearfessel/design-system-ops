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

## Agents

**Start at [`AGENTS.md`](AGENTS.md).** Details live in [`playbook/`](playbook/).

Add this repo (or `AGENTS.md` + `playbook/`) to the agent’s context and instruct it to follow `AGENTS.md`. No IDE install step is required.

### Prerequisites

- Node.js **≥ 20**
- This kit cloned next to (or reachable from) the target design-system repo
- For Figma gates: **Figma Desktop** + **Figma Console MCP / Desktop Bridge** — not the official Figma plugin MCP
- Optional: `figma-console-monitor` sibling / `FIGMA_CONSOLE_MONITOR_ROOT` for status **reporting only**

### Apply templates

From this kit root:

```bash
node bin/apply-templates.mjs --mode greenfield --target ../my-ds --profile templates/profiles/figma-only.example.json
node bin/apply-templates.mjs --mode connect --target ../carbon-or-other --profile templates/profiles/disconnected.example.json
node bin/apply-templates.mjs --mode fill-gaps --target ../simple-ds --profile templates/profiles/simple-ds.example.json
```

### Example prompts

- “Follow design-system-ops `AGENTS.md`. Connect this existing design system — do not change product components.”
- “Classify maturity and draft `ds.profile.json`.”
- “Check!”
- “New! then wire contracts for Button and Input.”
- “Go!”

---

## Layout

| Path | Role |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Agent entrypoint |
| [`playbook/`](playbook/) | Playbook + reference docs |
| `templates/` | Profiles, contracts schema, check scripts, system-status stubs |
| `bin/apply-templates.mjs` | greenfield / connect / fill-gaps onto a target DS |

---

## Optional: Cursor skill adapter

Only if you use Cursor user skills. Everyone else can ignore this section.

```bash
npm run skill:install
```

Copies `playbook/` into `~/.cursor/skills/ds-ops` (with a thin `SKILL.md` wrapper). Source of truth remains `AGENTS.md` + `playbook/`.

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

## For agents (start here)

| Who | Where to start |
| --- | --- |
| **Claude Code, Codex, GPT agents, CI agents, any non-Cursor host** | **[`AGENTS.md`](AGENTS.md)** — host-agnostic entrypoint. Then read `skill/ds-ops/SKILL.md` and the refs it points to. No Cursor install. |
| **Cursor** | Same `AGENTS.md` works. Optional convenience: `npm run skill:install` → invoke skill **ds-ops** (copies the same Markdown playbook into `~/.cursor/skills/ds-ops`). |

There is no separate “non-Cursor skill package.” The playbook **is** Markdown under `skill/ds-ops/`. Non-Cursor agents **read those files** (or get them in context); they do not need `skill:install`.

### Prerequisites

- Node.js **≥ 20**
- This kit cloned (or sibling of the target design-system repo)
- For Figma gates: **Figma Desktop** + **Figma Console MCP / Desktop Bridge** — not the official Figma plugin MCP
- Optional: `figma-console-monitor` sibling / `FIGMA_CONSOLE_MONITOR_ROOT` for status **reporting only**

### Apply templates (any agent)

From this kit root:

```bash
node bin/apply-templates.mjs --mode greenfield --target ../my-ds --profile templates/profiles/figma-only.example.json
node bin/apply-templates.mjs --mode connect --target ../carbon-or-other --profile templates/profiles/disconnected.example.json
node bin/apply-templates.mjs --mode fill-gaps --target ../simple-ds --profile templates/profiles/simple-ds.example.json
```

Full operating loop, Check!/New!/Go!, monitor boundary, and per-host load notes: **[`AGENTS.md`](AGENTS.md)**.

### Cursor skill install (optional only)

```bash
npm run skill:install
```

Copies `skill/ds-ops` → `%USERPROFILE%\.cursor\skills\ds-ops` (or `~/.cursor/skills/ds-ops`). Skip this on every other host.

---

## Layout

| Path | Role |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | **Any-agent** entrypoint (Claude Code, Codex, etc.) |
| `skill/ds-ops/` | Full playbook (SKILL + references) — shared by all hosts |
| `templates/` | Profiles, contracts schema, check scripts, system-status stubs |
| `bin/apply-templates.mjs` | greenfield / connect / fill-gaps onto a target DS |
| `bin/install-skill.mjs` | Cursor-only convenience copy into user skills |

## Invoke examples

- “Follow design-system-ops `AGENTS.md` and connect this Carbon-like repo — don’t change product components.”
- “Classify maturity and draft `ds.profile.json`.”
- “Check!”
- “New! then wire contracts for Button and Input.”
- “Go!”

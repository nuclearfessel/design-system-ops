# design-system-ops

Stack-agnostic **ops kit** for design systems at any maturity:

| Stage | Meaning |
| --- | --- |
| Infancy (Figma-only) | Libraries in Figma Desktop Bridge; little or no code |
| Partial | Some implementation + Figma; missing ops lanes |
| Disconnected | Full product DS (e.g. Carbon-class) without Check!/contracts/monitor wiring |
| Wired mature | Profile + contracts + enabled checks + Console MCP + monitor report hook |

Simple DS is one **adapter example**, not the product. React, Web Components, Vue, mixed monorepos, or Figma-only all use `ds.profile.json`.

**Figma Console Monitor** is a separate observer app. This kit may soft-sync status packs into it; it must never edit, commit, or ship the monitor.

## Install the Cursor skill

```bash
npm run skill:install
```

Copies `skill/ds-ops` → `%USERPROFILE%\.cursor\skills\ds-ops`.

## Apply templates to a target DS

```bash
# Ops-first greenfield (no framework app by default)
node bin/apply-templates.mjs --mode greenfield --target ../my-ds --profile templates/profiles/figma-only.example.json

# Connect overlay beside an existing repo (does not overwrite product sources)
node bin/apply-templates.mjs --mode connect --target ../carbon-or-other --profile templates/profiles/disconnected.example.json

# Fill only missing ops files
node bin/apply-templates.mjs --mode fill-gaps --target ../simple-ds --profile templates/profiles/simple-ds.example.json
```

Use `--force` to overwrite existing kit files.

## Invoke in Cursor

Name the skill **ds-ops** (or ask to wire/boot/connect a design system). It will inventory Figma Bridge + repo, classify stage, scaffold/connect, then run stage-appropriate gates.

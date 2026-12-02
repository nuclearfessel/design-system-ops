# Connect existing (Disconnected / Carbon-class)

For systems that already have Figma + implementation + tokens + docs (any stack) but lack ops wiring.

## Do

1. Map trees into `ds.profile.json` (`stack`, paths, export strategy, docs, tokens, Figma keys).
2. Apply `--mode connect` overlay: profile, contracts schema, check scripts, agent/repo rules, system-status stubs, monitor reporter.
3. Add/pair contracts for each public component identity; attach `figma.nodeId` via Console MCP when unambiguous.
4. Wire `npm`/`pnpm`/`yarn` `check` scripts without removing their lint/test.
5. Run enabled Check! lanes; burn overlay-fixable findings; defer product API mismatches with blockers.

## Do not

- Rewrite or restyle their components into another DS
- Force React, Storybook, or CSS custom properties
- Overwrite product sources or docs stories
- Fake Agree for unpaired Figma/code gaps
- Change or ship the Figma Console Monitor app (report packs only — see `monitor.md`)

## Success

Ops connected: profile present, contracts pairing started, Check! runnable, monitor soft-sync available, product code and monitor app untouched.

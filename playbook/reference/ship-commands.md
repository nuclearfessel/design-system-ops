# New! and Go!

Default integration branch comes from profile `defaultBranch` (`main` or `master`).

## New!

1. Fetch/update default branch.
2. Recreate local branch `updates-fixes` from it (stop if that would discard uncommitted work).
3. Confirm branch, then continue the request.
4. Leave unrelated dirty files unstaged.

## Work on a branch

If on default branch before edits (and user did not say New!), create a short feature branch first. Do not commit directly on the default branch.

## Go!

Applies only to the **target design system** (or the design-system-ops kit when that is the workspace). **Never** New!/Go! the Figma Console Monitor app — ds-ops may report status packs into it, not ship it.

1. On feature branch: build published packages if this session changed them (profile-defined); commit with status/diff/log protocol; no secrets, no `.tmp/`, no empty commit. Do not stage monitor-repo paths.
2. Merge into default branch (PR or local merge); do not force-push default.
3. Push default branch.
4. Release/tag only when consumer package impact (or user asked).
5. Delete other local/remote branches except default (+ tags) **in the target repo only**.
6. Report SHAs, push, release status, deleted branches.

If Check! + Go! together: Check! first; stop ship on gate failure unless user ordered otherwise.

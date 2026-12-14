---
paths:
  - "mac/**"
  - "scripts/mac/**"
  - "src/lib/shell.ts"
---

# Lexi for Mac

`mac/` wraps the web build in a Swift shell and never forks it. `npm run mac` builds,
installs and opens it; `docs/STORES.md`, *macOS*, has the rest.

- It adds backups on disk, Services and ⌃⌥L, Spotlight over the cards (never dictionary
  entries), two widgets in `mac/Widget` that never grade, and the learner's own reminder
  with the app closed.
- The page talks to the shell only through `lib/shell.ts`. `scripts/mac/mac.test.ts`
  pins the bridge.
- Any door the shell adds grades through the same drills and store as the web.

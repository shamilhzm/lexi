---
paths:
  - "src/store.ts"
  - "src/store-*.test.ts"
  - "src/lib/idb.ts"
  - "src/lib/backup.ts"
  - "src/data/idmap.ts"
  - "src/lib/devseed.ts"
---

# Learner data

The Registrar vetoes any change that loses, re-points or deletes a learner's schedule,
saved words or settings. A local-first app holds the only copy of what somebody built,
and there is no server backup.

- Never delete a learner's FSRS rows because a feature moved. The `gex:*` and `gram:*`
  schedules from the retired syllabus stay, inert.
- A moved, renamed, merged or releveled card needs `ID_MAP` entries in
  `src/data/idmap.ts`, or its schedule silently points at nothing. `store-idmap.test.ts`
  guards this.
- Before adding a `localStorage` or IndexedDB key, ask whether a learner would miss it
  after a restore. If so, add it to `SETTING_KEYS` and to `store-backup.test.ts`.
- An exposure is never an FSRS write (`store-exposure.test.ts`).
- The dev seeder writes through `store.importData`, the app's own restore path. Every
  call site stays inside `if (import.meta.env.DEV)`.

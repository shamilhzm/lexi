---
paths:
  - "src/views/drills.tsx"
  - "src/components/WordDrill.tsx"
  - "src/session.ts"
  - "src/views/Review.tsx"
---

# Drills and sessions

A drill earns its place if it tests a property of the word. It goes if it tests a rule of
the language. `Mode` in `views/drills.tsx` lists the exercise types, and every surface
renders a drill through `ModeItem`.

- **Two banks, deliberately.** `eligibleModes` is what the scheduler weaves into a
  session: gender, plural and recall only. `reverse` and `cloze` apply to every card, and
  merging the banks grew a drill onto every flip. `practiceModes` is the full bank behind
  the graduation cap, cut to a run of four in `WordDrill.tsx`: `meaning` opens, `recall`
  closes, and the middle is shuffled.
- **Never render wrong German.** Every mode is gated in `canAsk`, so it cannot ask what it
  cannot mark honestly. `recallSafe` asks for typed recall only when the gloss points back
  at exactly one German answer. If a change can emit German, it needs a gate and a test
  that pins it.
- `SESSION_CEILING` in `session.ts` bounds a session.

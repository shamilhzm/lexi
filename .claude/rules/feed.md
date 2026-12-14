---
paths:
  - "src/views/Feed.tsx"
  - "src/lib/feedSlots.ts"
  - "src/components/JetztSlot.tsx"
  - "src/components/WortbauSlot.tsx"
  - "src/data/jetzt.ts"
  - "src/data/wortbau.ts"
---

# The feed and its slots

The feed is the front door: one German word per screen, scrolled, with its meaning shown
rather than hidden. It never grades, because scrolling is the weakest event in the app.

- Only a deliberate press counts. Bookmarking is the one honest signal, and it is an
  instruction: `buildBriefing` serves saved words first.
- The feed may record an **exposure**: a dwell of 1200 ms, counted, never an FSRS write,
  used only to rank which fresh word is introduced next. `store-exposure.test.ts`
  asserts the separation.
- **Jetzt** tells the time as a German says it, once per part of the day, and names the
  day (Easter is computed). For a learner who picks a region in Settings, it says the
  region's German *beside* the standard, never instead of it.
- **Wortbau** joins two cards into a compound after the learner guesses. Its rows are
  hand-picked and `wortbau.test.ts` holds each to the cards. Never feed it the compound
  splitter's output: about one in six of its splits was wrong (LESSONS, *A generator is
  sampled before it is shown*).
- Jetzt, Wortbau and the brief slot carry no `data-word`, so the dwell observer never
  records an exposure on them. Each writes only the bookmark.
- Read a slot's text with `textContent`, not `innerText`: `content-visibility: auto`
  hides it from `innerText`.

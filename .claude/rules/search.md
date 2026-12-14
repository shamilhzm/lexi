---
paths:
  - "src/lib/search.ts"
  - "src/components/SearchSheet.tsx"
  - "src/views/TextGaps.tsx"
  - "src/lib/coverage.ts"
  - "src/components/WantedWords.tsx"
---

# Search, the dictionary layer and the text scanner

Lexi teaches cards and answers dictionary headwords. The two must never wear the same
chrome (`docs/DICTIONARY.md`).

- Search is global: the magnifier in `TopBar` opens `components/SearchSheet.tsx` on every
  surface. `lib/search.ts` is the one ranking, shared with Themen.
- A miss offers *note this word* → `store.noteWanted` → listed in Profile
  (`WantedWords.tsx`) and exportable for `authoring:new`. Never promise that a noted word
  will be added: the authoring gate decides.
- The text scanner (`views/TextGaps.tsx`) saves every card in a pasted text for Üben and
  notes the rest. `lib/coverage.ts` reads words typed without umlauts (`respell`) and
  *offers* a one-slip typo (`nearHeadword`). It never assumes one.

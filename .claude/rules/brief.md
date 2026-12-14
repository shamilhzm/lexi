---
paths:
  - "src/lib/brief/**"
  - "src/components/brief/**"
---

# Die Welt heute, the daily world brief

Once a day the feed can carry German Wikipedia's *In den Nachrichten* (CC BY-SA). The
learner's browser fetches it from the Wikimedia REST feed the first time they open it.
It is written in German by Wikipedia's editors, so nothing is translated. Learners turn
it off in Settings, and it has a door in Themen.

- The lead story is *das Thema des Tages*, with each linked article's opening as
  background, Wikidata's English names (CC0) and, on request, English Wikipedia's own
  opening, labelled as not a translation.
- *Die Wörter von heute* pre-teach up to six cards ranked by keyness (`lib/brief/words.ts`).
- Tapping a word opens a **card** (save with provenance, practise, entry) or an
  **entry** (*note this word*).
- It never grades and carries no `data-word`.
- It replaced the news stories and the tutor. Never machine-translate the German, and
  never add a source that is not openly licensed.

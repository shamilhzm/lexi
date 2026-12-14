---
paths:
  - "src/data/course.ts"
  - "src/data/course-index.ts"
  - "src/data/stories/**"
  - "src/films/**"
  - "src/views/Kurs.tsx"
  - "src/views/kurs/**"
  - "src/components/film/**"
---

# The course

Units run A1 → C2, and every card is homed in exactly one unit at its own level. Each
unit has five parts: a film, a chapter of one serial (Maya Collins in Leipzig,
`src/data/stories/`), lessons, a writing task and a test. `docs/COURSE.md` is the plan.

- **Only the lessons write FSRS.** The film, the chapter, the writing task and the test
  never do.
- **A film explains and never grades.** It is learner-paced, and every fact in it is a
  card or a corpus count. Use the `lexi-film-authoring` skill for any film or unit change.
- `stories.test.ts` holds every chapter to its level.
- The course reads each film's title, length and cards from the generated
  `data/course-index.ts`. After changing a chapter or a film, run
  `node scripts/course-index.ts --write`, or `films.test.ts` fails on the stale index.
- **C1 is one line through three routes** (Kern, Beruf, Hochschule), six units each and
  always in turn. The owner ruled out a track switch; don't add one.
- The course lives in Üben at `#/kurs/<level>` and `#/kurs/<level>/<unit>`;
  `#/words/kurs` still redirects there.

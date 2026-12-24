---
paths:
  - "src/views/Exam.tsx"
  - "src/views/exam/**"
  - "src/lib/exam.ts"
  - "src/lib/quiz.ts"
  - "src/data/exams/**"
---

# Prüfung, the exam room

Each level has four short tests generated from the cards, and two practice papers in the
telc/Goethe format. The second paper is new in everything that is sat; its Hören is the
first paper's, because no model speaks in Lexi and a listening part is more than a word.

- **It never writes FSRS**, never ranks work by an exam date, and never answers *am I
  ready*. A result is points on a paper written for Lexi.
- Papers are sat without Hören and scored on what was sat (`SILENT` and `sittable` in
  `lib/exam.ts`).
- Lexi is not affiliated with telc or the Goethe-Institut. Never copy Modellsatz text.

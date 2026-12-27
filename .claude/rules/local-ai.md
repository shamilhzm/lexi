---
paths:
  - "src/lib/engines/**"
  - "src/lib/sound.ts"
  - "src/lib/voice.ts"
  - "src/components/Hear.tsx"
  - "scripts/corpus/voice/**"
---

# Engines, sound and recordings

`src/lib/engines/` is the seam for a local voice and local speech recognition.
`docs/LOCAL-AI.md` is its policy: open weights, a permissive runtime, no GPL in the
bundle, nothing in the cloud. Nothing is installed.

- Switching an engine on is a reserved matter. Its download host goes into the CSP and
  onto the legal page first.
- No model speaks until an open-source German voice exists. Never add audio through a
  closed model, the device's speech synthesis included.
- `lib/voice.ts` plays a person's recording of one word, on a press and never otherwise.
  It imports no store: a play is not evidence. The button stands in the feed, the entry and
  on a card's back, never where the learner is being asked (`voice-clips.test.ts`). The one exception is the ear
  trainer, *Genau hinhören* (`views/Hinhoeren.tsx`, `data/lautpaare.ts`): it asks which of two
  words was said, and writes nothing. Run `npm run corpus:voice:pairs` after changing a pair.
- The clips in `public/data/voice/` come from `scripts/corpus/voice/` (its README section
  has the order) and are never edited by hand. A clip needs a speaker, a licence on the
  allow-list and a match with the card's own IPA. A wrong pairing is corrected in
  `rulings.tsv` with its reason.
- `lib/sound.ts` synthesizes two tones from oscillators (right, wrong) when an answer is
  checked: in drills, quizzes, a unit's test, a film's guess and, since 2026-12-27, a
  flashcard (*Knew it* rings, a first *Got it* only ticks, a miss is silent). Never a sample, never
  where nothing was answered, and off with one switch (`lexi.chime.v1`).

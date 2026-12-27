# Lexi

**Scroll German. Save a word. Lexi makes it stick.**

A free, open-source German vocabulary app for English speakers: **14,000+ words** from
A1 to C2 to learn, and a dictionary of **93,000+** headwords to look things up in. No account,
no ads, nothing to cancel, and your progress stays on your device.

**[Open Lexi →](https://lexi-eosin.vercel.app)** It runs in the browser. Add it to your
home screen and it works offline.

Why English and German are one conversation, and who the goose is: **[About Lexi · meet
Gans](https://lexi-eosin.vercel.app/about)**.

[![Every word Lexi teaches as a night sky, the commonest at the centre, beside the line: Scroll German. Save a word. Lexi makes it stick.](public/og.jpg)](https://lexi-eosin.vercel.app)

## Contents

- [Who it is for](#who-it-is-for)
- [What makes it different](#what-makes-it-different)
- [How it compares](#how-it-compares)
- [Docs](#docs)
- [What's inside](#whats-inside)
- [Surfaces](#surfaces)
- [Stack](#stack)
- [Run](#run)
- [Repository layout](#repository-layout)
- [Data](#data)
- [Install as an app (PWA)](#install-as-an-app-pwa)
- [Lexi for Mac](#lexi-for-mac)
- [Licence](#licence)
- [Contributing](#contributing)
- [Notes](#notes)

## Who it is for

English speakers **living with German**: past the course, somewhere between A2 and B2,
who want to read the news and the letter from the *Ausländerbehörde* without a
dictionary open. It works from A1, but Lexi teaches **words, not grammar**: if you are
starting from zero, use it beside a course, not instead of one.

## What makes it different

- **Nothing to pass.** Lexi opens on a German word, not a quiz: one word per screen,
  with its article highlighted, its meaning and an example, and nothing is graded until
  you ask.
  Once a day there is **Die Welt heute**: the day's news as German Wikipedia's editors
  write it, the background to its main topic, and the words it turns on. It is written
  in German, so nothing is translated, and your own browser fetches it. Tap any word in
  it to save it.
- **You choose what you learn.** Save a word and **Üben** (practice) brings it back
  just before you would forget it, using FSRS spaced repetition. Cards say *why* they are in
  front of you, and recognising a word and producing it (typed, article included) are
  scheduled separately, because recognising is only half of knowing.
- **Facts looked up, never generated.** Gender, plural, part of speech and pronunciation
  come from Wiktionary, and a new card is refused outright if any of them disagrees with
  de.wiktionary or its example sentence does not contain the word. Many of the English
  meanings and example sentences were written with an AI model, then checked by machine
  ([how](ATTRIBUTIONS.md#written-with-ai-added-2026-09-25)).
- **A testing room, A1 to C2.** **Prüfung** has short tests generated from the cards
  (meaning both ways, der/die/das, a word in its own sentence) and two full practice papers
  at every level in the telc and Goethe formats — timed or not, the letter and the oral
  self-assessed on the examiners' grids. Nothing there touches your schedule. Lexi is
  not affiliated with either board, and every text is written for Lexi.
- **A person's voice, or none.** Press a word and hear somebody say it: volunteers'
  recordings from Wikimedia Commons, each credited, for A1 and A2 so far. No model speaks here
  until an open-source German voice exists, and Lexi never opens the microphone. So the
  practice papers are sat without Hören, and the result says so.
- **Your German, as a sky.** Every word Lexi teaches is a star, the commonest at the
  centre, and the ones you know are lit as brightly as you would recall them today.
  Share it, and the picture carries the link.
- **Yours.** No account, no tracking, no ads. Progress lives in your browser's storage
  (back it up from Settings). Lexi runs no AI model and has no server of its own. The code is MIT; the corpus is CC BY-SA, every source
  recorded in [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md).

## How it compares

Lexi is small on purpose. What the others do better is real, and worth saying:

| If you use… | it is better at… | Lexi is different because… |
|---|---|---|
| **Duolingo** | a whole course (grammar, listening, speaking) as a daily game | it is only vocabulary, for adults, with no game to win or lose, and it goes deep at B1–C1 |
| **Anki** with a shared deck | anything, in any language, exactly your way | there is no deck to build or debug, and every gender and plural is checked |
| **LingQ, Readlang** | reading any text you bring | a word counts as known when the scheduler's evidence says you would recall it, not when you mark it, and it is free |

> **What Lexi deliberately does not do:** schedule grammar as drills (each course unit has
> one short practice sheet on its idea, and nothing repeats it), mark your speech, run leagues,
> or say "you can now…" from a word count. *Ruled 2026-09-05:* a drill earns its place
> if it tests a property of the **word** (gender, plural, spelling, the German you have
> to produce) and goes if it tests a **rule of the language**. Every gloss is in
> English; other language pairs are an architectural goal, not a shipped feature.
> [`docs/VISION.md`](docs/VISION.md) carries the whole argument, including what it would
> take to reverse each refusal.

## Docs

[`docs/VISION.md`](docs/VISION.md) is the anchor — what this is, what it refuses, and
what is still undecided. [`docs/BACKLOG.md`](docs/BACKLOG.md) is what's next;
[`docs/CHANGELOG.md`](docs/CHANGELOG.md) is what shipped and why. Full index at
[`docs/README.md`](docs/README.md).

## What's inside

Measured against the shipped corpus on 2026-09-26. The two headline counts are
guarded by `src/lib/publicCopy.test.ts`, which fails when the corpus outgrows them.

- **14,000+ word cards** across all six CEFR levels, every one with **at least two
  usage examples**, German and English, and all but a handful with IPA.
- Cards carry a gloss, gender and plural, synonyms and antonyms, word family and — from
  B2 — a German-language definition.
- **93,000+ dictionary headwords** answer what the cards do not, kept visibly apart:
  an entry is an unverified Wiktionary gloss you can look up and note, never study.
- **274 topic sectors**, rolled up into broad theme groups for browsing and the heatmap.
- **FSRS** scheduling via `ts-fsrs`. Every drill mode is its own track, so *recognising*
  a word and *producing* it are scheduled separately — that split is what makes the
  recall drill honest.
- **Local-first**: progress lives in IndexedDB with export/import for backup and moving
  between machines.

## Surfaces

Five doors, and the first one is where the app opens. The look is **das Heft** — the
German school exercise book: paper, Königsblau ink, a yellow highlighter, the three
article highlighters, red pen and a stamp.

- **Wörter** — *the feed.* One German word per screen, scrolled: the headword with its
  article drawn in its gender's highlighter, the IPA, the meaning, and one example
  sentence. Three actions — ⓘ opens everything the corpus knows, **🔖 saves the
  word to your next session**, and 🎓 practises it now. The feed does not grade you:
  scrolling is not evidence, so nothing here touches your schedule. The order is the scheduler's,
  though — what's due, then unseen words from your thinnest topics, then the rest by
  frequency.
- **Themen** — *what words are there?* A search over every card (German or English,
  umlauts optional), the theme groups with your coverage on each, **Decks**, the
  **Wortkarte** (a semantic map of a sector, with synonym links and node colour by
  learning status), and **Wörter aus einem Text** — paste any German you want to read
  and it says how much of it you can read, which words are in the way, and builds a
  session out of them.
- **Üben** — *test me.* Flip cards interleaved with the three word-fact drills, on one
  FSRS queue that opens with the words you bookmarked. Interval previews on the grade
  buttons, a hint ladder and near-miss tolerance
  on typed answers, and a line under each item saying *why it is here* ("you flipped
  *anbieten* a few cards ago — now produce it"). Silence when there is nothing
  non-obvious to say. Beside the day's session:
  - **Kurs** — 66 units from A1 to C2, each with a two-minute film, a practice sheet, a
    chapter of one story, lessons, a writing task and a test.
  - **Plan** — name a level and a date, and see what each day has to hold, in words and in
    minutes, before you agree to it.
  - **Bibliothek** — 18 public-domain German books, from Grimm to Kafka, a page at a time,
    every word one tap from its meaning.
- **Prüfung** — *what does my level look like on paper?* Four short tests a level,
  generated from the cards, and two full practice papers a level (Goethe A1, A2, B2, C1,
  C2; telc B1) in *Übungsmodus* or *Prüfungsmodus*, on squared paper, the letter on
  ruled paper, the result stamped. Hören is not set until an open voice can read it, and every
  maximum and pass line is scaled to what was sat.
- **Fortschritt** — *how is it going?* **Dein Deutsch**, the sky of every word Lexi
  teaches with the ones you know lit, a replay of how it filled, and each word's own
  memory curve; words you know, the two-minute placement test, the
  A1→C2 level path (which is also the control that decides what you are shown), your
  goal, the knowledge heatmap, review and recall history, the 7-day due forecast,
  finished sectors, and **blind spots** — what you keep getting wrong, ranked by rate,
  each row a tap into a run of that drill.
- **Profile**, off the avatar — name, level, streak, goal, topics, flagged cards, and
  **Settings**: theme, text size, review intensity (FSRS desired retention), daily pace,
  which drills are in a session, and backup / restore.

### The loop

> **browse freely → save what catches you → Üben teaches you what you chose.**

Bookmarking is the one thing a feed can honestly record, and it is an instruction to the
scheduler rather than a wishlist: `buildBriefing` serves saved words ahead of the ones it
would have picked itself.

### The three drills

Each is generated from the lexicon and scheduled on its own FSRS track under
`gym:<mode>:<wordId>`.

| | Asks | Why it is vocabulary and not grammar |
|---|---|---|
| **der / die / das** | the article of a noun | a German noun without its gender is a half-learned word |
| **Plurals** | `die Tische`, not `die Tischen` | same |
| **Recall** | English in, German out — typed, with the article | the productive half of knowing a word, which recognition never proves |

Recall is gated: a word becomes eligible only once its flip card has reached FSRS
`Review`, because asking someone to produce a word they have only just met is a
retrieval attempt on something not yet encoded.

## Stack

Vite 6 · React 19 · TypeScript · Tailwind CSS v4 · `motion` · `lucide-react` · `ts-fsrs`.

## Run

You need Node 22.18 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open `http://localhost:5173/lexi/` — the base path is `/lexi/` locally and `/` on
Vercel.

```bash
npm run build      # production bundle to dist/
npm run typecheck  # tsc --noEmit
npm test           # vitest — the pure logic, the shipped corpus, and the public copy
npm run lint       # eslint, including jsx-a11y
```

Before pushing anything that touches the corpus:

```bash
npm run corpus:validate -- --strict
```

Lexi is a folder of static files, so you can host your own copy:
[`docs/SELF-HOSTING.md`](docs/SELF-HOSTING.md).

## Repository layout

```
src/            the app — views/, components/ (+ ui/ primitives), lib/, data/
public/data/    the shipped corpus: cards.json, detail.json, sectors.json, freq.json,
                provenance.json (vocab.json is canonical, not deployed)
scripts/corpus/     build-time ingestion, audits and one-shot corpus fixes (npm run corpus:*)
scripts/authoring/  the verified card-authoring loop: batch in, machine-gated, audit trail
mac/            Lexi for Mac: the Swift shell around the web build, and its widgets
scripts/mac/    builds, signs and installs it (npm run mac)
docs/           VISION (the anchor) · BACKLOG (open) · CHANGELOG (shipped, with reasoning)
design/         logo sources · mascot/ (Gans, the goose, and her rules)
```

Nothing under `scripts/` ships to the browser: it runs on a maintainer's machine and
writes `public/data/*.json`, which the app fetches at runtime. **Corpus JSON is never
hand-edited** — every change goes through a script so it is reviewable and repeatable.

## Data

`public/data/` is served as static files and fetched at runtime (see
`src/data/index.ts → initData`) so the corpus isn't parsed inside the JS bundle — the
app shell paints immediately and the service worker caches the data for offline reloads.
To extend coverage, use the reproducible pipeline in
[`scripts/corpus/`](scripts/corpus/README.md): `npm run corpus:coverage` to see the gap,
`corpus:build` to grow it from open sources.

`vocab.json` still carries 110 `kind: 'grammar'` cards. They are filtered out at load in
`src/data/index.ts` rather than cut from the corpus, because the corpus is canonical and
reversing the decision should be one line.

## Install as an app (PWA)

Lexi ships a web app manifest and a service worker, so it installs on phone and desktop,
runs full-screen and works offline after the first load. `navigator.storage.persist()`
runs at boot — without it Safari evicts IndexedDB after about a week of not opening the
app, which for a local-first tool is total data loss.

## Lexi for Mac

`npm run mac` builds the web for the app, wraps it in a native window, installs it in
`/Applications` and opens it. Same page, same store; what the Mac adds is what a browser
cannot: backups on disk, *Look Up in Lexi* in every app's Services menu, ⌃⌥L from
anywhere, every card in Spotlight, two desktop widgets and your reminder with Lexi closed.
It is signed for this Mac only until it is notarised. See [STORES.md](docs/STORES.md),
*macOS*.

## Licence

**The code is MIT** — see [`LICENSE`](LICENSE).

**The corpus** (`public/data/*.json`) is built from Wiktionary/Wiktextract, Tatoeba and
the Leipzig Corpora Collection, and carries **CC BY-SA 4.0** with attribution — see
[`LICENSE-DATA.md`](LICENSE-DATA.md). Every source, its licence, and exactly what is
redistributed is recorded in [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) — if you fork this,
that file travels with it. What the app sends where, the credits and the legal notice
are on one page: [`public/legal.html`](public/legal.html).

## Contributing

You can help without writing code: [report a card that looks
wrong](https://github.com/shamilhzm/lexi/issues/new/choose), or, if your German is fluent,
read a chapter of the course's story. If you write code, start with a [good first
issue](https://github.com/shamilhzm/lexi/labels/good%20first%20issue).

[`CONTRIBUTING.md`](CONTRIBUTING.md) has the setup and the rules. The short version: the corpus is never
hand-edited, tests and `corpus:validate` gate every merge, and
[`docs/VISION.md`](docs/VISION.md) lists what the project deliberately refuses to build.

## Notes

Coverage colour uses FSRS state: a card counts as *learned* once it leaves `New` and
*consolidated* once it reaches `Review`. New-card introductions are capped per day, at a
pace you can change. Respects `prefers-reduced-motion`, honours iOS Dynamic Type, and
pairs every colour signal with a shape or a label so nothing rides on hue alone.

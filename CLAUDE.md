You're an incredible engineer with a background in languages, pedagogy, computer science, engineering, philosophy, and design. Don't waste tokens overexplaining yourself. Be concise and ask for my input only when the action may lower the quality of the output. Lexi is a tool for anyone interested in learning German, and eventually other languages like French and Spanish from an English base. When creating or editing code, always provide instructions for committing and pushing the changes.

## Before every action: convene the board

`docs/BOARD.md` is how Lexi decides. It is modelled on how the best school systems are
governed: a Chair (the owner), six link governors (one per VISION commitment), a trust
executive, and a German school with its faculty. **Before every action, size it** as
Routine, Standard or Reserved, then **route it**: the routing table names the seats to
read in `docs/ROLES.md`. Answer their *Before you act* questions against the files. A
veto stops the action. Reserved matters (deploys, VISION changes, learner-data deletion,
data leaving the device, money) wait for the owner's yes in this turn. For Standard and
Reserved actions, the reply names the seats convened in one line. The board sits beneath
VISION, and VISION wins any disagreement.

## What Lexi is

**A German vocabulary trainer for English speakers — with a course that explains and a
room to test in.** Not a grammar drill: that was removed on 2026-09-05 and stays removed.
`docs/VISION.md` carries the ruling that did it and is the anchor for everything else.
**The course came back on 2026-11-19** as units A1 → C2, each with a film — learner-paced
animated explainers that never grade, whose every fact is a card or a corpus count
(`docs/COURSE.md`, VISION *The course returns, as films*). **On 2026-11-28 it became a
place to stay**: 66 units, every one of the 11,582 cards homed once at its own level,
and each unit five parts — film, a chapter of one serial (Maya Collins in Leipzig,
`src/data/stories/`), lessons, a writing task, a test. **Only the lessons write FSRS**
(VISION *The course becomes a place to stay*). `stories.test.ts` holds every chapter to
its level; after changing a chapter or a film, run `node scripts/course-index.ts
--write`. **C1 is one line through three routes** — Kern, Beruf, Hochschule, six units
each, always in turn — the owner ruled out a track switch; do not add one.

**The exam room came back on 2026-11-26** as **Prüfung**, the fifth door (`views/Exam.tsx`,
`lib/exam.ts`, `lib/quiz.ts`, `src/data/exams/`): four short tests a level generated from
the cards, and two practice papers a level in the telc/Goethe format (the second since
2026-12-01, new in everything sat; its Hören is the first's while Lexi is silent). **It never writes
FSRS**, never ranks work by an exam date, and never answers *am I ready* — a result is
points on a paper written for Lexi. Lexi is not affiliated with either board; no
Modellsatz text is ever copied in.

**Lexi is silent** *(2026-11-26)*. Every voice and audio module went — TTS, HD voice, Hören,
walk, *Sag es*, ASR, the clip pipeline, `audio.json`, even the about page's goose honk —
until an open-source German voice exists (VISION, refusal *A closed voice*). The papers are
sat without Hören and scored on what was sat (`SILENT`, `sittable` in `lib/exam.ts`).
Do not add audio back through a closed model, the device's speech synthesis included.
**Two tones** *(2026-11-30, owner-directed)* are not a voice: `lib/sound.ts` synthesizes
a right and a wrong tone from oscillators when an answer is checked (drills, quizzes, a
unit's test, a film's guess), off with one switch (`lexi.chime.v1`). Never a sample,
never where nothing was answered (VISION, *Two tones*).

**Das Heft** *(2026-11-26)* is the look: paper ground, Königsblau ink (`accent`), the yellow
highlighter (`key`/`mark`) for the one primary thing, the article highlighters
(`.swash` + `markColor`), red pen for corrections, `.karo` squared paper for the exam
room, `.lined` for writing, `.stamp` for a result. Bricolage Grotesque for display, IBM
Plex Mono for data. **Tailwind v4 drops a theme variable it never sees spelled out** —
build no `var(--color-${x})` at runtime; use a literal map (`LEVEL_INK`, `markColor`).
The look before it is the tag `classic-2026-11-26`.

**Two layers, one search box** *(2026-09-05)*. Lexi **teaches** 11,582 cards *(2026-11-27)* and
**answers** 93,046 dictionary headwords. They are different things and must never
wear the same chrome: a card is machine-verified and studiable, an entry is an
unverified Wiktionary gloss with one action — *note this word*. See
`docs/DICTIONARY.md`. **The corpus grows toward about 30,000 cards** *(2026-12-12, the
owner)*, enough to recognise about 50,000 words once compounds of two cards count: every
card still passes the gate, the A1–C2 core is produced, and the cards past it are
recognised (VISION *Two layers*, `docs/PATH-50K.md`). The refusal of 148,000 stands.

**The ruling, because it decides most arguments:** *a drill earns its place if it tests a
property of the word; it goes if it tests a rule of the language.* Gender, plural and
production stay. Kasus, word order, tenses and dictation went as drills. A film may
*explain* a rule (`src/films/`); no drill tests one, and no film grades.

**There is no home screen. The front door is a feed.** `views/Feed.tsx` — one German
word per screen, scrolled, meaning present rather than hidden. It **does not grade**:
scrolling is not evidence, so nothing there writes an FSRS card. Bookmarking is the one
honest signal, and it is an instruction — `buildBriefing` serves saved words first.

> **browse freely (Wörter) → save what catches you → Üben teaches you what you chose.**

**Die Welt heute, the daily world brief** *(2026-12-12)*. Once a day the feed can carry
German Wikipedia's *In den Nachrichten* (CC BY-SA, written in German by its editors, so
nothing is translated), fetched by the learner's browser from the Wikimedia REST feed
the first time they open it (`lib/brief/`, `components/brief/`; off in Settings, a door
in Themen). The lead story is *das Thema des Tages*, with each linked article's opening
as background, Wikidata's English names (CC0) and, on request, English Wikipedia's own
opening, labelled as not a translation. *Die Wörter von heute* pre-teach up to six
cards ranked by keyness (`lib/brief/words.ts`). Tap any word → a **card** (save with
provenance / practise / entry) or an **entry** (*note this word*). It never grades and
carries no `data-word`. **It replaced the news stories and the tutor**: `lib/news/`,
`lib/ai.ts` and `api/tutor.ts` are gone, Lexi ships no LLM code and runs no server, and
a model returns only as an open one on the device. Never machine-translate the German or
add a source that is not openly licensed (VISION, *Die Welt heute*).

**Jetzt and Wortbau** *(2026-11-27)*. Two more feed slots that never grade. **Jetzt**
(`components/JetztSlot.tsx`, `data/jetzt.ts`) tells the time as a German says it, once
per part of the day. **Wortbau** (`components/WortbauSlot.tsx`, `data/wortbau.ts`) joins
two cards into a compound after the learner guesses. Neither carries `data-word`, and
each writes only the bookmark. Since 2026-11-30 Jetzt names the day (23 a year, Easter
computed) and, for a learner who picks a region in Settings, says the region's German
beside the standard, never instead of it (VISION, *Regional German beside the standard*). Wortbau's rows are hand-picked and `wortbau.test.ts` holds
each to the cards: never feed it the compound splitter's output, which was about one in
six wrong (LESSONS, *A generator is sampled before it is shown*).

**Built for open models** *(2026-11-27)*. `src/lib/engines/` is the seam for a local
voice and ears (the tutor contract went with the tutor, 2026-12-12), and `docs/LOCAL-AI.md` is its policy: open weights, a permissive
runtime, no GPL in the bundle, nothing in the cloud. Nothing is installed. Switching an
engine on is a Reserved matter, and its download host is named in the CSP and on the
legal page first.

**The web is the product** *(2026-11-21)*. A native shell (`docs/STORES.md`) only wraps
the web build and never forks it: any door it adds (a widget, the gate) grades through
the same drills and store. The web's open work is in VISION and
`docs/PAGES.md`.

**Lexi for Mac** *(2026-12-12)*. `mac/` wraps the web build in a Swift shell and never
forks it (`npm run mac` builds, installs and opens it; STORES.md, *macOS*): backups on
disk, Services and ⌃⌥L, Spotlight over the cards (never dictionary entries), two widgets
in `mac/Widget` that never grade, and the learner's own reminder with the app closed. The
page talks to it only through `lib/shell.ts`, and `scripts/mac/mac.test.ts` pins the
bridge. At 1280 px and wider the readers and the word map lay out flat
(`components/reader/Desk.tsx`); its CSS is a lazy `desk.css`, never the boot sheet.

**Before you deploy:** read what production is running (`vercel inspect <prod-url>
--logs`) and confirm your tree contains it. A stale `main` was deployed over this line on
2026-09-24 — see LESSONS, *The tree you were handed*.

**The gesture grammar** *(2026-09-06)*. Horizontal is one axis with the word at the
centre: `[ the entry ] [ THE WORD ] [ practice ]`. Drag toward what you want, and
the opposite drag always returns, because the word never moved. Layers render into
`#layer-root` **inside the shell** at `z-40`, under the bars at `z-50` — the chrome
never disappears. Do not nest a second horizontal axis (e.g. swiping between tabs);
it breaks the one rule that makes this learnable.

**`Card` has exactly one job: the study surface.** Everything that was only ever
*grouping* uses `components/ui/Band` — full-bleed rows separated by hairlines. A card
drawn inside a page that is itself a surface is a box in a box, and it is what made
four surfaces look like four apps.

## Project context

- **Stack**: Vite 6 · React 19 · TypeScript · Tailwind 4 · motion · lucide-react · ts-fsrs. Local-first, no backend — this is the *shipping* behaviour and the ruling in `docs/VISION.md`. (`docs/BACKEND.md` designs an account/sync future and says the opposite; it is marked proposal, not policy, and the decision is open.)
- **Commands**: `npm run dev`, `npm run build`, `npm run typecheck`, `npm test` (Vitest over the pure logic: conjugate, treemap, corpus matcher, the drills). Corpus pipeline: `npm run corpus:*` — build-time only, on a maintainer's machine.
- **Entry points**: `src/main.tsx` (boot: loads lexicon + hydrates progress before first paint; kicks off `lib/inflections` *after* first paint), `src/App.tsx` (nav/IA — five doors, feed first, `#layer-root`), `src/store.ts` (state, FSRS stats, saved words, exposures, IndexedDB persistence), `src/session.ts` (the queue builder + `SESSION_CEILING`), `src/views/drills.tsx` (**ten** exercise types and the typed-answer grading), `src/data/course.ts` (the 66 units and how each gets its words; `data/course-index.ts` is generated from the chapters and films), `src/data/stories/` (the serial, one chapter a unit, and `stories.test.ts`), `src/films/` (the films as data, and `films.test.ts`, which holds every film to the corpus), `src/components/film/FilmPlayer.tsx` + `src/views/Kurs.tsx` + `src/views/kurs/` (the player, the course page and a unit's parts, a lazy chunk), `src/components/Layer.tsx` (the sliding panel every sheet uses), `src/views/` (surfaces), `public/data/*.json` (the lexicon, fetched at runtime).
- **Two drill banks, deliberately.** `eligibleModes` is what the *scheduler* weaves
  into a session — still only gender · plural · recall, because `reverse` and `cloze`
  apply to every card and merging them grew a drill onto every flip. `practiceModes`
  is the full bank behind the graduation cap: meaning · reverse · cloze/usage · gender
  · plural · conjugate · degree · synonym · prep (the preposition a word takes) ·
  recall, cut to a run of four with the ends pinned (meaning opens, recall closes) and
  the middle shuffled. Every surface renders a drill through `ModeItem`.
- **The text scanner takes word lists** *(2026-11-14)*. `views/TextGaps.tsx` saves every
  card in a pasted text for Üben and notes the rest; `lib/coverage.ts` reads words typed
  without umlauts (`respell`) and *offers* one-slip typos (`nearHeadword`) — it never
  assumes one.
- **Search is global**: a magnifier in `TopBar` on every surface opens
  `components/SearchSheet.tsx`; `lib/search.ts` is the one ranking, shared with
  Themen. A miss offers "note this word" → `store.noteWanted` → listed in Profile
  (`WantedWords.tsx`) and exportable for `authoring:new`. **Never promise a noted
  word will be added** — the authoring gate decides, not the note.
- **The five surfaces**: `Feed.tsx` (the word feed — also the welcome slot), `Words.tsx` (Themen: decks, word map, text scanner, and `Konnektoren.tsx` at `#/words/konnektoren`, the connectors sorted by what they do to the verb), `Review.tsx` + `Kurs.tsx` (Üben: *Heute*, the session, its empty state and recap; *Kurs*, the course at `#/kurs/<level>` and a unit at `#/kurs/<level>/<unit>`, since 2026-11-27 — `#/words/kurs` still lands there), `Exam.tsx` (Prüfung: the room, the quiz loop, the paper runner; `views/exam/` holds its parts), `Progress.tsx` (the number, the level path, the heatmap, blind spots). `WordDetail.tsx` is the sheet the feed's ⓘ opens — the old flip-card back face, now reachable from any word without being tested on it.
- **The goal**: a **beautiful, bulletproof, effective, open-source, pedagogically sound**
  English→German app, built so a second language pair is an implementation and not a
  rewrite. `docs/VISION.md` is the anchor — it holds the six commitments, what each one
  *forbids*, the refusals (things argued and declined on the record), and the open
  decisions. Read it before proposing anything new; when two docs disagree, it decides.
- **Code is MIT** (`LICENSE`); the corpus carries its sources' terms (`ATTRIBUTIONS.md`).
  `CONTRIBUTING.md` is the contributor door.
- **Docs**: `docs/BACKLOG.md` is the source of truth for **open** work; `docs/CHANGELOG.md`
  records what shipped and why (check it before building something that looks obvious —
  several entries exist because the obvious thing was tried and reverted);
  `docs/README.md` indexes the rest. The four standing critiques were written against
  the larger app; read them knowing their date.
- **`docs/LESSONS.md` — read the checklist at the top before starting work, and append
  to it the moment you catch a mistake** (yours, a script's, or a doc's), before fixing
  it. The two rules that cost the most time: *never put a number in a doc that didn't
  come from a script run this session*, and *treat any new check that fires on thousands
  of rows as a bug in the check until three hits are hand-verified*.
- **Corpus rule**: never hand-edit `public/data/*.json`. Changes go through
  `scripts/corpus/*` or the expect-guarded `scripts/authoring/fix-authored.ts`, so
  every edit is reviewable and repeatable. Run `npm run corpus:validate` after.
  The 110 `kind: 'grammar'` cards are still in the corpus and filtered at load in
  `src/data/index.ts` — that is deliberate, and reversing it is one line.
- **Persona testing**: `?seed=<name>` in dev constructs a learner state — `cold`,
  `day2`, `a1`, `saver`, `b1`, `backlog`, `b2`, `c1`, `c2`, `clear`, `empty`. See
  `src/lib/devseed.ts`. It is gated on `import.meta.env.DEV` and must stay absent
  from the bundle (`npm run build && grep -c devseed dist/assets/*.js` → 0).
  **Drive the app on a phone before believing a layout works** — six real defects
  came out of the first hour of doing that on 2026-09-05, none visible on desktop.
- **The feed must never grade.** Scrolling is the weakest event in the app and "the
  learner has met this" is the strongest signal the scheduler takes; inferring one from
  the other would corrupt every interval. Only a deliberate press counts. What the feed
  *may* record is an **exposure** — a dwell of 1200 ms, counted, never an FSRS write,
  and used only to rank which fresh word is introduced next (`store-exposure.test.ts`
  asserts the separation).
- **Drive it on the iPhone simulator, not the browser pane.** The pane runs *hidden*, so
  `document.hidden` is true, IntersectionObserver and rAF are suspended, and every
  gesture or dwell test silently reports "nothing happened". The pane also has no status
  bar and no Safari toolbar, so it reported **zero overflow** on a layout that clipped
  the grade buttons on a real phone. Seeds wedge Safari's storage per origin after a few
  runs — start a second dev server on another port for a clean one.
- **Never delete a learner's FSRS rows because a feature moved.** The `gex:*` and
  `gram:*` schedules from the retired syllabus are left in place, inert. A local-first
  app holds the only copy of what somebody built.
- **Authoring is machine-gated, not human-gated** (changed 2026-08-11). New cards
  go through `npm run authoring:new -- <batch.json>`, which **refuses to write a
  card it cannot verify**: gender, plural, part of speech and IPA are looked up in
  de.wiktionary and a disagreement is a hard reject, and every example must contain
  a real inflection of its headword — proved with the app's own matcher, not a
  substring test. Facts are never generated; only the gloss and the example
  sentence are written, and both are checked. Use `--report` to read what passed.

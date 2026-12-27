# Lexi

Lexi is an English→German vocabulary trainer: a local-first web app with a feed to
browse, a course that explains, and an exam room to test in. It is built so that a second
language pair (French, Spanish) is an implementation, not a rewrite. Code is MIT; the
corpus carries its sources' terms (`ATTRIBUTIONS.md`).

`docs/VISION.md` is the anchor: the six commitments, what each forbids, the refusals and
the open decisions. Read it before proposing anything new. When two docs disagree, VISION
decides.

## Working with the owner

- Work as an engineer who also knows languages, pedagogy, philosophy and design.
- Be concise. Don't explain what the diff already shows.
- Ask for input only when acting without it could lower the quality of the result, or
  when the action is a reserved matter.
- After any change to code or docs, end with the commands to commit and push, each in
  its own `bash` block. Run them only with the owner's yes in this turn: pushing `main`
  deploys production.

## Before every action: convene the board

`docs/BOARD.md` is how Lexi decides, because no session remembers the one before.

1. **Size it.** Routine: inside one seat's files, and nothing a learner sees or keeps
   changes. Standard: anything a learner sees or keeps, any corpus or data change, any
   new file, dependency or surface. Reserved: the list below.
2. **Route it.** BOARD's routing table names the seats. Read only their sections of
   `docs/ROLES.md`, and answer their *Before you act* questions against the files, not
   from memory.
3. **A veto stops the action.** Concerns are weighed by BOARD's tie-break.
4. **Report it.** For Standard and Reserved actions, name the seats convened in one line
   of the reply.

Reserved matters wait for the owner's yes in this turn, and a yes does not carry over:
amending VISION or reopening a refusal; pushing to `main` or deploying; deleting or
rewriting a learner's stored data; any new flow of data off the device; money; a new
licence obligation; posting anything in the owner's name.

## Commands

```bash
npm run dev          # http://localhost:5173/lexi/
npm run typecheck
npm run lint
npm test             # Vitest over the pure logic
npm run build
```

CI runs, in this order: `npm run typecheck && npm run lint -- --quiet && npm test && npm
run build && node scripts/budget.ts && npm run e2e && npm run corpus:validate -- --strict`.
`npm run e2e` drives the main journeys over `dist/` in Chromium (`npx playwright install
chromium` once). Run a chain like this without
piping a step through `grep` or `tail`: the pipe's exit code hides the step's.

Lexi is TypeScript throughout, by measurement: read `docs/LANGUAGE.md` before proposing Rust,
C++ or a rewrite.

After changing a story chapter or a film: `node scripts/course-index.ts --write`.
Lexi for Mac: `npm run mac` builds, installs and opens it.

## Rules that decide most arguments

Each has a VISION section behind it. Reversing one is a reserved matter.

- **A drill tests a property of the word, never a rule of the language.** Gender, plural,
  production and the preposition a word takes stay. Kasus, word order, tenses and
  dictation went as drills and stay gone. A film may *explain* a rule, and a unit's practice
  sheet tries it out once (VISION, *Practice sheets*); neither grades a card.
- **Only a deliberate answer writes FSRS.** "The learner has met this" is the strongest
  signal the scheduler takes, and inferring it from scrolling or watching would corrupt
  every interval. The feed, films, practice sheets, story chapters, the writing task, a
  unit's test, the library, the plan, Prüfung, Jetzt, Wortbau and *Die Welt heute* never
  write FSRS. In the course, only the
  lessons do.
- **Exams guide the progression and are never the goal.** Never rank work by an exam
  date, and never answer *am I ready*. The plan's date is the learner's own and sets only
  how many new words a day brings.
- **A card and a dictionary entry never share chrome.** A card is machine-verified and
  studiable. An entry is an unverified Wiktionary gloss with one action, *note this
  word*. Never promise that a noted word will be added: the authoring gate decides
  (`docs/DICTIONARY.md`).
- **A person may say a word; no model speaks** until an open-source German voice exists.
  `lib/voice.ts` plays a volunteer's openly licensed recording of a single word, only on a
  press, and writes nothing. Never on a card's front, in a drill or in a test, except the ear
  trainer (`views/Hinhoeren.tsx`), whose question is the sound. Add no audio
  through a closed model, the device's speech synthesis included. The only other sound is
  `lib/sound.ts`: two synthesized tones when an answer is checked, never a sample, off with
  `lexi.chime.v1`.
- **Nothing runs off the device.** No server, no LLM code, no telemetry. A model returns
  only as an open one on the learner's machine (`src/lib/engines/`, `docs/LOCAL-AI.md`),
  and switching one on is a reserved matter. `docs/BACKEND.md` is a proposal, not policy.
- **Never machine-translate the German, and add only openly licensed sources.** A new
  source goes into `ATTRIBUTIONS.md` before its data ships.
- **A local-first app holds the only copy of a learner's work.** Never delete FSRS rows
  because a feature moved (the retired `gex:*` and `gram:*` schedules stay, inert). A
  renamed, merged or releveled card needs `ID_MAP` entries in `src/data/idmap.ts`.
- **There is no home screen.** The front door is the feed (`views/Feed.tsx`): one German
  word per screen, meaning shown. Bookmarking is its one signal, and `buildBriefing`
  serves saved words first.
- **One horizontal axis:** `[ the entry ] [ THE WORD ] [ practice ]`. The opposite drag
  always returns, because the word never moved. Never nest a second horizontal axis,
  such as swiping between tabs.
- **A native shell wraps the web build and never forks it.** Any door it adds grades
  through the same drills and store (`docs/STORES.md`).

## The corpus

- Never hand-edit `public/data/*.json`. Every change goes through `scripts/corpus/*` or
  `scripts/authoring/*` so that it is reviewable and repeatable. Use the
  `lexi-corpus-edit` skill.
- New cards are machine-gated: `npm run authoring:new` refuses a card it cannot verify
  against de.wiktionary. Facts are looked up, never generated; only the gloss and the
  example sentence are written, and the gate checks both.
- The corpus grows toward about 30,000 cards, enough to recognise about 50,000 words
  once compounds of two cards count (the owner's ruling, VISION *Two layers*,
  `docs/PATH-50K.md`). Every card still passes the gate; the A1–C2 core is produced and
  the cards past it are recognised. The refusal of 148,000 stands.
- The `kind: 'grammar'` cards are still in the corpus and filtered at load in
  `src/data/index.ts`. That is deliberate, and reversing it is one line.

## Seeing it as a learner

- Judge anything visual, gestural or timed on the iPhone Simulator, not the browser
  pane. The pane runs hidden, so IntersectionObserver and rAF are suspended and it has
  no Safari toolbar; it has reported "nothing happened" and "no overflow" on real
  defects. The `lexi-persona-drive` skill has the procedure.
- `?seed=<name>` builds a learner state in dev (`src/lib/devseed.ts`). It must stay out
  of the bundle: `scripts/budget.ts` fails the build if `devseed` reaches `dist/`.

## Code conventions that the code won't tell you

- In a regex over German, don't use `\b`: it treats *ä ö ü ß* as word boundaries. Anchor
  with `(?<!\p{L})` and the `u` flag.
- Before widening a shared predicate, grep its callers and check that they ask the same
  question (`eligibleModes` once served two callers that didn't).
- Area rules load from `.claude/rules/` when you open matching files: the feed, the
  course, the exam room, the brief, drills, search, learner data, the interface and the
  Mac shell.

## The docs

`docs/README.md` indexes them. There are four kinds (anchor, live state, systems,
standing critiques), and nothing is a fifth.

- `docs/BACKLOG.md` is the only list of open work.
- `docs/CHANGELOG.md` records what shipped and why. Check it before building something
  that looks obvious: several entries exist because the obvious thing was tried and
  reverted.
- `docs/LESSONS.md`: read its checklist before starting work. When you catch a mistake
  (yours, a script's or a doc's), add the entry before you fix it.
- Write no number into a doc unless a script produced it this session. Treat a new check
  that fires on thousands of rows as a bug in the check until three hits are verified by
  hand.
- The four standing critiques were written against a larger, earlier app. Read them
  knowing their date.

Before a deploy, use the `lexi-deploy` skill: it reads what production runs and confirms
the tree contains it. A stale `main` was once deployed over two weeks of newer work.

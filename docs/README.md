# Lexi docs

Planning, strategy and reference. Code and product truth live in `src/` and the root
[`README.md`](../README.md); this folder is the *why* and the *next*.

## Contents

- [Start here](#start-here)
- [The four kinds of document](#the-four-kinds-of-document)
  - [Anchor](#anchor)
  - [Live state](#live-state)
  - [Systems — how one part works, or is proposed to](#systems--how-one-part-works-or-is-proposed-to)
  - [Standing critiques — one lens each, written to be argued with](#standing-critiques--one-lens-each-written-to-be-argued-with)
- [Pipeline docs](#pipeline-docs)
- [What was deleted, and when](#what-was-deleted-and-when)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

## Start here

- **[VISION.md](VISION.md)** — **the anchor.** What we are building, the six
  commitments and what each one forbids, the refusals, the settled decisions, and the
  three things that are genuinely still open. When two docs disagree, this one decides.
- **[BOARD.md](BOARD.md)** — **read before every action.** How Lexi decides: the org
  chart, the convening (Routine / Standard / Reserved), the routing table that says which
  seats in [ROLES.md](ROLES.md) to read, vetoes, reserved matters and the tie-break.
- **[BACKLOG.md](BACKLOG.md)** — the single prioritised list of **open** work. If you
  want to know what to do next, it is here and nothing else is.
- **[DICTIONARY.md](DICTIONARY.md)** — the two-layer plan: why the taught corpus stops
  around 12,000 cards (about 30,000 since 2026-12-12: [PATH-50K.md](PATH-50K.md)) and a separate, lightly-gated lexicon answers ~93,000 headwords
  instead. Phases 0 and 2 shipped; phase 1 is the long one and is 180 cards in.
- **[CHANGELOG.md](CHANGELOG.md)** — what shipped and *why*. Check it before building
  something that sounds obvious: several entries exist because the obvious thing was
  tried and reverted.

## The four kinds of document

Nothing here is a fifth kind. A document that is none of these has finished its job and
should be deleted — git history is what history is for.

### Anchor

| Doc | What it is | Use it when |
|---|---|---|
| [VISION.md](VISION.md) | What Lexi is for, what it refuses, what is undecided. Changes rarely and deliberately. | Starting anything. Deciding whether a feature belongs at all. |

### Live state

| Doc | What it is | Use it when |
|---|---|---|
| [BACKLOG.md](BACKLOG.md) | Open work only, prioritised, with effort and acceptance criteria. | Picking up work. |
| [CHANGELOG.md](CHANGELOG.md) | Shipped work, newest first, with the reasoning kept. | Asking "why is it like this?" |
| [LESSONS.md](LESSONS.md) | **Append-only.** Mistakes caught and the rule each produced, grouped into recurring classes, with a pre-work checklist at the top. | **Before starting work** — and the moment you catch a mistake, before fixing it. |
| [AUDIT.md](AUDIT.md) | Coverage ledger for the full multi-session pass: which corpus checks have run, which surfaces have been walked by hand, what was withdrawn. Holds no findings of its own — those go to the three files above. Its surface walks predate the 2026-09-05 refocus and cover rooms that no longer exist. | Resuming the pass, or asking "has this already been looked at?" |

### Systems — how one part works, or is proposed to

| Doc | What it is | Use it when |
|---|---|---|
| [BOARD.md](BOARD.md) | How the project decides, modelled on how the best school systems are governed: the Chair, six link governors, the trust/school split (the language boundary), the seven-step convening, the routing table, decision rights, reserved matters, vetoes. Beneath VISION. | **Before every action.** |
| [ROLES.md](ROLES.md) | Every seat on the board: its real-world model, its duty, the files it owns, its veto, and the questions it asks before an action. | When BOARD's routing table names a seat. |
| [DESIGN.md](DESIGN.md) | The design system as it actually is: tokens, the elevation ramp, radius/hue/motion rules, the two-rooms principle, and the gotchas that cost time. Living — argue with it. | Touching anything visual. |
| [BACKEND.md](BACKEND.md) | **Proposal, not policy.** The accounts + sync design: what would sync, what deliberately would not, how two offline devices merge. No code written, and it contradicts the current shipping behaviour — see VISION § open decisions. | Before touching auth, sync or push. |
| [COSTS.md](COSTS.md) | What Lexi costs to run and who pays each part — measured by `scripts/costs.ts`, not estimated — plus what would change the bill, the grant window, and how to help. | Before adding a server, a download, or any way of taking money. |
| [LANGUAGE.md](LANGUAGE.md) | Why Lexi stays in TypeScript: whose code the time goes to, a search kernel timed in Rust, what was made faster instead, and what would change the answer. | Before proposing Rust, C++, WebAssembly or a rewrite. |
| [SELF-HOSTING.md](SELF-HOSTING.md) | How to build Lexi and serve your own copy: the two base paths, what a host must do, an nginx example, and what a copy has to keep. | Hosting a copy. Changing the base path, `vercel.json` or the legal page. |
| [../ATTRIBUTIONS.md](../ATTRIBUTIONS.md) | Every corpus source, its licence, what is redistributed and what is only cached. | Adding a data source. Forking. |
| [LEARNING-WEB.md](LEARNING-WEB.md) | **Research, not policy.** What WaniKani, Math Academy, Quantum Country, Execute Program, Khan Academy, Lichess, Monkeytype, Language Transfer and the explorables teach about structure, memory and being a public good. It also covers the transfer measurement (`npm run corpus:transfer`: 31.1% of A1 cards are recognisable to an English reader), the open data and platform features the web opens up, and nine proposals ranked with the ruling each needs. | Before proposing a new learning mechanic, a desktop layout, a new data source, or anything that uses the learner's English. |
| [PAGES.md](PAGES.md) | **Plan, nothing built.** A static, crawlable page per headword (11,153 for 11,220 cards), which the web-first ruling asks for. The URL scheme was decided by `npm run pages:measure`; the plan covers the three places it touches the app (the service worker, a rewrite, a word route) and why it waits for the domain. | Before adding public URLs, a sitemap, or anything a search engine should read. |
| [LOCAL-AI.md](LOCAL-AI.md) | **Seam built, nothing switched on** *(2026-11-27)*. Open models on the learner's machine: the engine contracts (voice and ears; the tutor's went on 2026-12-12), the licence policy as a tested function, what was looked at and why, and three decisions for the owner (clips from an open CC0 voice, on-device listening, a learner's own local tutor). | Before adding audio, speech recognition or any model, or touching `media-src`/`connect-src`. |
| [STORES.md](STORES.md) | **Plan, nothing submitted.** Lexi in the App Store and Google Play: web first, a Play TWA next, iOS (Capacitor, bundled) under stated conditions. What a store copy leaves out and why, the listing (`store/listing.json`, tested), the screenshot storyboard, privacy labels, and the owner's steps. | Before packaging, submitting, or changing the manifest or icons. |
| [PANEL-2026-09-25.md](PANEL-2026-09-25.md) | The ten-reviewer panel: what all ten agreed on, the six disagreements and how each was settled, one-line verdicts. | Before reopening a question the panel settled (walk-mode grading, pictogram colour, native wrapper, rank-based relevel). |
| [COURSE.md](COURSE.md) | The course, A1 → C2: 66 units of six parts each (film, practice sheet, chapter, lessons, writing, test), the serial and what holds a chapter, C1's three routes in one line, how every card gets its unit, the course index, and the contract a film is tested against. | Before adding a unit, a chapter or a film, or touching `data/course.ts` or `src/data/stories/`. |
| [PATH-50K.md](PATH-50K.md) | **Plan, Phase 1 started** *(2026-12-11; VISION amended 2026-12-12)*. The corpus toward about 30,000 cards, enough to recognise about 50,000 words. Covers the research, the measured reach of a card set, what a card is past C2 (registers, one recognition clock), the domain map, sources and licences, the gate measured by landing a batch, what each daily habit reaches with and without the cap, the phases, and the VISION amendment the owner approved on 2026-12-12. | Before growing the corpus, adding a register, or touching pace, retention or the session ceiling. |
| [TRAILS.md](TRAILS.md) | **Proposal, not policy.** Trailhead's shape for vocabulary: trails of scenes rather than semantic sectors, a check behind every stamp, ranks with no leagues, a mascot (now Gans, the goose: `design/mascot/README.md`). Not built; its units-of-scenes half is now the course (COURSE.md). | Before organising words by situation, or adding badges, ranks or a mascot. |
| [PANEL-2026-10-04.md](PANEL-2026-10-04.md) | The second panel: ten app-developer seats (composite archetypes) on Focus and Hören — what they measured, nine disagreements and how each settled, and the path forward. | Before ordering Hören, Trails, hosting or the native shell. |
| [PICTOGRAMS.md](PICTOGRAMS.md) | The pictogram grammar (48-unit grid, one stroke, colour from the page), the QA gate, and pilot 01's measured results. | Before drawing, generating or showing a word picture. |
| [SPEAKING.md](SPEAKING.md) | **Retired 2026-11-26, kept as the record.** *Sag es*, the pronunciation game: what was built, the gates it never measured, and why it went when Lexi went silent. | Before bringing back any speech or listening feature (VISION, refusal *A closed voice*). |

### Standing critiques — one lens each, written to be argued with

| Doc | Lens | Use it when |
|---|---|---|
| [PEDAGOGY.md](PEDAGOGY.md) | **Does it teach?** Six learners and six teachers across A1–C2 and across the contexts German is actually taught in. Carries the wishlist and the eight items struck from it. | Deciding what to build for *learning*; before touching the session, the corpus shape, or what "known" means. |
| [PERSONAS.md](PERSONAS.md) | **Does it look and move like a thing worth using?** Twelve personas run against the running app, two per CEFR level, desktop + mobile. The only *design* persona doc. | Judging the design; before touching the aesthetic. |
| [CRITIQUE.md](CRITIQUE.md) | **Is this a business?** The hostile read, written as an investor who has shipped consumer language apps. Names the fact that no real learner has used the product. | Deciding what to build next, or why. |
| [COMPETITIVE-RESEARCH.md](COMPETITIVE-RESEARCH.md) | **Who else is in this market?** The four camps, what Lexi genuinely beats them at, and the honest weakness list. | Sizing a feature against the market. |

> **The four critiques were written against the seven-product app.** Parts of each now
> describe rooms that no longer exist — an exam trainer, a grammar syllabus, a reading
> feed. Their *lenses* are still the right four and their findings about the vocabulary
> core are still live. Read them knowing their date, and argue with them in the file.

## Pipeline docs

The corpus and authoring tooling documents itself where it lives:
[`../scripts/corpus/README.md`](../scripts/corpus/README.md) for the ingestion and audit
commands, [`../scripts/authoring/card-authoring.md`](../scripts/authoring/card-authoring.md)
for the card-authoring contract.

## What was deleted, and when

Recoverable from git history only. Each was deleted because it had finished its job, not
because it was wrong.

**2026-09-05 refocus** — `BRAIN.md` (the observatory it documented was removed) and
`SCHOOL-PITCH.md` (its whole mechanism was print, class packs and exam papers, all three
removed). Both deleted with the features they described. See VISION § the refocus.

**2026-08-13 docs pass** — `ROADMAP.md` (its ten Pro features assumed an AI tutor and a
mining flow that were cut or re-scoped; the multilingual section survives in VISION, the
tokenizer note in BACKLOG); `UX-PATHS.md` (ten of twelve findings shipped — the table is
preserved in the CHANGELOG because source comments cite its ids); and all of `archive/` —
`DESIGN-REVIEW-2026-07.md`, `PRODUCT-FOCUS.md`, `IMPLEMENTATION-PLAN.md`,
`LEXICON-EXPANSION-TASK.md` and the three Orbita-era briefs, every one already
banner-marked superseded.

**July 2026 tidy** — `archive/COHESION-PLAN.md` (the DaF-scan extraction rules, which
the backlog's corpus-growth item now carries in prose), `archive/next-2-weeks-plan.md`,
`archive/print-and-play/` (Lexi Duel, cut from the core loop), and the root-level
`to_be_deleted_or_archived/` folder — 2.6 MB of superseded Orbita and Atlas code. The
consolidation merge on 2026-08-04 re-proposed three of these and they were declined
again, deliberately.

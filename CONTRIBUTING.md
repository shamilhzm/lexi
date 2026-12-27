# Contributing to Lexi

Lexi is MIT-licensed and built in the open. This file is the door: what the project is
trying to be, what it deliberately won't build, and the four rules that keep a
local-first learning app from quietly corrupting somebody's year of work.

## Contents

- [Where to start](#where-to-start)
- [Getting set up](#getting-set-up)
- [The four rules](#the-four-rules)
- [Before you open a pull request](#before-you-open-a-pull-request)
- [What makes a good change here](#what-makes-a-good-change-here)
- [What won't be accepted](#what-wont-be-accepted)
- [Reporting a problem with a card](#reporting-a-problem-with-a-card)
- [Licence](#licence)

## Where to start

- **You are learning German.** Report a card that looks wrong, or a word Lexi did not
  have. It needs no code, and it is the most useful help there is.
- **You speak German well.** Read a chapter of the course's story, or listen to a level's
  recordings, and say what sounds wrong. Both are waiting for a fluent reader.
- **You write code.** Take an issue labelled
  [good first issue](https://github.com/shamilhzm/lexi/labels/good%20first%20issue) and
  comment on it, so that two people don't do the same work. For anything larger, open an
  issue before you build it.

You don't have to read all of `docs/`. Before a small fix, read this page. Before a
feature, read [What won't be accepted](#what-wont-be-accepted) and the part of
[`docs/VISION.md`](docs/VISION.md) it touches: it will save you building something that was
declined for reasons already settled. [`docs/BACKLOG.md`](docs/BACKLOG.md) opens with what
is left to do. [`docs/BOARD.md`](docs/BOARD.md) and [`docs/ROLES.md`](docs/ROLES.md) are how
the maintainer reviews a change; you don't need to follow them, but the seat for your files
lists the questions your change will be asked.

## Getting set up

You need Git and Node 22.18 or newer (`nvm use` picks it up): older versions can't run the
TypeScript scripts directly. Fork the repository, clone your fork, then:

```bash
npm install && npm run dev
```

The app opens at `http://localhost:5173/lexi/`. There is no backend, no API key, no
account and no seed step — the corpus is static JSON in `public/data/` and the app
fetches it at boot. macOS, Linux and Windows under WSL all work; only `npm run mac` needs
a Mac.

**To see the app as somebody who has used it for months,** add `?seed=b1` to the address:
`http://localhost:5173/lexi/?seed=b1#/`. The other states are in `src/lib/devseed.ts`. A
seed replaces the progress stored at that address, so don't use it where you study.

**Some corpus commands need more than a clone.** Those that read word lists stop and ask
for `npm run corpus:fetch`, a download of about 1.6 GB. `authoring:new` needs to reach
de.wiktionary.org. Nothing in the app, its tests or `corpus:validate` needs either.

To run your own copy for other people, see [`docs/SELF-HOSTING.md`](docs/SELF-HOSTING.md).

## The four rules

**1. The corpus is never hand-edited.** Not once, not for a typo. Every change to
`public/data/*.json` goes through a script in `scripts/corpus/` or the expect-guarded
`scripts/authoring/fix-authored.ts`, so every edit is reviewable and repeatable. Run
`npm run corpus:validate` afterwards. A pull request that edits corpus JSON directly
will be asked to redo it through the pipeline.

**2. New cards are machine-gated.** `npm run authoring:new -- <batch.json>` refuses to
write a card it cannot verify: gender, plural, part of speech and IPA are looked up in
de.wiktionary and a disagreement is a hard reject, and every example must contain a real
inflection of its headword — proved with the app's own matcher, not a substring test.
Facts are never generated; only the gloss and the example sentence are written, and both
are checked.

**3. A card id is a promise.** Learner FSRS schedules are keyed on card ids, and those
schedules are the only copy of something a person spent months building. If your change
renames, relevels or merges a card, it must ship `src/data/idmap.ts` entries that carry
the schedule across. `store-idmap.test.ts` guards this. There is no telemetry and no
server backup — if a schedule breaks, it breaks silently and forever.

**4. Never render wrong German.** Drills are built from verified corpus facts, and every
mode is gated in one place, `canAsk` in `src/views/drills.tsx`, so it cannot ask a
question it can't mark honestly. For example, `recallSafe` asks for typed recall only
when the English gloss points back at exactly one German answer. `canConjugate` drills a
verb only when the conjugator marks its table reliable. `isTypoFor` forgives a one-letter
slip only when what was typed is not itself a German word, so *Butter* is never accepted
for *Mutter*. If your feature can emit German, it needs a gate and a test that pins it.

## Before you open a pull request

```bash
npm test && npm run typecheck && npm run lint
```

If you touched the corpus or anything under `scripts/`:

```bash
npm run corpus:validate -- --strict
```

All of it should be green, and none of it needs the network. Lint prints warnings that were
there before you; it fails only on errors. CI runs the same checks, then builds the app and
measures what a phone would download.

For anything a learner can see, say which device and browser you looked at and add a
screenshot. A phone matters most. If you don't have one to hand, say so, and it will be
checked before the merge. Merging to `main` puts a change live, so the maintainer merges.

## What makes a good change here

- **Say why in the code.** This codebase explains its reasoning in comments and in
  [`docs/CHANGELOG.md`](docs/CHANGELOG.md), including the things that were tried and
  reverted. That habit is why the project can be handed to someone else. Match it.
- **Measure, don't estimate.** Several numbers in the docs were wrong for months because
  someone guessed. If you cite a count, get it from a script.
- **Treat a check that fires on thousands of rows as a bug in the check.** This has been
  learned the expensive way more than once.
- **Small and reviewable beats complete.** Corpus work especially: batches, with a
  recorded reason per group.

## What won't be accepted

Not because the ideas are bad — because they were argued and declined on the record.
[`docs/VISION.md`](docs/VISION.md) has the reasoning for each:

- **Grammar drills.** *Ruled 2026-09-05, and the most likely thing to be proposed.* A
  drill earns its place if it tests a property of the **word** (gender, plural,
  spelling, the German you have to produce). It goes if it tests a **rule of the
  language**. The 140-point syllabus and seven drill modes were removed under that
  rule. *Narrowed 2026-11-19:* a course film may **explain** a rule, but never grades.
  (The exam room went too, and returned on 2026-11-26 as Prüfung, which tests the cards
  and never writes a schedule.) Reversing the ruling is allowed, but only after arguing
  with it first.
- **A home screen.** The app opens on the feed, one word per screen. A surface whose job
  is to get the learner to a session is a session you have not started yet.
- An AI chatbot, or any model that runs off the learner's device. Lexi ships no LLM
  code and runs no server; a model returns only as an open one on the device
  ([`docs/LOCAL-AI.md`](docs/LOCAL-AI.md)). Anything that needs accounts, or that holds
  learner data on a server, is also refused.
- Audio from a closed voice, the device's speech synthesis included. People's own openly
  licensed recordings say single words; no model speaks until an open-source German voice
  exists.
- Machine-translated German.
- Machine-marked writing or speaking, or ASR pronunciation scoring
- Leagues, streak-shaming, or social pressure mechanics
- Any claim of competence the evidence doesn't support
- Bundled third-party content whose licence hasn't been checked

If you think one of these should be reopened, the way to do it is a dated argument in
the relevant doc — not a pull request.

## Reporting a problem with a card

Every word's entry sheet (the ⓘ on the feed) ends in **"Something wrong with this card?"**.
It flags the card on your device and offers one link per kind of problem — meaning,
gender, plural, example, pronunciation, level — each opening a GitHub issue with the card
id and headword already filled in. Profile's *Cards you flagged* and *Words Lexi didn't
have* open the same kind of issue for a whole list. Lexi sends nothing itself; you see
the issue before it is posted.

Filing by hand works too: use the **A card looks wrong** issue form and include the card
id (e.g. `voc:A1:die Sprache`), shown under *Where this came from* on the card.

## Licence

By contributing you agree that your code contributions are licensed under the MIT
licence in [`LICENSE`](LICENSE), and your corpus contributions under CC BY-SA 4.0, the
licence the corpus already carries ([`LICENSE-DATA.md`](LICENSE-DATA.md)). Anything you
bring from elsewhere must be compatible with the terms recorded in [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md), and any new source must be added there
with its licence and citation before the data it produces can ship.

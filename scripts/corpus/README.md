# Corpus pipeline

A reproducible, re-runnable pipeline that grows `public/data/vocab.json` from
open, correctly-licensed sources — **not by hand-editing JSON**. It measures the
real coverage gap against a frequency list, enriches the missing lemmas from
Wiktextract, attaches translated Tatoeba examples, assigns a CEFR level and
sector, dedupes against the existing corpus, validates, and emits deterministic
output.

> **Runs at build time on a maintainer's machine only.** It downloads large third-
> party dumps and (optionally) calls an LLM. None of this is part of the shipped
> app. See [`../../ATTRIBUTIONS.md`](../../ATTRIBUTIONS.md) for sources & licenses.

## Contents

- [Requirements](#requirements)
- [Commands](#commands)
- [How it works](#how-it-works)
- [CEFR leveling (the defensible bit)](#cefr-leveling-the-defensible-bit)
- [Extending](#extending)
- [`voice/` — people saying the words](#voice--people-saying-the-words)
- [`lessons.ts` — grammar lessons (`npm run corpus:lessons`)](#lessonsts--grammar-lessons-npm-run-corpuslessons)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

## Requirements

- Node ≥ 22.18 (runs the `.ts` scripts directly via native type-stripping).
- `tar` and `bzip2` on PATH (present on macOS and Linux) for archive extraction.
- No npm dependencies — the pipeline uses Node built-ins and reuses the app's own
  `conjugate`/`mining`/`ai` modules.

## Commands

```bash
npm run corpus:selftest    # offline end-to-end test over fixtures/ (no network)
npm run corpus:fetch       # download + cache raw sources into data/raw/ (git-ignored)
npm run corpus:coverage    # Goal 1: coverage report + ranked missing lemmas → data/out/
npm run corpus:build       # dry run: writes review artefacts to data/out/
npm run corpus:build -- --write                       # apply to public/data/*
npm run corpus:build -- --level=A1 --limit=300 --write # one reviewable batch
npm run corpus:build -- --llm --write                 # enable the offline LLM layer
npm run corpus:crosscheck  # cross-check corpus gender/plural vs the categorized wordlist
npm run corpus:examples    # example quality + coverage (--write emits fix batches)
npm run corpus:casefix     # dry run: lowercase miscased headwords, merge the duplicates
npm run corpus:casefix -- --write                     # apply + regenerate src/data/idmap.ts
npm run corpus:frontfix    # dry run: cards leading with a fragment or a citation
npm run corpus:frontfix -- --lead <tsv> --write        # promote a clean sibling / prepend authored leads
npm run corpus:dupes       # dry run: cards with an identical term, merged onto the lowest level
npm run corpus:dupes -- --write                       # apply + regenerate src/data/idmap.ts
npm run corpus:forms       # dry run: cards that are *inflections* of each other (die Schuhe / der Schuh)
npm run corpus:forms -- --write                       # apply the rulings in form-rulings.ts
npm run corpus:validate    # Goal 6: schema/dupe/distribution/probe + gzip size
npm run corpus:validate -- --strict --sample=15       # gate on warnings, larger spot-check
```

Authoring the fields no open source covers (definitions, second examples,
synonyms) runs beside this pipeline — see
[`../authoring/card-authoring.md`](../authoring/card-authoring.md):

```bash
npm run authoring:input -- --level C1 --need ex,syn --size 120 \
  --out scripts/authoring/batches/inputs/c1-ex     # cards still missing a field
npm run authoring:apply -- <patch.tsv> --level C1 --dry   # fill-only, never overwrites
```

Recommended loop: `fetch` → `coverage` (see the holes) → `build` batch (dry) →
inspect `data/out/new-cards.json` → `build --write` → `validate --strict` →
review the git diff → commit.

## How it works

| Stage | File | Notes |
| --- | --- | --- |
| Config | `config.ts` | Source URLs (env-overridable), freq→level bands, per-level targets, POS map. |
| Fetch/cache | `fetch.ts` | Idempotent; extracts `tar`/`bz2` via system tools. |
| Frequency | `sources/frequency.ts` | Leipzig `*-words.txt` → rank-ordered surface forms. |
| Lexical facts | `sources/wiktextract.ts` | kaikki JSONL → pos/gender/plural/IPA/gloss/examples; streamed, filtered to a candidate set. |
| Examples | `sources/tatoeba.ts` | Joins de/en/links → translated pairs; matches sentences via the app's conjugation engine. |
| Cross-source | `sources/wordlist.ts` | Categorized wordlist (CC BY 4.0): der/die/das + plural + POS lists. Gender fallback in `build.ts`; validation in `crosscheck.ts`. Graceful if unfetched. |
| Leveling | `level.ts` | reference wordlist → frequency band → LLM, with per-card provenance and held-out agreement. |
| Sectors | `sectors.ts` | Assigns an existing `field`/group; rebuilds `sectors.json`. |
| Normalize | `normalize.ts` | Assembles schema-valid `Word`s; drops malformed items. |
| Orchestrate | `build.ts` | `runBuild()` ties it together; deterministic ordering; `--write` gated. |
| Coverage | `coverage.ts` | Goal 1 report. |
| Validate | `validate.ts` | Goal 6 CI harness + reader-matching probe. |
| IPA identity | `ipa-mismatch.ts` | Does each IPA transcribe its own card's word? Run by `validate`; hits that are right are ruled in `ipa-mismatch.tsv`. |
| Cross-check | `crosscheck.ts` | Gender/plural agreement vs. the categorized wordlist; lists conflicts for review. |
| Self-test | `selftest.ts` | Offline regression guard over `fixtures/`. |

## CEFR leveling (the defensible bit)

Each lemma's level is decided by the first layer that applies, and the layer is
recorded in `public/data/provenance.json`:

1. **Reference** — a local `data/raw/cefr-reference.tsv` (`lemma<TAB>level`). A
   level is a bare fact, so using a Goethe/telc/Profile-Deutsch list to *assign*
   one is fine; the list's text is never shipped. Optional.
2. **Frequency band** — `FREQ_BANDS` in `config.ts` maps rank → level. Frequency
   correlates with level; band edges are fuzzy so other layers can override.
3. **LLM** (`--llm`) — for lemmas the above can't confidently place. Build-time
   only; key from `openrouter.key.local` / `OPENROUTER_KEY`, never committed.

`validate`'s and `level.ts`'s `levelingAgreement()` compares the frequency
heuristic against the reference (exact + within-one-level) so you can see how far
to trust it before committing a batch.

## Extending

- Point at a newer corpus year: `LEXI_FREQ_URL=… npm run corpus:fetch`.
- Grow past 10k: raise `LEVEL_TARGETS` in `config.ts` and re-run `build --write`;
  it only ever adds genuinely new terms and never touches user (`usr:`) or grammar
  (`gram:`) cards.
- Add fixtures + assertions to `selftest.ts` when you add a source or rule.

## `voice/` — people saying the words

The recordings behind the play button (VISION, *A human voice for single words*; licences in
ATTRIBUTIONS 3c). One level at a time, in this order:

```bash
npm run corpus:voice:pick -- --level=A1 --write    # which recording says each card's word → rows/A1.json
npm run corpus:voice:fetch -- --level=A1           # the originals, into the git-ignored cache
npm run corpus:voice:build -- --level=A1 --write   # clips, credits and the level's index → public/data/voice/
npm run corpus:voice:check -- --level=A1           # does each clip sound like its word?
```

- **`pick` matches the pronunciation, not only the word.** One speaker recorded many words
  once per accepted pronunciation, and the file names only number them. German Wiktionary
  lists the recordings in the order of the pronunciations, and `choose.ts` takes the one the
  card's IPA writes. That order is nearly always right, and `check` tests it: `pick` also names
  the speaker's other recordings of a word with several pronunciations, `fetch` brings them, and
  `check` says when one of them fits the card better. What `pick` cannot settle, it lists;
  `rulings.tsv` settles it by hand, with a reason on every line. A `-` there keeps the card
  silent, because its one recording says something else.
- **A child's recording never ships.** One account can hold several voices. Where the page says
  a child is speaking, `pick` passes the file over. Where it says nothing, `check` lists the
  clips pitched far from their speaker's others, and a ruling settles it.
- **A card's IPA can be the one that is wrong.** `pick` lists every card whose IPA the page does
  not have. Correct it through `scripts/authoring/fix-authored.ts` where the page and the
  recording agree against the card, and run `pick` again, since the choice follows the IPA.
- **`fetch` is slow unless it may say who is asking.** Wikimedia rations a client that names
  no contact: ten or eleven recordings, then a ten-minute refusal (measured 2026-12-22). So it
  takes nine in ten minutes, most of a day for a level, and a second run asks only for what is
  missing. `--contact=<web page or e-mail address>` goes to Wikimedia with every request. With
  Lexi's repository named, 886 files came in twenty minutes and none was refused (2026-12-25).
  The owner has said yes to that for A1 and for A2; whom to name is theirs to give each time.
- **Every file must match the hash in its row.** Speakers do replace their recordings: two of
  A1's changed between the choice and the download. `pick --fresh --write` asks Commons again
  and takes the new ones. `--only=<card id>,…` changes those rows and no other.
- **`build` needs `ffmpeg`** with `libmp3lame`. It cuts the silence, evens the loudness and
  prints the clips that measure oddly.
- **`check` is a sieve, not an ear.** It trains a small model on the level's own clips and
  IPA, then asks which word each clip sounds most like, and whether it fits another of the
  word's own pronunciations better than the card's. A person who speaks German still has to
  listen to a level before it ships.

`npm run corpus:voice:pairs` asks the same model about the ear trainer's pairs
(`src/data/lautpaare.ts`): does each clip fit its own word better than the word beside it?
Run it after changing a pair or a clip, and leave out a pair it marks with `?`.

A new level also goes into `VOICE_LEVELS` in `src/lib/voice.ts`; `voice-clips.test.ts` fails
until the two agree.

## `lessons.ts` — grammar lessons (`npm run corpus:lessons`)

Authored lessons for the Journey's nodes, applied to `grammar.json` idempotently.
Sibling to `grammar-sections.ts`: that one broke the *longest* rules into structure,
this one fills in the *thinnest*.

Two gates, and the difference between them matters:

- **factual, hard reject** — every six-person paradigm is checked against
  `src/lib/conjugate.ts`. A claimed form the engine does not produce fails.
- **a lint** — a body stating an absolute (*always / never / only / …*) with no
  `limit` field fails. This cannot prove a grammar claim is true; it catches the
  *phrasing* that produced the one wrong rule this project has shipped
  (LESSONS class 6).

```
node scripts/corpus/lessons.ts            # dry run: lint + diff
node scripts/corpus/lessons.ts --check    # lint only, non-zero on failure
node scripts/corpus/lessons.ts --write    # apply
```

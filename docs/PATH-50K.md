# The path to 50,000 cards *(plan, 2026-12-11)*

**Plan, nothing landed.** The owner asked for "a path to a total 50,000 cards, getting as
close to the vocabulary that a PhD-level, intelligent and articulate German speaker, who is
competent across many industries and life experience, can speak with." This plan answers
eight questions. Every number below comes from a script or query run on 2026-12-11. The
instruments are `scripts/corpus/path50k.ts` and the sample batch
`scripts/authoring/batches/path50k-sample-2026-12-11.json`, plus the load model described
in §6. The few figures from outside Lexi are cited.

**The headline, before the detail.**

1. **50,000 is a native speaker's *receptive* size, at the top of the range.** It is not
   a syllabus. No scheduler can carry it at Lexi's caps (§6).
2. **The pool we can measure tops out at about 28,400 cards.** That pool is the 93,046
   dictionary headwords from en.wiktionary. Getting from there to 50,000 needs sources
   that have not been measured yet: de.wiktionary-only lemmas, multi-word expressions,
   terminology and sense cards (§4).
3. **The boot pack fills its ceiling about 2,100 cards from now.** Chunking comes before
   any growth (§6, Phase 0).
4. **VISION refuses this on the record:** "The corpus stops around 12,000; the lexicon
   answers the rest." A proposed amendment is in §8, and the decision is the owner's.

The brief's 11,582 is stale. `path50k.ts` counts **11,656 word cards** (11,766 rows in
`cards.json`, including the 110 filtered grammar cards).

---

## 1. The target profile

| Measure | Figure | Source |
|---|---|---|
| Lemmas known by the average 20-year-old native speaker (American English, proper nouns excluded) | **42,000** (range 27,000 to 52,000, 5th to 95th percentile) | Brysbaert, Stevens, Mandera & Keuleers (2016), *Frontiers in Psychology* 7:1116, doi:10.3389/fpsyg.2016.01116 |
| Lemmas added between age 20 and 60 | about **6,000** | same |
| Non-transparent multi-word expressions | **4,200** | same |
| Word families known by educated adult native speakers | about **17,000** | Goulden, Nation & Read (1990), *Applied Linguistics* 11(4):341–363. Read through secondary sources only. |
| Word families needed for 98% coverage of written text | **8,000–9,000** (spoken: 6,000–7,000) | Nation (2006), *Canadian Modern Language Review* 63(1):59–82 |
| Headwords in the Rechtschreibduden, 29th edition (2024) | about **151,000** | duden.de, *Sprache in Zahlen* |

**What this means for the brief.**

- 50,000 lemmas is a well-read native speaker in mid-life, measured as **recognition**:
  the tests above ask whether a word is known, not whether it can be produced. A
  "PhD-level, articulate" speaker sits at the top of the range.
- No German measurement of the same kind was verified this session. The often-quoted
  Duden figures (12,000–16,000 active, 50,000 passive) were found only on secondary
  sites, so this plan does not use them.
- **Receptive versus productive is the distinction that decides the design.** Lexi's
  drills (gender, plural, production) are productive. A 50,000-word target is
  receptive, so most cards past the core must be *recognised*, not drilled (§2, §6).
- **The Guidance Counsellor's line holds:** a card count is never shown as "you now
  speak like …" (VISION, refusal *Saying "you can now …" from a word count*).

## 2. What a card is past C2

- **CEFR stops at C2, and Lexi does not invent a C3.** The level path, the course (66
  units) and `eligibleModes` stay as they are.
- **Past the core, a card belongs to a register:** a domain deck the learner *opts
  into* (Recht, Medizin, Finanzen …, §3). A register card has the same gate, the same
  facts and the same two examples as any other card. It differs in two ways only:
  - it is never woven into a session unasked;
  - it has **one receptive clock** (recognise the meaning). Gender, plural and
    production drills come only if the learner asks for them (Learning Scientist,
    §6).
- **What counts as a card.** The gate already decides what is true. These rules decide
  what is worth teaching:
  - *Transparent compounds are not cards.* 14,505 headwords split into two cards
    (`path50k.ts`). A hand-judged sample found 82% of them transparent. Wortbau and
    the matcher (`splitCompound`) already reach these, and a compound costs a learner
    nothing a card would teach.
  - *Opaque compounds are cards.* About 18% of the sample were opaque or split at the
    wrong head: *Abteilungsleiter* → *die Leiter*, *Überzug* → *der Zug*, *Kreistag* →
    *der Tag*. That matches LESSONS' Wortbau finding of "about one in six wrong".
  - *Productive derivations are not cards* when the base is a card and the affix
    regular (-lich, -isch, -los, -weise, nationality adjectives).
  - *Lexicalised participles and opaque derivations are cards* (*heruntergekommen*,
    *etwaig*).
  - **Count.** The 50,000 counts cards only. A "reading vocabulary" number that adds
    reachable compounds may be shown, but only as a separate figure, labelled as
    such.

## 3. The domain map

Wiktionary topical categories, mapped to 17 domains by `path50k.ts`:

- **cards**: cards already in the domain;
- **new ≥0.1/M**: new lemmas at 0.1 per million Leipzig tokens or more;
- **new met**: new lemmas seen at least once in Leipzig;
- **compounds**: headwords that split into two cards.

A word can sit in several domains. Only 33,898 of 93,076 glossed entries carry any
topical category, and many of those are places. **Every count here is a floor.**

| Domain | Cards | New ≥0.1/M | New met | New, all | Compounds |
|---|---:|---:|---:|---:|---:|
| Law & justice | 205 | 246 | 291 | 426 | 281 |
| Medicine & care | 210 | 509 | 654 | 1,160 | 376 |
| Finance & economy | 195 | 244 | 299 | 486 | 694 |
| Computing & digital | 189 | 185 | 217 | 360 | 168 |
| Engineering & technology | 126 | 200 | 249 | 434 | 246 |
| Natural sciences & maths | 334 | 632 | 929 | 3,628 | 618 |
| Humanities & academia | 213 | 172 | 241 | 838 | 357 |
| State, politics & administration | 128 | 158 | 191 | 293 | 257 |
| Military & security | 149 | 221 | 257 | 355 | 230 |
| Trades & building | 137 | 82 | 103 | 185 | 158 |
| Farming, land & nature | 146 | 286 | 370 | 599 | 247 |
| Transport & logistics | 123 | 194 | 239 | 359 | 230 |
| Arts, media & culture | 210 | 312 | 376 | 612 | 285 |
| Religion & belief | 78 | 245 | 317 | 526 | 125 |
| Sport & games | 254 | 329 | 374 | 482 | 278 |
| Home, food & daily life | 214 | 419 | 535 | 880 | 377 |
| People, family & feelings | 320 | 541 | 703 | 1,005 | 399 |

**How it hangs off the course.**

- C1 stays **one line through Kern, Beruf and Hochschule**, with no switch
  (`src/data/course.ts`, the owner's ruling).
- Registers start where those routes stop:
  - Beruf leads into Finance, Law, State and Transport;
  - Hochschule leads into Humanities, Sciences and Computing;
  - the Kern leads into Home, People and Arts.
- A register is a deck in Themen with no unit and no film. The course is not
  lengthened.

## 4. Sources and licences

**The candidate pool**, measured by `path50k.ts` over the en.wiktionary German extract:

- 91,521 distinct headword and part-of-speech pairs (1,525 entries repeat a pair).
- Of these, 47,149 are new open-class lemmas, 14,681 are already cards and 14,505 are
  compounds of two cards.
- The rest are names, affixes, variants, closed-class words and phrases.

| New lemmas by Leipzig frequency | Lemmas | Card-worthy in a hand-judged sample | Expected cards |
|---|---:|---:|---:|
| ≥10 per million | 166 | 13/30 (43%) | ~71 |
| 1–10 per million | 5,529 | 34/50 (68%) | ~3,760 |
| 0.1–1 per million | 14,788 | 29/50 (58%) | ~8,580 |
| met, <0.1 per million | 5,087 | 11/50 (22%) | ~1,120 |
| subtitles only | 338 | not sampled | — |
| not met | 21,241 | 4/50 (8%) | ~1,700 |

- **Pool total.** About 15,200 new lemmas, plus about 1,550 opaque compounds, gives
  **about 28,400 cards in total.** Of the new lemmas, 648 are Austria-only and 319
  Switzerland-only.
- **The shortfall.** About 21,600 cards must come from beyond this pool.
- **Why samples were rejected:** transparent compounds the splitter missed, productive
  derivations, participles, demonyms and names, English loans, and rare chemical or
  technical terms.

**Beyond the pool.** de.wiktionary category sizes, from a MediaWiki API query on
2026-12-11:

- Substantiv 143,419 · Verb 14,609 · Adjektiv 18,346 · Adverb 1,605;
- Redewendung 2,756 · Wortverbindung 3,697 · Sprichwort 196;
- Toponym 12,109 · Nachname 7,284 · Vorname 1,626 · Abkürzung 5,166.

That is about 178,000 open-class pages, roughly twice the en.wiktionary pool. The
surplus is probably mostly compounds, but that is **not measured**: sampling it is Phase
0 work. The idiom and multi-word pages, about 6,650, line up with Brysbaert's 4,200
multi-word expressions.

| Source | Terms | Verdict |
|---|---|---|
| de.wiktionary / en.wiktionary (kaikki) | CC BY-SA 4.0 + GFDL | **In**, already used |
| Leipzig Corpora Collection, *downloaded* corpora | CC BY ("The text corpora offered for download are made available under … CC BY"); the portal and API are CC BY-NC | **In.** German downloads stop at 1M sentences a corpus, but News runs every year from 1995 to 2025. Stacking years and adding Wikipedia 2021 and Web-Public DE/AT/CH 2019 grows the 18,010,201-token base. |
| Kernwortschatz (basic-german.com) | CC BY-SA 4.0 | **In**, already used |
| hermitdave FrequencyWords | Repository README: "MIT License for code. CC-by-sa-4.0 for content." | **In**, but ATTRIBUTIONS §1b and `config.ts` record it as MIT. Fix the label (BACKLOG). It adds no new obligation, since the corpus is CC BY-SA already. |
| wordfreq | data CC BY-SA 4.0, code Apache; frozen in 2024 | Usable as a cross-check |
| Wikidata lexemes | CC0 | In by policy; ATTRIBUTIONS still says "not yet verified" |
| IATE (EU terminology) | reuse with acknowledgement for the download file; not API or widget data | Candidate for registers; terms to be read in full before use |
| German statutes (§ 5 UrhG, official works) | public domain by statute | Candidate law frequency corpus; **not verified this session** |
| DeReWo (IDS) | "commercial use … prohibited"; not freeware; must ship with its documentation | **Out** |
| SUBTLEX-DE | CC BY-NC-ND per its OSF listing; elsewhere "free for educational purposes" | **Out** unless permission is given |
| Duden, DWDS | not licensed for harvesting (ATTRIBUTIONS) | **Out** |

## 5. Throughput through the gate

A sample of 48 cards was spread across the bands and run through `authoring:new --report`.
Nothing was written.

- **First pass: 43 of 48 verified.** The five rejections:
  - two were the matcher refusing correct German (*einweisen*, *einlagern*);
  - two were missing de.wiktionary pages (*Präparation*, *Kommerz*); each needs a
    `verify-rulings.tsv` row with a source someone consulted;
  - one needed an explicit gender (*Sekret*).
- **After the examples were rewritten: 46 of 48 verified.** All 46 were read: there
  were **no fact errors**.
- **Speed.** About 0.6 s of uncached fetching a card. Fetching is not the bottleneck;
  writing and reading the cards is. This session did not time that work, so the first
  Phase 1 batch must.
- **Not measured.** Rehearsing the full landing (`--write`, split, freq, inflections,
  `validate --strict`, ownership) in the worktree was blocked by the session's
  permissions, so landing costs are also first measured by Phase 1.
- **Workload.** 38,344 cards to go. At 50 cards a batch that is about 770 batches.
- **The gate scales to the ~28,400 pool** as long as every batch is read, not just
  counted (memory: *the gate copies the right field and can still answer the wrong
  question*). VISION's warning, "the gate … does not survive being run that many
  times", is answered here by size: about 770 batches, not the 148,000 it was written
  against.

## 6. The learner's side

**FSRS load**, from a seeded simulation using ts-fsrs defaults at retention 0.9:

- Each new card is answered Good, or Again with the probability the model predicts.
- *Items* are every answer in a day, learning steps included. *Reviews* are answers to
  cards already graduated.
- One clock per card. Drill clocks would multiply this.

| Cards | Pace (new/day) | Days to introduce | Reviews a day, year after | Reviews a day, three years after |
|---:|---|---:|---:|---:|
| 11,656 | steady (24) | 486 | 108 | 54 |
| 50,000 | gentle (10) | 5,000 | 206 | 169 |
| 50,000 | steady (24) | 2,084 | 295 | 213 |
| 50,000 | intense (50) | 1,000 | 380 | 205 |

- **What decides the load:** it scales with cards *introduced*, not cards that exist.
- **The ceiling:** steady caps due reviews at 60 a day, so Lexi's caps fit about
  12,000 cards.
- **The consequence:** 50,000 can only be a library the learner draws from, through
  opt-in registers on one receptive clock. Making it a path every learner walks would
  break the caps. The Learning Scientist's condition is that nothing past the core is
  woven unasked.

**Bytes**, measured with `packCards` on the shipped files:

| File | Now (gz) | Per card | At 50,000 (projection) | Ceiling (`scripts/budget.ts`) |
|---|---:|---:|---:|---:|
| `cards.pack.json` (boot) | 406.7 KB | 35.4 B | ~1,730 KB | 480 KB |
| `detail/` (6 level files, lazy) | 1,196.7 KB | 104.1 B | ~5,080 KB | — |
| `inflections.json` (after first paint) | 172.9 KB | 15.0 B | ~730 KB | — |
| `lex/` (233 shards) | 4.15 MB | — | unchanged | — |

**The pack's headroom is 73.3 KB, about 2,100 cards.** Before any growth:

- **Per-register packs.** The core pack boots; a register pack loads only when its
  deck is opened.
- **A persisted list of the packs a learner holds schedules in**, so their cards load
  at boot. If that list is lost, load every pack. **Never drop a schedule row**
  (Registrar).
- **`detail/` and `inflections` split by pack**, and `budget.ts` given a ceiling per
  pack.
- **Search** keeps one ranking (`lib/search.ts`) over a small headword index that
  covers every pack.

## 7. Phases

**No phase begins until the one before it has passed its exit check.**

| Phase | Total | What lands | Exit check |
|---|---:|---|---|
| **0: foundations** | 11,656 | No cards. Pack chunking (§6). Stack Leipzig yearly corpora (CC BY). Commit the load model. Relabel the hermitdave licence. The owner rules on VISION (§8). Sample the de.wiktionary-only pool. | A synthetic 50k corpus boots within every `budget.ts` ceiling. A learner with schedules in a register pack keeps every row across a reload. |
| **1: frequent gaps** | ~15,000 | New lemmas ≥1/M (about 3,830 expected). Core vocabulary, CEFR-levelled B2–C2, woven as today. | `validate --strict` PASS, ownership read clean and tests green on every batch. Authoring and reading time per batch measured. Boot pack within ceiling. |
| **2: the wide middle** | ~20,000 | The 0.1–1/M band, starting with the domain-free words. The first registers open: Law, Medicine, Finance, Computing. | Registers opt-in, one receptive clock, never woven unasked. `store-exposure` and session tests extended to prove it. |
| **3: the pool's end** | ~28,400 | The rest of the 0.1–1/M band. The met-once and not-met bands at their measured rates. Opaque compounds. | The en.wiktionary pool is exhausted at its measured card-worthy rate. The next pool's rate is measured on a sample before Phase 4 begins. |
| **4: beyond en.wiktionary** | ~40,000 | de.wiktionary-only lemmas. Idioms and multi-word expressions as phrase cards (Redewendung, Wortverbindung). Register terminology from IATE and statutes, once their terms are read. | Each source's licence recorded in ATTRIBUTIONS first. Card-worthy rate measured per source. |
| **5: the last ten thousand** | ~50,000 | Sense cards for polysemous words (a second meaning gets its own card). Regional standard variants (Austria 648, Switzerland 319 in the pool). The tail of the registers. | A recognition sample, Brysbaert-style (words and non-words), run against the corpus and **not** shown to learners as a score. |

**The honest caveat.** Phases 4 and 5 rest on pools nobody has measured yet. If their
samples come back as thin as the "not met" band (8%), the path stops short of 50,000,
and the plan should say so rather than lower the bar.

## 8. The board

**Convened:**

- Clerk; Lexicographer; Head of German; Corpus Engineer; Legal & Licensing; Librarian;
  CTO; Timetabler; Learning Scientist;
- Head of Year; Head of Curriculum; Guidance Counsellor; Registrar; Principal; the six
  link governors; the Inspectorate; the Chair.

**Sizing.** The plan is a Standard matter. The VISION amendment is Reserved.

- **The Inspectorate:** this was argued before (VISION, *Two layers*, 2026-09-05). To
  reopen it, the amendment must say what changed:
  - the owner asked for it;
  - the gate held 46 of 48 with no fact errors;
  - the size is about 770 batches, not 148,000 cards.
- **Learning Scientist and Timetabler:** conditions, not a veto. Registers are opt-in,
  on one receptive clock, and never woven; the caps stay.
- **Legal & Licensing:** DeReWo and SUBTLEX-DE are out; the hermitdave label is
  corrected; IATE and the statutes are read before use.
- **Lexicographer and Head of German:** every card passes the gate and every batch is
  read. No dictionary entry becomes studiable without the gate.
- **Registrar:** pack chunking never drops a schedule row.
- **Guidance Counsellor:** no competence claim from a count.

**Proposed amendment, for the owner (not applied).** In VISION, *Two layers*, replace
"The corpus stops around 12,000; the lexicon answers the rest." with:

> *Amended 2026-12-xx, at the owner's direction:* the corpus grows past 12,000 toward
> 50,000 as a **library, not a syllabus**. The core (A1–C2) stays the path every learner
> walks and the only thing the scheduler weaves. Cards beyond it are registers a learner
> opts into, studied on one receptive clock. Every card still passes the gate, and
> growing toward Duden's 148,000 is still refused. See `docs/PATH-50K.md`.

The refusal *Competing on content volume* stands. Add one line to it: "The 50,000 path is
verified words a learner chooses, not units shipped."

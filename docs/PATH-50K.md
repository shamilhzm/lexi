# The path to 50,000 words *(plan, 2026-12-11; revised the same day; VISION amended 2026-12-12)*

**The owner asked for this twice.**

1. "Define a path to a total 50,000 cards. Getting as close to the vocabulary that a
   PhD-level intelligent and articulate German speaker who is competent across many
   industries and life experience can speak with."
2. After the first draft: "Expand our graded cards to what an incredibly well-read,
   articulate and impressive adult can recognize and produce," and "why can't we
   remove the cap or at least adjust it on desktop?"

Every number below comes from a script or query run on 2026-12-11. The instruments
are:

- `scripts/corpus/path50k.ts` (the pool);
- `scripts/corpus/path50k-load.ts` (what a daily habit reaches);
- the reach probe described in §1;
- `scripts/authoring/batches/path50k-sample-2026-12-11.json`.

Figures from outside Lexi are cited.

## Contents

- [The answer](#the-answer)
- [1. The target profile](#1-the-target-profile)
- [2. What a card is past C2](#2-what-a-card-is-past-c2)
- [3. The domain map](#3-the-domain-map)
- [4. Sources and licences](#4-sources-and-licences)
- [5. Throughput through the gate, measured by landing a batch](#5-throughput-through-the-gate-measured-by-landing-a-batch)
- [6. The learner's side, and the cap](#6-the-learners-side-and-the-cap)
- [7. Phases](#7-phases)
- [8. The board, and VISION](#8-the-board-and-vision)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

## The answer

1. **The target is about 30,000 cards, which is about 50,000 words recognised.**
   - 50,000 is the right number for *words recognised*: that is the top 5% of educated
     native speakers (§1).
   - It is the wrong number for *cards*. Compounds and transparent derivations do the
     rest: about 25,600 cards unlock about 50,900 of the dictionary's 78,605 lexical
     headwords.
   - Past about 30,000 cards, a card adds little but itself: the words left are rare
     in running text, or can be worked out from cards already held (§1).
2. **Produce the core, recognise the rest.**
   - Production drills (gender, plural, typed recall) stay on the A1–C2 core, about
     15,500 cards after Phase 1.
   - Cards past the core are recognised by default. A learner who works in a field can
     promote it to production.
3. **The cap, not the corpus, is what stops a learner.**
   - Today's default is one session of at most 40 items, about 7 minutes. A learner who
     does exactly that every day reaches about **7,600 cards in ten years**, fewer than
     the corpus already holds.
   - At 30 minutes a day, the same learner reaches about 24,000 cards in five years and
     35,000 in ten.
   - The cap is a preference: the code says so, and it is hidden today. It should
     become the learner's choice, with the cost shown (§6).
4. **The boot pack fills its ceiling about 2,100 cards from now.** Chunking lands inside
   Phase 1 (§7).
5. **VISION is amended** *(2026-12-12, the owner's yes)*. Its 12,000 line is now about
   30,000, in *Two layers*. The wording is in §8.

**Corpus now:** 11,739 word cards, after this plan's first two batches (45 and 39 cards, §5)
were replayed onto `main` on 2026-12-12. Main then had 11,655: its own merges had taken one
out since the branch's 11,656.

---

## 1. The target profile

| Measure | Figure | Source |
|---|---|---|
| Lemmas the average 20-year-old native speaker knows (American English) | **42,000** of the 61,800 tested; 27,000 for the lowest 5%, **52,000** for the highest 5% | Brysbaert, Stevens, Mandera & Keuleers (2016), *Frontiers in Psychology* 7:1116, doi:10.3389/fpsyg.2016.01116 |
| Lemmas added between ages 20 and 60 | about **6,000** | same |
| Non-transparent multi-word expressions | **4,200** | same |
| How deep "knowing" goes in those counts | "as shallow as knowing that the word exists" | same |
| Word families known by educated adult native speakers | about **17,000** | Goulden, Nation & Read (1990), *Applied Linguistics* 11(4):341–363 (read through secondary sources) |
| Word families needed for 98% coverage of written text | **8,000–9,000** | Nation (2006), *Canadian Modern Language Review* 63(1):59–82 |
| Headwords in the Rechtschreibduden, 29th edition (2024) | about **151,000** | duden.de, *Sprache in Zahlen* |
| German base forms in the Duden corpus | **17.4 million**, and "die Zahl der deutschen Wörter [ist] sowieso unendlich" because word formation never stops | Kunkel-Razum, Goethe-Institut, *Sprechstunde* (2020), CC BY-SA 3.0 DE |

**So count units, not word types.** German writes its compounds as one word, so any
count of German "words" is dominated by words nobody has to learn. Lexi's unit is the
**card**: a word that cannot be worked out from cards already held. The target is
therefore set by measuring what a set of cards unlocks, against the dictionary Lexi
already ships.

**Reach.** A scratch probe built the app's matcher over Lexi's cards plus candidate
lemmas. It then counted the dictionary's lexical headwords (78,605: lemmas, cards,
compounds and variants) that are either a card or a noun compound of two cards. Only
82% of compounds are counted, the transparent share measured on a hand-judged sample.

| Card set | Lemmas in the set | Headwords carded | Compounds of two cards | Recognisable |
|---|---:|---:|---:|---:|
| Today | 11,656 | 14,495 | 14,815 | **26,643** |
| + new lemmas ≥ 1 per million | 17,351 | 20,659 | 17,154 | **34,725** |
| + new lemmas ≥ 0.1 per million | 32,139 | 35,675 | 18,553 | **50,888** |
| + every new lemma met in Leipzig | 37,226 | 40,720 | 18,177 | **55,625** |

- **What those sets hold.** They contain every lemma in a band, but only the
  card-worthy share becomes cards (§4). In the ≥0.1 per million set that is about
  12,400 of the 20,483 new lemmas, plus about 1,550 opaque compounds: **about 25,600
  cards.**
- **Why the rest still count.** Most of the remainder are transparent derivations,
  participles and compounds the splitter missed. That transparency is why they are not
  cards, and why the learner reads them anyway.
- **The resulting target.** About 25,600 cards reach about 50,000 recognisable words.
  About 30,000, adding idioms and the rarer attested words, reach about 55,000. That
  is the highest 5% of Brysbaert's speakers, with mid-life's extra 6,000 on top.

**Recognise versus produce.** The research above measures recognition, sometimes no
deeper than "this is a word". No measure of native *productive* vocabulary was verified
this session. Lexi's production drills each add a clock (§6), so production is set by
what a learner can sustain:

- **produced:** the A1–C2 core, which is the speech and writing an articulate adult
  actually uses;
- **recognised:** the wide middle and the registers;
- **promoted:** any register the learner works in, on request.

**The Guidance Counsellor's line holds.** No count is ever shown as "you now speak
like …".

## 2. What a card is past C2

- **CEFR stops at C2, and Lexi invents no C3.**
  - Phase 1's cards are core vocabulary, levelled C1 or C2 by frequency and woven like
    today's.
  - Past the core, a card belongs to a **register**: a domain deck in Themen (Recht,
    Medizin, Finanzen …, §3). A learner can choose a register, and a chosen register's
    cards come forward the way saved words do.
- **A register card has one clock, recognition.** It has the same gate, facts and
  examples as any card. Gender, plural and recall drills are added only if the learner
  promotes the register.
- **What becomes a card:**
  - **Opaque compounds are cards.** About 18% of a hand-judged sample were opaque or
    split at the wrong head (*Abteilungsleiter* → *die Leiter*, *Überzug* → *der Zug*).
  - **Lexicalised participles and opaque derivations are cards** (*heruntergekommen*,
    *etwaig*).
  - **Idioms and fixed expressions are phrase cards** in Phase 4.
- **What does not:**
  - **Transparent compounds.** The reader explains them, and Wortbau practises the
    skill.
  - **Productive derivations of a carded base** (-lich, -isch, -los, -weise,
    nationality adjectives).

## 3. The domain map

Wiktionary topical categories, mapped to 17 domains by `path50k.ts`:

- **cards**: cards already in the domain;
- **new ≥0.1/M**: new lemmas at 0.1 per million Leipzig tokens or more;
- **new met**: new lemmas seen at least once in Leipzig;
- **compounds**: headwords that split into two cards.

Only 33,898 of 93,076 glossed entries carry any topical category, so **every count is
a floor.**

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

**How it hangs off the course:**

- C1 stays one line through Kern, Beruf and Hochschule, with no switch.
- Registers start where those routes stop:
  - Beruf leads to Finance, Law, State and Transport;
  - Hochschule leads to Humanities, Sciences and Computing;
  - the Kern leads to Home, People and Arts.
- The course homes the core. Registers are homed in Themen, not in units (§7, Phase 0).

## 4. Sources and licences

**The candidate pool,** from `path50k.ts` over the en.wiktionary German extract:

- 91,521 distinct headword and part-of-speech pairs;
- of these, 47,149 are new open-class lemmas, 14,681 are already cards, and 14,505 are
  compounds of two cards.

| New lemmas by Leipzig frequency | Lemmas | Card-worthy in a hand-judged sample | Expected cards |
|---|---:|---:|---:|
| ≥10 per million | 166 | 13/30 (43%) | ~71 |
| 1–10 per million | 5,529 | 34/50 (68%) | ~3,760 |
| 0.1–1 per million | 14,788 | 29/50 (58%) | ~8,580 |
| met, <0.1 per million | 5,087 | 11/50 (22%) | ~1,120 |
| subtitles only | 338 | not sampled | — |
| not met | 21,241 | 4/50 (8%) | ~1,700 |

**Beyond the pool.** de.wiktionary category sizes, from a MediaWiki API query on
2026-12-11:

- Substantiv 143,419, Verb 14,609, Adjektiv 18,346, Adverb 1,605;
- Redewendung 2,756, Wortverbindung 3,697, Sprichwort 196.

That is about twice the en.wiktionary pool, probably mostly compounds, but the surplus
is **not measured**.

| Source | Terms | Verdict |
|---|---|---|
| de.wiktionary / en.wiktionary (kaikki) | CC BY-SA 4.0 + GFDL | **In**, already used |
| Leipzig Corpora Collection, downloaded corpora | CC BY (the portal and API are CC BY-NC) | **In.** German downloads stop at 1M sentences each, but News runs every year from 1995 to 2025. Stacking years grows today's 18,010,201-token base. |
| Kernwortschatz (basic-german.com) | CC BY-SA 4.0 | **In**, already used |
| hermitdave FrequencyWords | "MIT License for code. CC-by-sa-4.0 for content." | **In**, but ATTRIBUTIONS §1b and `config.ts` say MIT. Relabel (BACKLOG). |
| wordfreq | data CC BY-SA 4.0, code Apache; frozen in 2024 | Usable as a cross-check |
| Wikidata lexemes | CC0 | In by policy; ATTRIBUTIONS still says "not yet verified" |
| IATE (EU terminology) | download file reusable with acknowledgement | Candidate for registers; read the terms in full first |
| German statutes (§ 5 UrhG) | official works, public domain by statute | Candidate law corpus; **not verified this session** |
| DeReWo (IDS) | "commercial use … prohibited"; not freeware | **Out** |
| SUBTLEX-DE | CC BY-NC-ND per its OSF listing | **Out** unless permission is given |
| Duden, DWDS | not licensed for harvesting (ATTRIBUTIONS) | **Out** |

## 5. Throughput through the gate, measured by landing a batch

The first batch was the 48-candidate sample, spread across the frequency bands.

**The gate.**

- 43 of 48 verified on the first pass.
- 46 verified after two example rewrites and one stated gender. Reading all 46 found
  no fact errors.
- 2 wait for `verify-rulings.tsv` rows: *Präparation* and *Kommerz* have no
  de.wiktionary page.

**The landing,** run end to end in the worktree:

- `--write`, then split, freq and inflections.
- `validate --strict` failed on three new nouns with no plural. These were
  Singularetantum nouns the gate had written as null. `fetch-plurals.ts` read "nur
  Singular" from de.wiktionary and `fix-authored` applied it.
- `corpus:ownership` caught *angleichen* taking «Der Film fängt **gleich an**» from
  *anfangen* and *gleich*. Per LESSONS, a card the matcher cannot tell apart waits:
  *angleichen* waits for a matcher fix (BACKLOG).
- Re-landed without it: **45 cards**, `validate --strict` PASS (0 errors, 0 warnings),
  ownership 0 taken from an old card, `npm test` 121 files and 3,361 tests passing. The
  course homed every new card without a change.

**Batch 2** came from the top of the ≥1 per million band. Brands, demonyms, English
loans, participles and nationality adjectives were left out by hand.

- 40 drafted, 34 verified on the first pass.
- Four rejections were the gate's own gap: a draft verb has no attested table, so the
  matcher could not prove *wies … zurück*, *zurückgewiesen*, *verhängte* or a split
  *rückten … aus*. Those examples were rewritten into forms it can prove.
- Two glosses carried German, and were rewritten.
- *sich verbünden* waits: the gate sends a reflexive term down the phrase check.
- *der/die Verbündete* took "die Verbündeten" from de.wiktionary through `fix-authored`.
- **39 landed.** `validate --strict` PASS. Ownership moved 27 tokens, and both moves
  from an old card are corrections: «Er weist … zurück» and «Ich weise … zurück» had
  read as *zurück* and *die Weise*.
- **The suite caught two more:**
  - `conjugate-check` found that *verhängen* had inherited *hängen*'s strong past, so
    the conjugator now gives it its own weak table, as it gives *aufhängen*;
  - `spelling.test` found a US *criticize*.

  Expect both kinds at scale: a new verb whose base is strong, and American spelling
  in authored English.

**What this says about scale:**

- Of 88 candidates, 84 landed (95%).
- Each lost card cost a reading, not a rewrite.
- The two tooling gaps (Singularetantum plurals, adverb-homograph particles) recur in
  proportion to abstract nouns and separable verbs, so both are Phase 0 fixes.
- About 18,300 cards to the target, at 50 a batch, is about 370 batches.

## 6. The learner's side, and the cap

**What the cap is.**

- `PACE` in `store.ts`: gentle (10 new, 30 due), steady (24, 60), intense (50, 150).
- `SESSION_CEILING` (40 items) bounds a session nobody asked to lengthen.
- New words close for the day when the backlog passes two days of due serving.
- The code's own comment says the pace "is a preference, not a scheduling parameter".
  FSRS tolerates delay by design.
- `FOCUS.tuning` is false, so **the pace and retention settings are hidden and every
  learner is on steady at 90%**.
- Lexi prices an item at about ten seconds (`SECONDS_PER_FLIP` 7, `SECONDS_PER_DRILL`
  16), so the default day is about seven minutes.

**What each daily habit reaches** (`path50k-load.ts`):

- one FSRS clock per card, at 90% unless stated;
- due cards served oldest first, then new cards while budget is left;
- drill clocks are not modelled; they would add items.

| Daily habit | Cards after 1 year | 2 | 3 | 5 | 10 | Items a day in year 10 |
|---|---:|---:|---:|---:|---:|---:|
| Today: one session (40 items, steady caps) | 1,975 | 3,138 | 3,861 | 5,365 | **7,591** | 40 |
| Intense caps, if unhidden (50 new, 150 due) | 8,600 | 13,100 | 16,450 | 21,300 | 30,500 | 154 |
| Open, 20 minutes (120 items) | 5,849 | 9,267 | 11,529 | 16,061 | 23,738 | 120 |
| Open, 30 minutes (180 items) | 8,611 | 13,772 | 17,499 | 23,867 | 34,814 | 180 |
| Open, 45 minutes (270 items) | 12,750 | 20,822 | 26,287 | 36,072 | 52,515 | 270 |
| Open, 30 minutes, retention 80% | 12,298 | 19,395 | 24,574 | 34,158 | 50,308 | 180 |

Mean recall in year 10 is 95% at 90% retention and 88% at 80%.

**What it costs to hold a corpus** once every card is introduced (`--size`, third year
after the last card, minutes at ten seconds an item):

| Cards | At 90% | At 80% |
|---:|---|---|
| 11,656 | 45 items, 8 min | 31 items, 5 min |
| 20,000 | 80 items, 13 min | 54 items, 9 min |
| 25,000 | 104 items, 17 min | 75 items, 13 min |
| 30,000 | 133 items, 22 min | 76 items, 13 min |
| 50,000 | 199 items, 33 min | 123 items, 21 min |

**So, to the owner's question: yes, remove it, as the learner's choice.**

- **The cap is not what makes 30,000 hard; minutes are.** Removing the cap removes no
  reviews. It lets a learner who has the time use it. Today nobody can: the setting is
  hidden, and the default day reaches 7,600 cards in ten years.
- **It belongs to the learner, not the device.** One learner has one schedule on the
  phone and the desktop. A desktop with a keyboard makes a typed item faster, which
  changes the minutes, not the count. Lexi's minutes are an estimate, so measuring the
  learner's own pace on the device would make the price honest.
- **Built 2026-12-25 as the plan** (VISION, *The plan*): the learner gives a level and a date,
  and the pace, the cap and the cost follow. The settings below stay hidden.
- **Proposed (Phase 0), as it stood:**
  - unhide pace and retention;
  - add an **Open** pace: 50 new a day, no due cap, sessions still 40 items each, so
    more time means more sessions, not one endless sitting;
  - make the Settings line say what each pace costs and reaches;
  - default stays steady.
- **The other levers are design, not settings:**
  - recognition-only clocks past the core, one clock instead of up to four;
  - 80% retention for register cards, about a third fewer items;
  - frequency order, so the minutes go to the words met most.

**Bytes**, measured before this batch with `packCards`:

| File | Gzipped | Per card | At 30,000 (projection) | Ceiling (`budget.ts`) |
|---|---:|---:|---:|---:|
| `cards.pack.json` (boot) | 406.7 KB | 35.4 B | ~1,040 KB | 480 KB |
| `detail/` (6 level files, lazy) | 1,196.7 KB | 104.1 B | ~3,050 KB | — |
| `inflections.json` | 172.9 KB | 15.0 B | ~440 KB | — |

*Since 2026-12-25 the IPA is in `detail/`, not the pack: 359.8 KB, room for about 4,650 more
cards, and about 784 KB projected at 30,000. Phase 1 fits; Phase 2 still needs the chunking
below (BACKLOG, item 2).*

The pack has **73.3 KB of headroom, about 2,100 cards**. Chunking needs:

- the core pack boots and register packs load on demand;
- a persisted list of the packs a learner holds schedules in (**never drop a row**:
  Registrar);
- `detail/` and inflections split by pack, with a `budget.ts` ceiling per pack;
- one headword index for search.

## 7. Phases

**No phase starts until the one before it passes its exit check.**

| Phase | Cards | Words recognised | What lands | Exit check |
|---|---:|---:|---|---|
| **0: foundations**, alongside Phase 1 | — | — | The Open pace, with pace and retention unhidden (owner's call). Pack chunking before ~13,900 rows. The course homes the core and registers home in Themen, before Phase 2 (C2 has 254 cards and would gain thousands). The gate writes "nur Singular" itself. The matcher gives a particle to the clause's finite verb (*angleichen*). A stacked Leipzig base. | A synthetic 30k corpus boots within every ceiling. Schedules survive a reload across packs. Settings shows each pace's cost and reach. |
| **1: frequent gaps** | ~15,500 | ~35,000 | New lemmas ≥1 per million (~3,830), levelled B2–C2, woven and drilled. **Started: 84 landed.** | Every batch: `validate --strict` PASS, ownership read, tests green. |
| **2: the wide middle, first half** | ~20,000 | ~42,000 | The upper half of 0.1–1 per million. The first registers open: Law, Medicine, Finance, Computing. | Registers chosen, not imposed. One recognition clock past the core, proven by session tests. |
| **3: the 0.1 line** | ~25,600 | **~50,000** | The rest of 0.1–1 per million, and opaque compounds. | Reach re-measured on the real cards, not a band. |
| **4: the top 5%** | ~30,000 | ~55,000 | Met-once and not-met words at their measured rates. Idioms and fixed expressions as phrase cards (Redewendung, Wortverbindung). | Each source's card-worthy rate measured on a sample before its batches. |
| **Beyond** | — | — | Only if the de.wiktionary-only sample finds opaque, attested words at a rate worth the gate. | — |

The Phase 2 recognised figure is interpolated between measured rows. The others are
measured.

## 8. The board, and VISION

**Convened:**

- Clerk; Lexicographer; Head of German; Corpus Engineer; Legal & Licensing; Librarian;
  CTO; Timetabler; Learning Scientist;
- Head of Year; Head of Curriculum; Guidance Counsellor; Registrar; Principal; the six
  link governors; the Inspectorate; the Chair.

**Sizing:**

- the plan and the corpus batches are Standard;
- the VISION change is Reserved, and the owner said yes on 2026-12-12;
- the Open pace is a product ruling, waiting for the owner.

**The Inspectorate.** This reopens the 2026-09-05 ruling on the record. What changed:

- the owner asked;
- the gate landed 84 of 88, in two batches, with no fact errors;
- the target is about 18,300 more cards, not 148,000;
- the cap, not the corpus, was found to be what limits a learner.

**The seats:**

- **Learning Scientist and Timetabler:** past the core, one recognition clock, and
  registers only when chosen. An Open pace is the learner's choice, and its cost is
  shown.
- **Lexicographer and Head of German:** every card passes the gate and every batch is
  read. *angleichen* waits rather than mis-gloss two sentences.
- **Registrar:** chunking never drops a schedule row.
- **Legal & Licensing:** DeReWo and SUBTLEX-DE are out; the hermitdave label gets
  fixed.
- **Guidance Counsellor:** no competence claim from a count.

**The amendment, made 2026-12-12 at the owner's yes.** After "The corpus stops around
12,000; the lexicon answers the rest." in *Two layers*, VISION now reads:

> *Amended 2026-12-12, at the owner's direction* ("expand our graded cards to what an
> incredibly well-read articulate and impressive adult can recognize and produce"): the
> corpus grows past 12,000 toward **about 30,000 cards**. At that size a learner
> recognises about 50,000 of the dictionary's words once compounds of two cards are
> counted, the top of the measured range for educated native speakers
> (`docs/PATH-50K.md`). Past about 30,000 a card adds little but itself: the words left
> are rare in running text, or can be worked out from cards the learner already has. So
> the refusal of 148,000 stands, on two grounds now: nobody could review it, and almost
> nothing past 30,000 earns a card. Every card still passes the gate, and every batch is
> read before it lands. The core (A1–C2) is produced; the cards past it are recognised,
> on one clock, unless the learner promotes them. The lexicon answers the rest.

The refusal *Competing on content volume* now ends: "*Squared 2026-12-12 with the
30,000-card path (Two layers):* that path is verified words in frequency order, which a
learner reaches only with the time they choose to give. It is not units shipped."

**One claim was softened on the way in.** The proposal said that past 30,000 the
dictionary had no words left that were both attested and impossible to work out. The
reach probe (§1) does not support "none": about 5,100 more lemmas are met in Leipzig,
each below 0.1 per million. VISION says "rare in running text" instead.

DICTIONARY's "Target ~12,000 cards", the docs README's "stops around 12,000" and
CLAUDE.md's *Two layers* each point here.

**The old line is lifted.** Batches continue past 12,000 word cards. The next limit is
the boot pack: Phase 0's chunking lands before about 13,900 rows (§7).

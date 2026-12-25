# Attributions & data licensing

Lexi's **code** is MIT-licensed. Lexi's **corpus** (`public/data/vocab.json`,
`sectors.json`) is built from third-party open datasets by the pipeline in
[`scripts/corpus/`](scripts/corpus/). This file records every source, its
license, how it's used, and the obligations that attach to the data we ship.

> **What "ships" means here:** only *derived facts* (a word's gender, plural,
> frequency rank) and *attributed content* (glosses, example sentences) land in
> `vocab.json`. The bulk source dumps are cached locally under
> `scripts/corpus/data/` and are **git-ignored — never redistributed**.

## Sources considered and rejected

Recording these so the same source is not proposed again — a licence check is
cheap the first time and invisible the second.

### DWDS (Digitales Wörterbuch der deutschen Sprache) — **rejected, licence**
- **URL:** https://www.dwds.de · API at `/api/wb/snippet`
- **Why it was wanted:** the Berlin-Brandenburgische Akademie der Wissenschaften
  dictionary is a stronger authority than Wiktionary, and it distinguishes *senses*
  — which is exactly what the ambiguous-prefix verbs need (`umstellen` is
  "rearrange" or "surround" depending on separability, and the card means one of
  them).
- **Why it is out.** The Nutzungsbedingungen are explicit: *"Jegliche Nutzung der
  Inhalte des DWDS, einschließlich jedoch nicht beschränkt auf automatisierte
  Abfragen und Auswertungen (Crawlen, Parsen, Text- und Data-Mining), sofern nicht
  über § 60d UrhG zulässig, ist nur mit ausdrücklicher Genehmigung gestattet."*
  BBAW additionally reserves its rights under § 44b UrhG (the TDM opt-out). § 60d
  is the *research-organisation* exception; Lexi is a public application, not a
  research body, so it does not apply. **Automated querying would need express
  written permission from BBAW.** The API answering a request is not permission.
- **If it is ever wanted:** ask BBAW via their contact form first, and record the
  answer here. Do not wire it in on the strength of the endpoint being reachable.

### Candidates not yet verified
- **Wikidata Lexemes** — CC0, and explicitly built for automated use, which would
  make it the cleanest possible fit. The SPARQL endpoint returned **502** when
  probed on 2026-08-15, so whether German verb paradigms are actually populated
  there is **unconfirmed**. Worth one more attempt before any work is planned on it.
- **UniMorph** (CC BY-SA) — morphological paradigms released for computational use.
  Not probed.

## Sources

### 1. Leipzig Corpora Collection — "Deutscher Wortschatz" frequency lists
- **URL:** https://wortschatz.uni-leipzig.de/en/download/German
- **License:** CC BY 4.0
- **Used for:** gap discovery (coverage report) and the frequency-band → CEFR
  leveling heuristic. Frequency ranks are bare facts and are not copyrightable,
  but the collection is attributed here regardless.
- **Required citation:** Goldhahn, D., Eckart, T. & Quasthoff, U. (2012).
  *Building Large Monolingual Dictionaries at the Leipzig Corpora Collection:
  From 100 to 200 Languages.* Proceedings of LREC 2012.

### 1b. OpenSubtitles spoken-frequency list (Hermit Dave, FrequencyWords)
- **URL:** https://github.com/hermitdave/FrequencyWords (content/2018/de)
- **License:** **CC BY-SA 4.0 for the word lists**, MIT for the repository's code. The
  README says so ("MIT License for code. CC-by-sa-4.0 for content."); the `LICENSE`
  file and the repository badge cover the code only. This entry said MIT until
  2026-12-14 (LESSONS, *A repository's licence is its code's, not its data's*). The
  counts come from the OpenSubtitles corpus via OPUS.
- **Used for:** surfacing everyday/spoken vocabulary that a news corpus
  under-represents (blended with the Leipzig list to rank gap candidates,
  especially for A1/A2). No list text ships. What does ship is derived from the
  blended ranking: `freqRank` in `public/data/provenance.json`, and the level of every
  card whose `levelSource` is `frequency`.
- **Share-alike:** adds no obligation. Every file in `public/data/` is already CC BY-SA
  4.0 (`LICENSE-DATA.md`), because of Wiktionary.
- **Attribution:** "Spoken-frequency ranking from Hermit Dave's FrequencyWords
  (CC BY-SA 4.0), derived from OpenSubtitles/OPUS."

### 2. Wiktextract / kaikki.org — machine-readable Wiktionary
- **URL:** https://kaikki.org/dictionary/German/ (English Wiktionary, German
  entries) · https://kaikki.org/dewiktionary/ (German Wiktionary)
- **License:** CC BY-SA 4.0 **and** GFDL (Wiktionary's dual license).
- **Used for:** part of speech, gender, plural, IPA, English glosses, and (as a
  fallback) example sentences. *Since 2026-11-21* also the etymology relations
  (borrowed from English, cognate with an English word) behind each card's English
  line, `public/data/transfer.json`, written by `npm run corpus:transfer`.
- **Attribution:** "Definitions and usage examples from Wiktionary
  (https://www.wiktionary.org), via Wiktextract/kaikki.org, licensed CC BY-SA
  4.0."
- **⚠️ Share-Alike propagation:** CC BY-SA requires that adaptations be licensed
  under the same (or a compatible) license. Because curated glosses/examples from
  Wiktionary are woven into `vocab.json`, **the corpus data files are effectively
  CC BY-SA 4.0**, even though the application code remains MIT. See
  *License of the shipped corpus* below.

### 3. Tatoeba — example sentences with translations
- **URL:** https://tatoeba.org/en/downloads
- **License:** CC BY 2.0 FR (a minority of sentences are CC0).
- **Used for:** the example sentences of the cards the original pipeline built.
  *Corrected 2026-09-25:* this line said "the primary translated example on each
  new card", which stopped being true when authoring moved to `authoring:new` —
  new cards' examples are written, not imported (see *Written with AI*).
- **Attribution:** "Example sentences from the Tatoeba Project
  (https://tatoeba.org), licensed CC BY 2.0 FR." Per-sentence provenance
  (Tatoeba sentence id) is recorded in `public/data/provenance.json`, and the card's
  *Where this came from* links the sentence.
- **The English side, counted, not shipped** *(2026-11-21)*: `corpus:transfer` reads
  the English sentences only to count how often an English word is used, so a
  cognate too rare for a reader to know is not offered. No English sentence ships.
- **⚠️ The gap, measured 2026-09-25** (`node scripts/corpus/tatoeba-credit.ts`):
  of 24,159 example sentences on 10,078 word cards, **4,610 (in 2,685 cards) are
  exact Tatoeba sentences, and only 1,885 carry the provenance link**. The other
  2,725 are credited only collectively (the legal page, `public/data/NOTICE.txt`).
  Some short matches will be coincidences, and crediting those costs nothing.
  `--list` prints the uncited rows with their sentence ids — the input a credit pass
  needs. **Open: give every one its link** (CHANGELOG, *Panel review*, left open).

### 3b. Tatoeba audio — human recordings of example sentences *(retired 2026-11-26)*

> `audio.json`, `corpus:audio` and the player went on 2026-11-26 (VISION, *A closed
> voice*), so nothing below is fetched or played any more. Kept as the record of how the
> obligation was met. Single words returned on 2026-12-22 from another source (3c).

- **URL:** https://downloads.tatoeba.org/exports/sentences_with_audio.tar.bz2
- **License:** **per recording, chosen by the contributor.** This is the only
  source here without a single corpus-wide licence, and Tatoeba's download page
  is explicit: *"If the license field is empty, you may not reuse the audio
  outside the Tatoeba project."*
- **Used for:** playing a real human reading of a card's example sentence, in
  preference to synthetic speech. No audio is redistributed by this repository:
  `npm run corpus:audio` emits **`public/data/audio.json`**, a manifest of ids
  (`cardId → { audioId, license, attribution, by }`), and the app fetches each
  clip from Tatoeba on first play and caches it on the learner's own device.
- **How the obligation is met.** `scripts/corpus/sources/tatoeba-audio.ts`
  filters row by row with an **allow-list**, not a deny-list: a recording is kept
  only if its licence string is one recognised as permitting reuse (CC0, CC BY,
  CC BY-SA, public domain). An empty licence, an unrecognised licence, and the
  NC/ND variants are all dropped. Being too strict costs a card nothing but a
  fallback to synthetic speech; being too loose would mean redistributing a
  contributor's voice against their terms. The filter is covered by
  `scripts/corpus/tatoeba-audio.test.ts`, which asserts each rejection case
  individually.
- **Attribution:** the manifest carries each recording's contributor and
  attribution URL so the app can credit the specific voice, not just the project.

### 3c. Wikimedia Commons — people saying single words *(added 2026-12-22)*

- **URL:** https://commons.wikimedia.org (the pronunciation files German Wiktionary's
  entries list, https://de.wiktionary.org)
- **License:** **per recording, chosen by the person who made it.** Of the 2,909 at A1 and
  A2: 2,893 CC BY-SA 4.0, 10 CC BY-SA 3.0, 1 CC BY-SA 2.5, 2 CC BY 3.0 US and 3 in the public
  domain.
- **Used for:** the play button on a word (VISION, *A human voice for single words*). So far
  1,204 of A1's 1,257 word cards and 1,705 of A2's 1,779.
- **What ships:** one clip a card in `public/data/voice/<level>/`, served from Lexi's own host.
  Nothing is requested from Commons while the app runs. The originals are cached on the
  maintainer's machine and not redistributed.
- **How the obligation is met.** `scripts/corpus/voice/lib.ts` holds an allow-list, as the
  Tatoeba filter did: CC0, public domain, CC BY and CC BY-SA. A recording under anything
  else, GFDL alone included, is left out. The choice made for every card is committed in
  `scripts/corpus/voice/rows/<level>.json` with the file, the credit, the licence and the hash of
  the original. `src/lib/voice-clips.test.ts` fails if a shipped clip has no credit.
- **What Lexi changed:** silence trimmed, low rumble filtered, loudness evened, converted to
  mono MP3. The voice itself is not altered.
- **Attribution:** the speaker, the licence and a link to the original are on the card's
  *Where this came from*, in `public/data/voice/<level>.json`, and in
  `public/data/voice/CREDITS.txt`, which lists every recording.
- **Share-alike:** each clip stays under its own recording's licence. It is not relicensed
  with the rest of `public/data/`.

### 4. CEFR wordlists (Goethe-Institut / telc / Profile Deutsch) — reference only
- **License:** copyrighted. **Not redistributed and not shipped.**
- **Used for:** *checking/assigning* a level where a maintainer supplies a local
  `lemma<TAB>level` reference TSV (`scripts/corpus/data/raw/cefr-reference.tsv`).
  A word's CEFR level is a bare fact and using it to assign a level is fine; the
  wordlists' **text is never copied into the corpus**. If you don't supply a
  reference file, the pipeline levels from frequency + the LLM layer alone.

### 5. German Categorized Wordlist (ynsrc/german-categorized-wordlist)
- **URL:** https://github.com/ynsrc/german-categorized-wordlist
- **License:** CC BY 4.0.
- **Used for:** an *independent* cross-source — (a) gender/plural validation of
  the corpus (`npm run corpus:crosscheck`), (b) a gender **fallback** that recovers
  nouns Wiktextract can't gender so they become usable cards, and (c) curated
  closed-class vocab (contractions, connectors) behind hand-authored grammar
  tracks. It is never authoritative on its own — the upstream README warns entries
  may be miscategorized — so its lists are treated as candidates/checks, run
  through the same `normalize`/`validate` gates as everything else.
- **What ships:** only derived facts (a noun's der/die/das). No list text is
  copied into the corpus. Cards whose gender came from this source record
  `wordlist(gender)` in their `factsSource` provenance.
- **Attribution:** "Noun gender cross-checked/supplemented from the German
  Categorized Wordlist (https://github.com/ynsrc/german-categorized-wordlist),
  licensed CC BY 4.0." CC BY content folds cleanly into the corpus's CC BY-SA 4.0.

### 6. Datengeleiteter Kernwortschatz Deutsch — coverage target, **and the shipped teaching order**

- **URL:** http://www.basic-german.com
- **Citation:** Lange, Willi / Okamura, Saburo / Scharloth, Joachim (2016):
  *Datengeleiteter Kernwortschatz Deutsch.* Online: http://www.basic-german.com
- **License:** CC BY-SA 4.0.
- **What it is:** four rankings of 10,000 lemmas, from four corpora — the whole
  corpus, newspapers (*konzeptionell schriftlich*), web forums (*konzeptionell
  mündlich*) and children's material. Ranked on frequency combined with dispersion,
  productivity and stability rather than raw counts.
- **Why it is here:** two jobs, and they arrived a year apart.
  1. *The gap finder.* One list cannot show that a word is common **in speech and not
     in print**. Four lists can, and that difference is the gap a migrating learner
     falls into first. `npm run corpus:kernwortschatz` measures Lexi against all four.
  2. *The teaching order* **(2026-09-09)**. `public/data/freq.json` decides which of
     two same-level cards a learner meets first. It used to be projected from
     `provenance.json`, which holds a rank only for cards that were *discovered
     through* a frequency list — 87 of 1,170 A1 cards, and not one of `sein`,
     `haben`, `werden`, `gehen`, `Zeit`, `gut`. This reference covers 80% of the
     corpus and 86% of A1, so it is now the source `npm run corpus:freq` projects.
- **What ships:** **the `gesamt` ranks, and only for cards Lexi already teaches** —
  `public/data/freq.json`, a card-id → integer map, 5,478 rows. No lemma list, no
  gloss, no definition, no example: the reference cannot be reconstructed from it,
  and a card that is not in Lexi contributes no row.
- **What still does not ship:** anything the cards *say*. `scripts/corpus/data/kernwortschatz.tsv`
  stays build-time only and remains a checklist of *which* words to work on. Cards are
  authored through `authoring:new`, which verifies every fact against Wiktionary and
  rejects what it cannot confirm, so nothing from this source ever becomes a gloss, a
  definition or an example.
- **Share-alike:** the ranking file is a verbatim redistribution of CC BY-SA data and
  is licensed CC BY-SA 4.0 with the citation above at the head of the file. `freq.json`
  is a derivative of it and carries the same licence. This adds no new obligation to
  the corpus, which is already CC BY-SA 4.0 via Wiktionary — but it is written down
  rather than assumed, because a ranking is closer to fact than to expression and is
  still somebody's work. VISION open decision 2a says that call is made out loud.

### 7. Project Gutenberg — the library's books *(2026-12-25)*

- **URL:** https://www.gutenberg.org
- **What ships:** `public/data/library/*.json`, eighteen German texts by Kafka, Storm,
  Fontane, Zweig, Rilke, the Grimms, Spyri, Freud, Einstein and Thomas Mann, cut into
  pages of about 300 words. The shelf, with each book's Gutenberg number, author's
  death and year of printing, is `scripts/library/books.ts`.
- **Status:** public domain in both places that matter here. Every author died in 1955
  or earlier (EU: life plus seventy years), and every text was printed before 1931
  (US). `src/library.test.ts` holds every row to both.
- **What was changed:** the transcriber's notes, title pages and adverts are gone, long
  works carry chosen sections only where the shelf says so, and the old *ß* is respelled
  as today's *ss* after a short vowel (*daß* → *dass*) by a listed set of stems
  (`scripts/library/spelling.ts`). No other word is altered, and nothing is translated.
- **Terms:** Project Gutenberg's licence covers its name and its own files. The files
  here are the underlying public-domain texts without its header, licence text or name,
  which its terms allow. Credit is given here because the transcribers earned it.

## The brain map (`#/brain`) — *retired 2026-09-05, nothing below ships*

The observatory went with the refocus (VISION); `three` left `package.json` and
`public/data/brain-mesh.bin` left the build (checked 2026-09-25: not in
`public/data/`). The record is kept for anyone who restores it from git history,
because the licence terms below would come back with it.

**three.js** — MIT licence, © 2010–present three.js authors. Loaded as a lazy
chunk; see `src/lib/brain/scene.ts`.

### The cortical surface — MNI ICBM152 2009c

`public/data/brain-mesh.bin` is a triangle mesh derived from the grey-matter
probability map of the **ICBM152 2009c nonlinear asymmetric** template, obtained
via TemplateFlow's public mirror and isosurfaced by `npm run brain:mesh`
(`scripts/brain/mesh.ts`). The gyri and sulci in the app are therefore measured
anatomy from a 152-subject average, not an artist's impression.

> Copyright (C) 1993–2004 Louis Collins, McConnell Brain Imaging Centre,
> Montreal Neurological Institute, McGill University. Permission to use, copy,
> modify, and distribute this software and its documentation for any purpose and
> without fee is hereby granted, provided that the above copyright notice appear
> in all copies.

The licence expressly permits modification and redistribution, which is what
shipping a derived mesh is. Cite:

- Fonov V, Evans AC, Botteron K, Almli CR, McKinstry RC, Collins DL and BDCG
  (2011). *Unbiased average age-appropriate atlases for pediatric studies.*
  NeuroImage 54(1):313–327.
- Fonov V, Evans AC, McKinstry RC, Almli CR, Collins DL (2009). *Unbiased
  nonlinear average age-appropriate brain templates from birth to adulthood.*
  NeuroImage 47, Supplement 1:S102.

The 7.2MB source volume is cached under `scripts/brain/data/` (git-ignored) and
**is not redistributed** — only the derived surface ships.

### What is still an interpretation

The atlas that places a vocabulary sector in a cortical region is an
interpretation laid over published work, not a finding, and `docs/BRAIN.md`
states exactly what it claims and what it does not. The template is a group
average of 152 people; **nobody using Lexi has been scanned**, no individual's
imaging data is involved, and the surface says so in a standing caption.

Per-region citations live in `src/lib/brain/atlas.ts` and are shown to the learner
alongside a confidence tier. Primary sources are listed in `docs/BRAIN.md`.

## Read at runtime by the learner's browser — never shipped *(added 2026-09-24; rewritten 2026-12-12)*

**Die Welt heute**, the daily world brief, is fetched **from the learner's own browser,
for that learner's reading**, the first time they open it and then once a day while it
is on, and cached only on their device (the last fourteen editions). None of its text is
in the repository, the build, the test fixtures or any server (Lexi runs none). Unlike
the news stories it replaced, it is openly licensed, so it is the same in every copy of
Lexi, store builds included.

**Obligations, and where each is met.** German and English Wikipedia text is CC BY-SA
4.0: the brief names Wikipedia and the licence with a link, links every story and topic
to its article (whose history lists its authors, Wikipedia's own way of attributing),
and says what Lexi changed (formatting removed, a long opening cut at a sentence). It is
shown, not redistributed as a file, and nothing derived from it is shipped. Wikidata is
CC0 and asks for nothing; it is credited anyway. Both are in the brief's footer and on
[`public/legal.html`](public/legal.html#credits).

*Until 2026-12-12* stories came from tagesschau, SRF, DW and heise under each
publisher's terms, which for three of them were never quoted (*CORS is not a licence*,
2026-09-25, below the table), and no store build carried them. Those rows are struck
through below, as the record.

| Source | What is read | Terms, as they bear on this use |
|---|---|---|
| **German Wikipedia** — REST `feed/featured/<date>` (`de.wikipedia.org`) | *In den Nachrichten* and the summary of each article it links (title, description, opening) | CC BY-SA 4.0; met as above. One request a day. |
| **Wikidata** — `wbgetentities` (`www.wikidata.org`) | each linked topic's English label and description, and its English Wikipedia title | CC0 1.0. One request a day. |
| **English Wikipedia** — REST `page/summary` (`en.wikipedia.org`) | one topic's English opening, only when the learner taps *In English* | CC BY-SA 4.0; shown with its title and a link, labelled as written separately, not a translation. |
| ~~**tagesschau** (ARD-aktuell) — `tagesschau.de/api2u`~~ | *retired 2026-12-12* | "Die Nutzung der Inhalte für den privaten, nicht-kommerziellen Gebrauch ist gestattet, die Veröffentlichung hingegen nicht" (bundesAPI/tagesschau-api README). Read until the brief replaced the stories. |
| ~~**SRF** — public RSS + article pages~~ | *retired 2026-12-12* | Read in place for private reading and linked back; never republished. |
| ~~**DW** — *Langsam gesprochene Nachrichten*~~ | *retired 2026-12-12* | Read in place, linked back; never republished. |
| ~~**heise online** — public Atom feed~~ | *retired 2026-12-12* | Headlines and teasers only; linked back. |
| **de.wiktionary** — MediaWiki API, `prop=categories` | whether a capitalised word in the brief is a name | Category membership only; CC BY-SA 4.0 content is not stored or shown. Word *meanings* come from the shipped offline lexicon (source 2). |
| ~~**Tatoeba** — `tatoeba.org/audio/download/<id>`~~ | *retired 2026-11-26* | Nothing is fetched since Lexi went silent (source 3b). |
| ~~**The HD voice** — jsDelivr, cdnjs, Hugging Face~~ | *retired 2026-11-26* | The Piper engine and voice are no longer loaded; the CSP no longer needs the three hosts. |
| ~~**Speech recognition** — the browser's own~~ | *retired 2026-11-26* | Lexi never opens the microphone. |

Every one of these is named, with what it sends, on the learner-facing page
[`public/legal.html`](public/legal.html); `src/lib/legal-page.test.ts` fails when a
network host appears in `src/` that the page does not name.

Parser test fixtures (`src/lib/brief/brief.test.ts`) are hand-written in the feed's
*shape*; no Wikipedia text is committed. (The publishers' fixtures went with
`src/lib/news/` on 2026-12-12; they too held only shapes.)

## ~~Optional AI at runtime~~ *(added 2026-09-24; removed 2026-12-12)*

The optional tutor explained a sentence the learner was reading and commented on what
they wrote back, first on the learner's own key and from 2026-10-04 through Lexi's one
server function. It went with the news stories on 2026-12-12 (VISION, *Die Welt
heute*): Lexi now runs no model at runtime and has no server. A journal entry the tutor
commented on before that keeps the comment, labelled as AI, on the learner's device.

## Written with AI *(added 2026-09-25)*

- **Glosses and example sentences.** Since 2026-08-11 new cards are authored in a Claude
  session and admitted by `authoring:new` (`scripts/authoring/batches/` holds every
  batch). The **facts** — gender, plural, part of speech, IPA — are looked up in
  de.wiktionary and never generated; the gloss and the examples are written, and each
  example must contain a real inflection of its headword. The provider's terms let the
  output be used; text written by a machine alone carries no copyright of its own under
  German law (§ 2(2) UrhG asks for a human author), and it ships under the corpus's CC
  BY-SA so the data set stays one thing. The learner is told on the legal page.
- **Regurgitation is the residual risk.** The authoring sessions ran with course-book
  photos on the maintainer's disk (`reference/`, never committed). A book's sentence
  reproduced verbatim would be that publisher's text. **Open:** an overlap check of
  new examples against the local book texts before each `--write`.
- **Generated media, when it ships** (synthetic audio, pictograms), follows these rules,
  set before the first file lands:
  - its own folder with its own `LICENSE`: synthetic audio CC BY-SA 4.0 (it reads
    corpus sentences, whose credit it keeps); pictograms CC0 with a statement that they
    are AI-generated and that no rights are claimed;
  - a manifest row per asset: model, prompt, seed, and the date of the model's terms;
  - labelled where the learner meets it — *synthetic voice*, *AI-drawn* — which is also
    what the EU AI Act's Art. 50 transparency duty asks of a deployer for content that
    could pass as real;
  - the HD voice's credit: Piper "Thorsten", trained on Thorsten-Voice by Thorsten
    Müller (CC0) — and never presented as a person reading. *(2026-12-22: that voice cannot
    ship. Its base model, Piper's Lessac voice, is licensed for research only.)*
- **Pictograms, pilot 01** *(2026-09-26)* — shipped under the rules above:
  `public/data/picto/` with its own `LICENSE.txt` (CC0 1.0, AI-generated, no rights
  claimed); the batch manifest `scripts/corpus/picto/pilot-01.meta.json` (author model,
  grammar, prompt, date) beside the per-asset rows and the blind-recognition record; and
  *AI-drawn* where the learner meets them (the full entry, and the legal page).
- **Heftskizzen** *(2026-12-21)* — the pictures that replaced the pictograms, shipped
  under the same rules: `public/data/heft/` with its own `LICENSE.txt` (CC0 1.0,
  AI-generated, no rights claimed), written by `scripts/heft/build.ts`. The drawings are
  code (`scripts/heft/draw/<chunk>.ts`), so there is no seed; each chunk's
  `scripts/heft/qa/<chunk>.meta.json` names the author model and the brief, and its
  `answers.json` every blind tester's model and reply. *AI-drawn* on the full entry and
  the legal page.
- *(Retired 2026-11-26, with every voice: kept as history.)* **Walk mode's audio is not shipped media.** It is synthesised on the learner's device
  from the words on the walk, with Piper "Thorsten" (German; Thorsten-Voice, CC0) and
  Piper "Cori" (English; trained on public-domain LibriVox recordings). Nothing is
  redistributed; both voices are named as synthetic on the legal page.

## License of the shipped corpus

**Stated in [`LICENSE-DATA.md`](LICENSE-DATA.md), and beside the data in
`public/data/NOTICE.txt`** *(2026-09-25)* — `LICENSE` is now the plain MIT text, so
GitHub recognises it (with the corpus paragraph appended it reported the licence as
"Other"). The reasoning:

Because of the CC BY-SA obligation from Wiktionary (source 2), the **data files**
`public/data/vocab.json` and `public/data/sectors.json` are distributed under
**CC BY-SA 4.0**, with attribution to Wiktionary/Wiktextract, Tatoeba, and the
Leipzig Corpora Collection as above. `public/data/freq.json` is under the same
licence and for a second reason: it is derived from the Kernwortschatz ranking
(source 6), which is itself CC BY-SA 4.0. The **application code** stays **MIT**.
`LICENSE-DATA.md` extends the same licence to every file in `public/data/`, since
`lex/`, `detail/` and `inflections.json` carry Wiktionary material too. `library/` is the
exception: its texts are in the public domain and stay there (source 7).

## Provenance

`public/data/provenance.json` (regenerated by `npm run corpus:build`) maps each
generated card id to the origin of its level, gloss, facts, example, and sector —
including the layer that decided the CEFR level (`reference` | `frequency` |
`llm`). This is the machine-readable audit trail behind the attributions above.

## Offline LLM use (build time)

The optional leveling/sector layer calls an OpenAI-compatible API (OpenRouter by
default) **at build time only**, on a maintainer's machine; the app has no model at
runtime (the tutor above went on 2026-12-12). The key is read from
`openrouter.key.local` (git-ignored via `*.local`) or the `OPENROUTER_KEY` env
var, is **never committed**, and is **never `VITE_`-embedded** (which would leak
it into the client bundle). The LLM contributes level/sector *judgements*, not
copyrighted text, so it introduces no additional licensing obligation.

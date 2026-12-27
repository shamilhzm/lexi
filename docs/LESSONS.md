# Lessons — mistakes caught, and the rules they produced

**Append-only. Write here the moment a mistake is caught, before fixing it.**

This file exists because the same four mistakes keep happening in this project, and each
time they cost half a day and briefly reordered a planning document. The reasoning was
being recorded in whichever file the mistake happened to land in — the top of
`audit.ts`, a withdrawn finding in BACKLOG, a corollary in DESIGN §7, a reverted entry in
CHANGELOG — so nobody could read them as a set, and the next one arrived unwarned.

**How to use it.** Read the checklist before starting work. When you catch a mistake —
yours, a script's, or a document's — add an entry: *what was believed · what was true ·
the rule*. The rule is the deliverable; the story is context. Entries are grouped by
class, not by date, because you scan this before working, not after.

## Contents

- [The checklist — before you…](#the-checklist--before-you)
- [The checklist's reasons](#the-checklists-reasons)
- [Class 1 — guessing a number instead of measuring it](#class-1--guessing-a-number-instead-of-measuring-it)
- [Class 2 — the check was the bug](#class-2--the-check-was-the-bug)
- [Class 3 — a lookup over data with duplicates](#class-3--a-lookup-over-data-with-duplicates)
- [Class 4 — an id is a promise, and moving one breaks it silently](#class-4--an-id-is-a-promise-and-moving-one-breaks-it-silently)
- [Class 5 — a document asserting something the code contradicts](#class-5--a-document-asserting-something-the-code-contradicts)
- [Class 6 — generated content, unspot-checked](#class-6--generated-content-unspot-checked)
- [Class 7 — my own reasoning, in review work](#class-7--my-own-reasoning-in-review-work)
- [Class 8 — solving the wrong half of a problem](#class-8--solving-the-wrong-half-of-a-problem)
- [Class 9 — a string that is right for display and wrong for matching](#class-9--a-string-that-is-right-for-display-and-wrong-for-matching)
- Entries added after the classes, oldest first, start at [Removing a feature is a change to everything that leaned on it](#removing-a-feature-is-a-change-to-everything-that-leaned-on-it).

---

## The checklist — before you…

One line each. The full story behind every line is under
[The checklist's reasons](#the-checklists-reasons).

- **…report a visual or interaction defect.** Check it on the iPhone Simulator, not the browser pane, which runs hidden (the `lexi-persona-drive` skill).
- **…judge a stateful flow on the dev server.** Don't edit source while it is open: a hot reload remounts it ([A hot reload is a remount](#a-hot-reload-is-a-remount-added-2026-11-15)).
- **…deploy to production.** Read what is live and confirm your tree contains it (the `lexi-deploy` skill; [The tree you were handed](#the-tree-you-were-handed-is-not-the-product-added-2026-09-06)).
- **…change how progress is written.** Test it through real storage to a second page load, not on a mock ([Two halves](#two-halves-tested-against-each-others-mock-leave-the-join-untested-added-2026-12-26)).
- **…add a `localStorage` or IndexedDB key.** If a learner would miss it after a restore, add it to `SETTING_KEYS` and to `store-backup.test.ts`.
- **…land a corpus batch.** Commit only on a `corpus:validate` PASS, then run `corpus:freq`, `corpus:ownership` and `npm test` (the `lexi-corpus-edit` skill; [Ten thousand cards](#ten-thousand-cards-and-what-the-gate-let-through-added-2026-09-25); [A new card can steal its neighbour's forms](#a-new-card-can-steal-its-neighbours-forms-added-2026-10-17)).
- **…write a regex over German text.** No `\b`. Anchor with `(?<!\p{L})` and the `u` flag, and never compile data into a pattern.
- **…widen a shared predicate.** Grep its callers first, and check that they ask the same question.
- **…write a finding down.** Commit the instrument that produced it, in the same pass ([Class 1](#class-1--guessing-a-number-instead-of-measuring-it)).
- **…state a number.** Get it from a script or a query this session, never from a doc or a summary ([A summary is a doc](#a-summary-is-a-doc-added-2026-11-28)).
- **…write up an open question, or close an item that opened as a complaint.** Measure the premise first, and re-run the complaint rather than the done-when.
- **…sort, filter or score on a field.** Measure that field's coverage on the population you are sorting.
- **…start a timer around a browser API that can prompt.** Start it on the API's own *started* event, not on the call.
- **…trust a check that fires on thousands of rows.** Hand-verify three hits before you believe the count ([Class 2](#class-2--the-check-was-the-bug)).
- **…sweep routes, files or surfaces.** Enumerate the list from the router, not from memory.
- **…write a check, guard or index that enumerates its cases.** Count the cases in the data first, then write the list.
- **…finish a pass that drives something to zero.** Write the check that keeps it there in the same commit, and prove it fires by injecting the defect into a copy, never the shipped file.
- **…revert a data file to undo something.** `git checkout` returns to the last commit, not the last good state. Undo with the tool that wrote it or a saved copy.
- **…look a term up in a corpus with known duplicates.** Ask "does a row matching X exist?", never "what does the map say X is?" ([Class 3](#class-3--a-lookup-over-data-with-duplicates)).
- **…move, rename, relevel or merge a card.** Ship `ID_MAP` entries. Four files hold a card id: `vocab.json`, `provenance.json`, `freq.json` and `idmap.ts`; a word that goes also needs its page redirected (`scripts/pages/redirects.json`) ([Class 4](#class-4--an-id-is-a-promise-and-moving-one-breaks-it-silently)).
- **…claim a fact about the product in a doc.** Check it against `src/` at that moment ([Class 5](#class-5--a-document-asserting-something-the-code-contradicts)).
- **…review the running product.** Get the build from the deployment (`version.json`), not from the checkout you were handed.
- **…cite a rule in this repo's docs to refuse something.** Restate the rule as what it prevents, and check that the thing in front of you does that.
- **…ship a ranking, a sort or a form control.** Look at it rendered, with real data, before you believe it.
- **…name a model's licence.** Follow its training line down to the base model, and record the strictest licence on the way ([A voice's licence](#a-voices-licence-is-also-its-base-voices-added-2026-12-22)).
- **…pair a new source with a field the card already has.** Compare the two before trusting either ([A numbered recording](#a-numbered-recording-is-another-pronunciation-not-another-take-added-2026-12-22)).
- **…trust two lists because they stand side by side.** Measure the thing itself wherever the two could differ ([Two lists](#two-lists-side-by-side-are-not-a-pairing-until-one-is-measured-added-2026-12-25)).
- **…take an account's files for one person's voice.** Read what the page writes beside each file, and measure the voice as well as the word ([A speaker's account](#a-speakers-account-is-not-one-voice-added-2026-12-25)).
- **…promise how long a download takes.** Ask for a few dozen files first and see where the service stops ([A ration](#a-services-limit-can-be-a-ration-not-a-pace-added-2026-12-22)).
- **…generate content in bulk.** Spot-check before writing, and check the count that must not move ([Class 6](#class-6--generated-content-unspot-checked)).
- **…state a grammar rule as absolute.** Find the sentence the rule would mark wrong.
- **…write English prose about German.** Say "the masculine article", never a bare `der`, and check the guard before obeying it.
- **…rename a design token.** Check what the framework generates from its name, and grep the built output to prove the rename landed.
- **…build a CSS variable name at runtime.** Don't: Tailwind v4 drops a variable it never sees spelled out. Use a literal map (`LEVEL_INK`, `markColor`).
- **…animate anything that content depends on.** An entrance that doesn't run must not leave the thing invisible or mis-sized (DESIGN §7).
- **…trust a DOM measurement of the thing you changed.** Screenshot it: measuring one element cannot see what it did to its siblings.
- **…write a check from the obvious rule.** Measure the obvious version first, then narrow it until the hits are real.
- **…ship a fix for "the most likely cause".** Instrument first. A diagnostic that narrows the search beats a fix for the likeliest cause.
- **…assume a hang is the device's fault.** When a library hangs rather than errors, suspect the build you are loading, not the runtime.
- **…believe a sweep that returns zero.** Assert the instrument first. A check whose subject list is empty must abort, not pass.
- **…call something blocked on state you don't have.** Check whether the state is just storage, and seed every tier.
- **…attribute an overflow to layout.** If it is the same number of pixels at every viewport width, it is a constant in the CSS.
- **…remove a feature.** Grep its name in props, copy and comments, retake every picture of the app, and grep `CLAUDE.md`, the skills and the rules ([A removed feature leaves its pictures and its doors](#a-removed-feature-leaves-its-pictures-and-its-doors-added-2026-11-26); [A skill outlives the feature it documents](#a-skill-outlives-the-feature-it-documents-added-2026-12-12)).
- **…show a result with a part unmarked.** It is a floor, not a verdict ([A floor drawn as a verdict](#a-floor-drawn-as-a-verdict-added-2026-11-26)).

---

## The checklist's reasons

*The checklist as it stood until 2026-12-12, kept word for word: each line above, with the
story that earned it.*

**…report a visual or interaction defect.** Check it on the iPhone simulator, not the
browser pane: the pane runs hidden (no IntersectionObserver, no rAF) and has neither a
status bar nor a browser toolbar. Four false findings in one session came from this.

**…judge a stateful flow on the dev server.** Don't edit source while it is open: a hot
reload remounts it, and a session's counters restart from zero mid-run (see *A hot
reload is a remount*).

**…deploy to production.** Read what is live first (`vercel inspect <prod-url> --logs`
or `curl <site>/version.json`) and confirm your tree contains it. On 2026-09-24 a stale
`main` was deployed over two weeks of newer work (see *The tree you were handed*).

**…add a `localStorage` or IndexedDB key.** Ask whether a learner would miss it after a
restore; if so it goes in `SETTING_KEYS` *and* `store-backup.test.ts`. `lexi.userwords.v1`
— every class-pack word — was missing from every backup until 2026-09-24.

**…land a corpus batch.** Commit only on a `corpus:validate` PASS, and make the thing
that checks say so when it fails. Then run `corpus:freq` and `npm test`: ranks and
several tests are derived from the corpus and go stale without a sound (see *Ten
thousand cards*). And run `corpus:ownership`: the gate checks a new card's own
examples, never what it takes from everyone else's (see *A new card can steal its
neighbour's forms*).

**…write a regex over German text.** No `\b`: it treats *ä ö ü ß* as boundaries. Anchor
at a word start with `(?<!\p{L})` and the `u` flag, and never compile data into a pattern.

**…widen a shared predicate.** Grep its callers first and ask whether they are asking
the same question. `eligibleModes` served both the practice sheet and the session
builder, and widening it for one flooded the other.

**…write a finding down.** Commit the instrument that produced it, in the same pass. A
number nobody can re-derive is a number that expires: 17 probes were written on
2026-08-25 and none committed, and four backlog items were found already done that day
because re-measuring meant rewriting the probe first. *(And when the numbers were finally
made re-derivable, one of them disagreed with itself — the participle check excluded every
reflexive verb — so the instrument is also how you find out the finding was wrong.)*

**…state a number.** Get it from a script or a query, this session. Do not carry a
number forward from a doc. *(Four counts in the README were stale by up to 6×. A count
carried through a conversation summary is a number from a doc: see* A summary is a doc*.)*

**…write up an open question, or close an item that opened as a complaint.** Measure the
premise first, and re-run the *complaint* rather than the done-when. Three of six Track E
premises were false when read; the first session's "twenty verbs" had become seven
function words because the fix worked.

**…sort, filter or score on a field.** Measure that field's coverage **on the population
you are sorting**, not overall. `freq.json` covered 29% of the corpus and 7.4% of A1,
and nulls-sort-last turned the hole into a confident wrong order with no error anywhere.

**…start a timer around a browser API that can prompt.** Start it on the API's own
*started* event, not on the call. iOS puts two permission dialogs between `start()` and
the microphone opening, and a twelve-word game was on word 8 before the learner had
agreed to play.

**…trust a check that fires on thousands of rows.** Assume the check is wrong first.
Hand-verify three hits before you believe the count. *(Twice this has been a bug in the
check.)*

**…sweep routes, files or surfaces.** Enumerate the list from the router, not from
memory. A sweep is only as wide as its route list. *(The touch-target sweep covered six
hash routes and reported the app clean; Decks, Profile, Exam, Print, Placement and Read
were never visited, and four carried real defects.)*

**…write a check, guard or index that enumerates its cases.** Count the cases in the
data first, then write the list. Three separate bugs this month were an *incomplete
enumeration*, not faulty logic. *(Plural notations: the corpus writes six, the code
knew one. Entrance guard: three animations, the list named two. Gender audit: learned
three notations one failure at a time.)*

**…finish a pass that drives something to zero.** Write the check that keeps it there, in
the same commit. Then prove the check fires — inject the defect and watch it fail — before
trusting the PASS. *(`corpus:validate` passed on a duplicate for as long as the invariant
lived only in a CHANGELOG sentence.)* **Inject into a copy, not into the shipped file.**
Injecting two defects into `vocab.json` and reverting with `git checkout` also reverted
the session's own 25 fixes, because the last commit is not the last state. The batches
replayed byte-identically — which is what `fix-authored`'s expect-guard is for — so it
cost nothing this time, and it will not cost nothing the day the fix was made by hand.

**…revert a data file to undo something.** `git checkout` reverts to the last *commit*,
not to the last *good state*. In a session that has already written to the file, undo
with the tool that wrote it or with a saved copy.

**…look a term up in a corpus with known duplicates.** Ask "does a row matching X
exist?", never "what does the map say X is?" — a first-wins/last-wins `Map` silently
picks one of the copies.

**…move, rename, relevel or merge a card.** It is a schedule migration. Ship `ID_MAP`
entries or you silently re-point a learner's FSRS state. **Four** files hold a card id —
`vocab.json`, `provenance.json`, `freq.json` and `idmap.ts` — and this line said three
until `freq.json` was found holding 47 dead ones.

**…claim a fact about the product in a doc.** Check it against `src/` at that moment.

**…review the running product.** Get the build from the deployment, not from the
checkout you were handed. `curl <site>/version.json` and match `builtAt` against
`git log --format='%h %cI %s'` before you open a single screen. *(A whole persona
pass — twelve routes, thirty screenshots, twenty-nine findings — was run against a
checkout nine days and one whole IA behind production. The app under test had four
tabs the live app does not have and was missing the surface the live app opens on.)*

**…cite a rule in this repo's docs to refuse something.** Restate the rule as *what
it prevents*, and check the thing in front of you actually does that. A rule you can
only quote, not restate, has stopped being a rule. *(DESIGN §1's ban on pastiche was
quoted to refuse taking any craft from a well-made reference app — including three
changes that served identities Lexi already claimed and measured better than what
shipped.)*

**…ship a ranking, a sort or a form control.** Look at it rendered, with real data, before
you believe it. A ranking is a claim about output, and reading the comparator proves
nothing about what comes out of it. *(A lexicon search ranked exact matches first and put
`das Haus` fourth for "haus" — `term` carries the article, so no noun could ever be an
exact or a prefix hit. The code read correctly. The screen did not.)*
Docs age against a codebase that moves weekly.

**…generate content in bulk.** A generator bug is four hundred bad items. Spot-check
before writing. **And check the count that must *not* move**: 67 definitions were added
and the flagged-definition total stayed at 1,213, which is what proves the new content
did not become the next batch's defect.

**…state a grammar rule as absolute.** Find the sentence the rule would mark wrong.
A teaching rule that over-generalises does not merely omit a case — it hands the learner
a test they will fail a correct sentence with. *(The B2 Mittelfeld rule said an
Akkusativ noun stands behind the Angaben, flat; a definite one may stand in front.)*

**…write English prose about German.** Quoting a bare German article inside an English
definition makes `corpus:validate` read the whole field as German — correctly, by its
own rule. Say "the masculine article", never `der`. *(Three of the first 67 definitions
tripped this.)* **But check the guard before obeying it**: the same rule failed the
build on *"To die in an accident"*, because `die` is an English verb as well as a German
article and the rule's two-signal test was satisfied twice over by that one word. The
first instinct — reword around it — would have left the bug for every future author.

**…rename a design token.** Check whether a framework generates anything *from* its
name. `--color-amber` sat in Tailwind's `@theme`, which auto-generates `text-amber` and
`border-amber` — 273 usages that a token-only rename would have pointed at a variable
that no longer existed, with the typecheck and the build both green. **Grep the built
output, not the source, to prove a rename landed.**

**…build a CSS variable name at runtime.** Don't. Tailwind v4 writes a `@theme` variable
into the CSS only if its name appears, spelled out, somewhere it scans, so
`var(--color-${level})` resolves to nothing for any level the source never names in
full. Use a literal map (`LEVEL_INK`, `markColor`) and read the computed style. *(The
B1 cover printed black, with typecheck and build green.)*

**…animate anything that content depends on.** An entrance that doesn't run leaves the
thing invisible or mis-sized. See DESIGN §7.

**…trust a DOM measurement of the thing you changed.** Screenshot it. A hint measured
"unclipped" while the screenshot showed "Hold to stu…" — flexbox had shrunk the *button
beside it* instead, wrapping it to two lines. Measuring one element cannot see what it
did to its siblings.

**…write a check from the obvious rule.** Measure the obvious one first, then narrow
until the hits are real. "A sector that disagrees with the part of speech" fired on 65
cards and ~64 were correct; narrowed to *nouns in the four sectors reserved for other
parts of speech* it found exactly the two defects. The wide version would have been a
warning nobody could ever clear.

**…ship a fix for "the most likely cause".** Instrument first. The HD voice was
diagnosed as an iOS audio-gesture problem — plausible, documented, and wrong. The
thing that actually found it was the *timeout* added to make the failure legible: it
turned an eternal spinner into "downloaded but could not play", which pointed at
synthesis rather than the network. **A diagnostic that narrows the search beats a fix
for the likeliest cause**, because a wrong fix also closes the ticket.

**…assume a hang is the device's fault.** A dependency that throws inside a promise
nobody rejects hangs forever and looks like slowness. The HD voice had never worked on
any hardware: esm.sh served the package through a Node shim whose `fs.readFile`
throws. Same version from jsDelivr returned audio in 2.5s. **When a library hangs
rather than errors, suspect the build you are loading, not the runtime you are on.**

**…believe a sweep that returns zero.** Assert the instrument first. A clip sweep
reported *zero clips on all ten routes* because `innerWidth` was 0 in a backgrounded
pane — every rect collapsed and the minimum-size filter discarded every element before
it was tested. **A check whose subject list is empty passes silently**; make it abort
instead. Same shape as the frozen `document.timeline` below.

**…call something blocked on state you don't have.** Check whether the state is just
storage first. Today's goal line was recorded as unverifiable without "a seeded
multi-day store"; it is three localStorage keys and one IndexedDB write. *(And when you
seed, seed every tier: visits are mirrored to IDB and rehydrated over localStorage at
boot, so the localStorage-only seed looked applied and vanished on reload.)*

**…attribute an overflow to layout.** `scrollWidth > clientWidth` also fires on
deliberate negative margins (`-mx-2` for optical alignment) and on decorative
overflowing pseudo-elements. If the overflow is *the same number of pixels at every
viewport width*, it is a constant in the CSS, not a layout failure.

**…remove a feature.** Grep its name in props, copy and comments, not only in imports,
and retake every picture of the app (`npm run screens`, `npm run og:image`, `npm run
og:gans`). On 2026-11-26 the install sheet still showed a speaker button a month after
the sound went (see *A removed feature leaves its pictures and its doors*).

**…show a result with a part unmarked.** It is a floor, not a verdict: no pass or fail
colour, no bar for the missing part, and the stored sitting says it was provisional
(see *A floor drawn as a verdict*).

---

## Class 1 — guessing a number instead of measuring it

**The rule: no number goes in a document that did not come from a script or a query run
that session. If you cannot measure it, say "roughly" and say why.**

| Believed | True | Where |
|---|---|---|
| The corpus is 7,394 cards; A1 965 · A2 1,802 · B1 2,728 | 6,581 cards; A1 1,161 · A2 1,391 · B1 2,278 — every figure in the README's headline block was stale after the dedupe pass | README, 2026-08-13 |
| 835 grammar exercises | 5,207 — `corpus:genex` had multiplied the bank 6× and no doc noticed | README, 2026-08-13 |
| 369 tests | 650 | README, 2026-08-13 |
| 291 sectors | 277 | README, 2026-08-13 |
| Today's grammar row: "444 exercises" | 571 | UX-PATHS H1, July 2026 |
| Various backlog counts | "The last four times a count was guessed here it was wrong by a third" | BACKLOG's own header |
| Session coach marks "eat 200px of 812"; the grade buttons start below the fold | The block is **79px**, and the buttons sat 56px clear at 375×812 and 71px clear at 402×874. Below the fold only on the iPhone SE (375×667), by **7px** | BACKLOG #32, 2026-08-16 |
| Mobile Progress "spends ~200px on chrome before any map" | The header alone was 200px and the first tile did not appear until **465px of 812** — the estimate was of the wrong quantity, and low | BACKLOG #30, 2026-08-16 |
| The HD voice "downloads once (~25 MB)" | **74.6 MB** on the wire the first time: the Thorsten model alone is 63.2 MB from Hugging Face, plus 9.3 MB of phonemizer data and 1.8 MB of ONNX runtime. Walk mode's English voice is another 63.5 MB. `useHdVoice`'s five-minute download timeout was sized for the 25 | Settings, VoiceOffer, `tts.ts`; measured with `node scripts/costs.ts --live`, 2026-09-26 |
| The tutor: "a day's reading and writing costs cents" | Never measured — `ai.ts` does not read `usage`, and the cost depends on the model the learner picks. A money claim about the learner's own card | AiSettings, 2026-09-26 |
| A daily learner re-downloads `cards.json` on every corpus commit: 28 in 30 days, so up to ~12 MB a month, and Vercel Hobby's 100 GB covers ~3,000–8,000 daily learners | A learner re-downloads once per deploy, not per commit, and those commits fell on **4 days**. Modelled: **5.1 MB** per daily learner per month, and the Hobby transfer covers **~19,500**. The count was of commits when the unit is days — right instrument, wrong unit | Finance panel review, 2026-09-25; corrected by `scripts/costs.ts`, 2026-09-26 |

**Why this class is worse than it looks.** Stale numbers do not fail loudly; they
quietly corrode trust in every *other* number on the screen, including the honest ones
that are the product's whole competitive claim.

**The strongest form, 2026-08-16: an audit's findings decay, and a whole section can
decay together.** Atlas pass 2's three headline composition findings were re-measured
before any was built. *Six cards 40–60% empty* was six of nine cards using 95–98% of
their width. *The desk letterboxed at ~800px* was a 640px column on a surface carrying
no chrome at all, which is what the design doc actually asks for. *The card should
become a lexicon entry* was already shipped, front and back, and never struck. **Three
for three, and a day of redesign was queued against them.** Re-measure a finding
immediately before building it, not when it is written — the codebase moves weekly and
the finding does not.

**The corollary, learned 2026-08-16: a guessed number is wrong in *both* directions,
so it cannot be used to rank.** Two P1s were carried side by side as "~200px" each. On
measurement one was 79px and marginal, the other was 200px of header on top of a
465px-deep first tile and the worst thing about the surface. Same written size, an
order of magnitude apart in value. **Measure before you rank, not just before you
report** — and re-measure a finding before fixing it, because fixing the wrong one
costs a day and closes the ticket.

### 2026-12-21 — the feed's picture was sized by a reserve I guessed, and the SE got a smudge

The feed slot gives its Heftskizze the viewport's height less what the word needs,
`min(260px, (100dvh − 520px) × 1.2)`, and the 520 was an estimate, checked on a large
phone only. Safari on an iPhone SE is 549 px tall, so the picture came out 34 px wide
(28 px tall): a drawing reviewed at 96 px and up, shown as a smudge. Measured over 143
slots at 375 px wide, a word without its article line needs 329 px and a noun with it
362, inside bars of 56 and 74 px, so a noun needs 504 with the picture's gap, and the
520 keeps 16 px of air. The estimate was close; what was missing was a floor. A noun's
slot on the SE leaves 45 px of height, and no reserve would have made a picture there
worth seeing. The first wiring had also drawn the feed's picture 240 px wide rather than
260: a width given as a CSS expression can't be read by script, and the component had
fallen back to the board's width.

**Rule:** a picture that shares a screen with text is sized against measured heights on
the smallest phone, and it has a floor: below the size it was reviewed at, it is not
shown. The feed's is 96 px, so the SE in Safari shows none, and the entry and the card's
back still do. A size written as CSS travels with the pixel width to draw at (`px`).

---

### 2026-12-25 — "easy" was set at the recall a card comes due at, so it could not happen

*An easier one* looked for a review remembered at 0.9 or better. A review comes due when its
recall falls to 0.9, so nearly nothing in a session could reach it, and the unit test passed on
invented recalls. Reading the scheduler's own target showed it. It is 0.8 now, and a real
session was driven to four misses to see the button. **Before choosing a threshold, ask what
values the thing can have where the threshold is read.**

## Class 2 — the check was the bug

**The rule: a new check that fires on thousands of rows is a bug in the check until
three hits are hand-verified. Write the counter-example into the check's own header when
it turns out to be wrong.**

- **"Weather verbs are impersonal" is false about half of them.** *(2026-08-25.)*
  Gating generated exercises that pair a personal subject with a verb that cannot
  have one, I wrote the obvious list — `regnen, schneien, hageln, donnern, blitzen,
  dämmern, nieseln, tauen` — and it fired on **three items that were correct
  German**: «der Schnee taut», «ihre Augen blitzten», «der Zug donnerte über die
  Brücke», «der Morgen dämmert» are all ordinary. Only precipitation is genuinely
  subjectless. The narrowed set found the four real defects and nothing else.
  **Rule: a semantic class ("weather verbs", "modal verbs", "verbs of motion") is a
  label, not a test. Before putting one in a check, find the member that behaves
  differently — there is almost always one, and it is usually the second word you
  think of.** The same pass had already narrowed `OWN_KONJUNKTIV2` for the same
  reason: `werden` looks like it belongs, but «ihr würdet Ärzte werden» is fine,
  because there *werden* is the full verb and *würde* is the auxiliary.
- **The commonest form was the one carrying no information.** *(2026-08-25.)* Making a
  reflexive governed pattern require an agreeing pronoun, I indexed each verb form with the
  persons it can be and treated the Partizip II as "person unknown", merging it into the
  same set. The fix then changed nothing — because for every **weak** verb the participle
  is spelled exactly like the 3rd singular (*erinnert*, *gefragt*, *bedankt*), so the merge
  erased the agreement for the form that appears most. **Rule: when one lookup key can be
  reached by two derivations, check whether they collide on the *frequent* case before
  merging their metadata. A union is lossy exactly where it matters most.** The participle
  is tracked separately now, and only admits a match where an auxiliary makes that reading
  available.
- **The one batch I did not read was the one with the defect in it.** *(2026-08-25.)*
  Filling 471 noun plurals from de.wiktionary, I read every proposal in five batches and
  hand-caught four distinct instrument bugs — an en-dash proposed as a plural form, a
  page covering two genders donating «die Erben» to *das Erbe*, and two abstract nouns
  whose attested plural is a different word. Then, for two batches, I applied without
  reading. One of those contained **«die Schweiz» → «die Schweizen»**, which shipped.
  **Rule: the check that has caught something every time is the check you are most
  tempted to skip, because it feels like it has already done its job. A lookup is not a
  fact until somebody has read it — and "the last four were fine" is the argument that
  precedes every one of these.**
- **I characterised two bands from their first screen, and was wrong about both.**
  *(2026-08-25.)* Filing the 88 case hits I wrote "mostly ordinary German — a few are
  genuine drift"; reading all 86, **about half** were drift, and the blunt kind — `bieten`
  "to offer" illustrated «Ich bin kein **Bot**», `matt` "dull" with «auf der **Matte**».
  Filing the near-twin band I wrote that it held "the corpus's best deliberate minimal
  pairs"; reading it, the minimal pairs are a small minority and most of it is a du/ihr
  imperative swap. Both times the first screen was unrepresentative — the case band's top
  was colour adjectives and nominalised infinitives, which are exactly the benign half.
  **Rule: a band sorted by a score is not sorted by *kind*. Describing what is in it from
  the first screen is guessing with extra steps — read a sample from the middle and the
  end before you write the characterisation, and write "unread" if you have not.** The
  cost is not the wasted description: a band written down as benign does not get read
  again for weeks.
- **The same signal was decisive in one direction and worthless in the other.**
  *(2026-08-24.)* Hunting for examples that teach a *different word* than the card, I
  wrote one check over both halves of the idea: a **noun** whose example only matches
  through a lowercase token, and a **verb or adjective** whose example only matches
  through a capitalised one. One check, one report, **137 hits**. The noun half was
  49 hits and every one was a defect — `die Braut` illustrated with «Er braut Bier»,
  `der Schritt` with «Wer schritt ein?», `die Naht` with «Das Ende naht!». The other
  half was 88 hits and most were **ordinary German**: «beim Tanzen», «bei Rot», «im
  Wesentlichen» are nominalisations of the very word the card teaches. Had I reported
  137 as a class size the fix list would have been two-thirds noise, and the fix
  itself — rewriting «Beim Malen vergisst er die Zeit» — would have made cards worse.
  The asymmetry is not a tuning problem, it is the grammar: *a noun is always
  capitalised*, so lowercase **disproves** a noun; but capitalisation is available to
  every part of speech through nominalisation, so it **proves** nothing about a verb.
  **Rule: before generalising a signal to the mirror case, ask what makes it decisive
  in the first case. A rule with no exceptions in one direction usually has nothing to
  say in the other, and shipping both halves under one number buys the bad half the
  good half's credibility.** Only the noun half gates; the rest is left to the reading
  order in `corpus:sense`.
- **I measured an engine the app never runs.** *(2026-08-24.)* Reporting that
  `conjugate('auflösen')` builds **geauflöst** and that a shipped card prints it as the
  correct answer — twice, in a CHANGELOG entry and a 🔴 backlog item — I ran the
  conjugator from a bare `node` script. But `splitPrefix` only splits a verb whose
  **root** is known, and that root lexicon is *seeded from the corpus at boot*. Primed
  the way the app primes it, `auflösen` returns **aufgelöst**, because `lösen` is a card.
  One of the five reported instances was real. Worse, the same mistake made the *gate*
  look broken: `aushändigen` and `überreichen` do build nonsense, but come back
  `reliable: false`, and `canConjugate` is literally `conjugate(v).reliable` — so the
  drill never offered them and I held two good cards out of a batch for no reason.
  **Rule: before measuring a module, check what its callers do to it first. A pure
  function with a seeded table is not pure until the table is seeded — reproduce the
  app's boot path (`primeApp`, `registerWords`, `setKnownVerbs`) or state plainly that
  the number is from an unprimed engine.** The tell was there to be noticed: the very
  gate I was accusing of failing is one line long and reads `return conjugate(v).reliable`.
- **A prefix-shaped string is not a prefix.** *(2026-08-21.)* Hunting for verbs whose
  Partizip II comes out wrong, I keyed the check on the *spelling* of the German
  prefixes — `/^(ab|an|auf|aus|ein|teil|…)/` for separable, `/^(be|ge|ver|über|…)/` for
  inseparable — and got **29 hits**. Hand-checking the first dozen, nearly all were
  correct German: *gehen* → gegangen, *geben* → gegeben, *gewinnen* → gewonnen,
  *antworten* → geantwortet, *teilen* → geteilt, *beißen* → gebissen. `ge` is not a
  prefix in *gehen*; `an` is not a prefix in *antworten*; `teil` is not a prefix in
  *teilen*. The check was matching the start of a **stem** and calling it morphology.
  The five genuine failures (*auflösen* → «geauflöst», *gegenüberstellen*, *wohlfühlen*,
  *aushändigen*, *überreichen*) were found by hand and are recorded as instances, with
  matching correct **controls**, and deliberately **without a count** — because I have
  no instrument that can produce an honest one. **Rule: morphology is not string
  prefixes. If a check needs to know whether a substring is a morpheme, it needs a
  lexicon, not a regex — and if there is no lexicon, ship the hand-verified instances
  and say the class size is unknown rather than inventing a number for it.**
- **The measuring instrument moved when the thing measured did not.** *(2026-08-21.)*
  Expanding 208 shorthand plurals into full `die …` forms, `corpus:validate`'s reader
  probe reported the **adjective** rate falling 0.955 → 0.945 — for a change that touched
  no adjective card at all. Not a regression, and not noise: `sample()` is a full
  Fisher–Yates shuffle, so it draws `population − 1` values, and all three probe classes
  shared **one** seeded stream in order verb → noun → adjective. Growing the noun
  population by 208 consumed 208 extra draws and re-rolled which 200 adjectives were
  tested. Fixed by giving each class its own seed; verified by running the new probe
  against the old corpus and the new one and watching verb and adjective come out
  **bit-identical** while plural moved, which is the only number that should have.
  **Rule: before believing a delta, ask whether the instrument's sample is the same
  sample. A shared RNG stream couples measurements that look independent — and the
  dangerous direction is the other one, where a lucky re-roll hides a real regression.**
  Every probe delta recorded in CHANGELOG before this date shares that flaw.

- **The A1 coverage probe** reported "an A1 learner reaches 41% of core A1 vocabulary;
  Wohnen 1 of 13" — alarming enough to reorder BACKLOG. It built a `Map` by iterating
  the corpus, so for any term on more than one card it kept whichever copy came *last*.
  874 terms sat on more than one card. Measured properly — *does an A1 card exist for
  this word* — the real figure was **85%**. Every alarming row was a duplicate, not a
  gate. *(2026-08-11)*
- **Every 44px control measured 43.34px — and the browser was frozen.** *(2026-08-15.)*
  A touch-target sweep found the exact `.desk-in` signature (44 × .985) across the
  session, and `@keyframes cardin` genuinely does still scale where `deskin` was long
  ago reduced to a pure translate — a *motive*, which is the most dangerous thing to
  have when you are about to report a bug. It was an artifact: `document.timeline`
  advanced **0ms over 600ms** of real time in the automated browser, so every CSS
  animation sat on its `from` frame. The test that settled it was creating a **fresh
  probe element** and watching its clock stay at 0 too — the app cannot be blamed for
  an element it never rendered. **Before reporting a measurement taken during or after
  an animation, prove the timeline is running.** Same family as the contrast audit
  below, one layer deeper: there the measurement was mid-transition, here the
  transition never started.
- **`.tap-hit` "did not work" — I was probing the hidden face of the flip card.**
  *(2026-08-15, same sweep.)* Hit-testing the speaker halos returned `DIV.flip-face`
  at every edge, which reads as a shipped accessibility fix that does nothing. The
  card's back face is `rotateY(180deg)` with `backface-visibility: hidden`, so its
  buttons are correctly unhittable while it faces away. **When hit-testing a 3D-flipped
  surface, assert which face is live first** — the check must know about the geometry
  it is measuring through.
- **Contrast audit** reported six dark-theme failures including one at 1.0:1. Every one
  was an artifact of toggling `.dark` at runtime and measuring mid-transition, or of
  measuring the off-screen sidebar. Re-measured after settling: **zero**. *(2026-08-05)*
- **Two of `corpus:audit`'s own checks** were tried and removed for firing on thousands
  of correct rows. The removals are documented at the top of `scripts/corpus/audit.ts`
  so they are not re-added.
- **An automated gender check firing on nominalised adjectives.** *(2026-08-13.)* A
  wiktionary gender probe over B2+ nouns reported 2 disagreements in 90. Hand-verified:
  **one was real** (*die Babyboomer*, wiktionary says *der*) and **one was the check
  being wrong** — *der Einzelne* is a nominalised adjective and takes all three genders
  (*der/die Einzelne*), which wiktionary documents under the feminine headword. Any
  gender audit must exclude adjectival nouns — *der Bekannte*, *die Angestellte*, *der
  Deutsche* — the same way `caseSafe` already excludes n-Deklination masculines. Two
  hits, one false, exactly as this class predicts.
- **One source, never re-examined.** *(2026-08-15.)* Every fact-check in this pipeline
  asked de.wiktionary because the first one did, and no later pass asked whether that
  was the best source *or whether it was being used fully*. Both were wrong: wiktionary
  has `Flexion:` pages carrying the complete verb paradigm, while the pipeline read only
  the summary box — so 102 verbs shipped with rule-derived person forms that the same
  site states outright. Checking against the fuller page found **two invented rules and
  one real split error** in 101 verbs. **A source is a decision, and an inherited
  decision is still one you own — ask what else it offers, and what else exists.**

- **The matcher indexed `"¨-e"` as a word.** *(2026-08-15.)* `buildMatcher` added
  `stripArticle(w.plural)` to its index verbatim, which is correct for the 2,766 cards
  writing `die Namen` and garbage for the other 390: a card reading `¨-e` contributed
  the literal key `"¨-e"`, one reading `nur Singular` contributed `"nur singular"`, and
  the form a reader actually meets — `Vorschläge` — was never indexed at all. It went
  unnoticed because the junk keys are unreachable rather than wrong: nothing ever
  *resolves* to them, so the failure is silent under-reporting. **A field written in
  more than one notation cannot be used raw, and the way to find out how many
  notations exist is to count them, not to read the type.** Same root cause as the
  gender audit two days earlier, in a different file.

- **The same gender check, wrong four more ways at A1.** *(2026-08-14.)* Pointed at the
  2,742 A1–B1 nouns it flagged **10% of A1** — against 0.5% at B2+. A twenty-fold jump
  on the *best*-curated words in the corpus is not a finding, and all four causes were
  the check: three plural notations it had never seen (`nur Singular`, `nur Plural`,
  `—`), the umlaut notation (`¨-e` against „Röcke“), a gender comparison against the
  singular of a plural-taught card (`die Lebensmittel` carries the *plural* article),
  and a comparison against only the **first** of several attested plurals (`Picknicke`
  *and* `Picknicks`). Corrected: 0.4%, and eight genders genuinely wrong. Two further
  rules fall out of it:
  - **Count the notations before comparing against them.** The file's header said the
    corpus wrote plurals "two ways". It writes them **six**. Every one of the four bugs
    was a variant nobody had enumerated — and one enumeration query would have found
    all of them.
  - **When a check has two halves, the allowance one half needs, the other usually
    needs too.** The gender half had handled `der/das Teil` — a word with two right
    answers — since the day it was written. The plural half compared against a single
    value for just as long, and `der Balkon` has two plurals for exactly the same
    reason.
- **Mining verb government from example sentences.** *(2026-08-13, caught before
  anything was written.)* The backlog and the pedagogic critique both proposed deriving
  `warten auf + A` from the corpus's 16,000 examples — "derivable for a large share via
  the matcher". Probed first: it fires on **238 verbs (20%)** and roughly **one in
  twelve is real**. German sentences are full of prepositional phrases that have nothing
  to do with the verb — *gehen nach* ("nach Hause"), *trinken bei* ("bei der Hitze"),
  *heißen auf* ("auf Deutsch"), *verstehen bei* ("bei dem Lärm"). A mined field would
  have attached wrong grammar to hundreds of cards and a drill on it would teach
  *"trinken bei"*. **The estimate in the backlog was wrong, and the only thing that
  showed it was measuring 12 samples by hand before writing the script.**
- **A coverage check normalised one side and not the other.** *(2026-08-20.)* Checking a
  B2 textbook page's vocabulary against the corpus, the probe stripped the article *and*
  the reflexive `sich` from each **candidate**, but keyed the **corpus** on `term` with
  only the article stripped. So `sich verlieben` became `verlieben`, found nothing, and
  was reported missing — along with `sich kümmern`, `sich einleben` and
  `sich verabschieden`, all four of which the corpus has held all along. Four of
  fourteen "gaps" were the probe's own asymmetry. **Rule: a normalisation applied to the
  query must be applied to the index, in the same function. If the two sides are
  normalised in two places, they will drift.**
- **A probe called a correct answer a regression.** *(2026-08-20.)* After teaching the
  matcher to resolve `verzichten auf + A`, the control class dropped by five and it was
  read as a regression to be undone. It was not. The corpus holds *both* a plain
  `verzichten` card and the pattern card, and the plain card's own example —
  «Aus Umweltgründen verzichtet sie **auf** Fleisch» — is a pattern sentence. The token
  now resolves to the more specific card, which is right. The probe asked *"does this
  card resolve in its own example?"* and scored every other answer as a miss, including
  the better one. **Rule: when a change makes a token resolve elsewhere, print where it
  went before calling it a regression.** A count of misses cannot tell a wrong answer
  from a better one, and the fix for the two looks opposite.
- **My own exemption hid the two findings my own check had just made.** *(2026-08-26.)*
  `corpus:lessons` lints for teaching rules phrased as absolutes with no stated limit —
  the check that exists because class 6's *Mittelfeld* rule shipped flat and wrong. It
  fired on three points. I looked at one, judged it a false positive, and wrote an
  `EXEMPT` entry **keyed on the point**. The point had five sections. Two of the other
  four were real:
  - *"a stem ending in -d/-t **cannot** be said without an -e"* — spoken German says
    «Wart mal!» constantly and hears nothing wrong with it.
  - *"e→i verbs **never** take the -e"* — «siehe oben» is standard written German.
  Both are exactly the failure the check was built to catch, both were caught, and both
  were then silenced by a line I wrote to quiet a different one.
  **Rule: an exemption must be as narrow as the thing it excuses.** A waiver keyed on a
  container waives everything the container holds, including the parts you never read.
  This is LESSONS' own *a guard that enumerates its subjects is only as strong as the
  enumeration* — arriving from the other direction, as an over-broad exclusion rather
  than an under-broad inclusion, and it is the more dangerous of the two because the
  output goes green.
  *Also worth keeping:* the exemption's stated reason was itself wrong. I justified it
  as "carries its own limit on the du-form" — which described a section that was not
  either of the two being waived. **A reason that does not name the specific claim it
  excuses is not a reason.**

- **A design rule was quoted past its scope, to refuse good work.** *(2026-08-26.)*
  Handed a folder of screenshots of a well-made vocabulary app and asked to reorganise
  around it, I took the IA lessons and then wrote: *"I took none of its aesthetic — the
  Atlas identity stands, and DESIGN.md §1 forbids borrowing a look from another domain
  twice."* The user's correction — *"you should take from its aesthetic and design.md
  should be flexible to better ideas"* — was right on both halves.
  **What §1 actually says** is that the risk is *pastiche*, and the defence is to take
  "the *principles* … not a 1972 costume". It forbids wearing another identity. It says
  nothing about learning how someone else solved a problem. I had compressed a rule
  about *costumes* into a rule about *sources*, and then used it to decline work.
  **The tell I should have caught:** the same document's first paragraph says "nothing
  here is settled by seniority; the useful version of this document is one you can
  argue with." I was quoting a living doc as if it were a spec, in a repo whose whole
  documentation culture is built on the opposite.
  **What it cost:** three changes that were sitting there. The light ground was a cool
  grey-blue while §1 claimed *the printed lexicon* as a founding tradition; page titles
  were system sans on an app that ships a variable display serif; and `GROUP_EMBLEM`
  was keyed on the 15 fine corpus groups while the app displays 9 coarse ones, so every
  emblem in the browse index silently fell through to the same star. None of those are
  borrowed — they are things Lexi already claimed and had not done. It took an outside
  reference to *see* them, which is what an outside reference is for.
  **Rule: a repo rule is a claim about what goes wrong. Before citing one, say the
  failure out loud and check the work in front of you produces it.** If you cannot
  restate the rule as its failure mode, you are quoting a habit.
  *Corollary, and the reason this cost nothing in the end:* every one of the three was
  then required to survive measurement, and one did not — the first warm `panel2` put
  accent contrast at 4.49, under AA. **Being open to an outside idea is not the same as
  accepting it; it is agreeing to test it.**

- **My own fix was wrong in kind, and the second measurement caught it.** *(2026-08-26.)*
  Having found that fourteen verbs generated impossible participles, I added the missing
  separable prefixes — including **`rad`**, for `radfahren`. It made the verb drillable
  and produced «ich fahre rad»: lower case, because the generator treats a prefix as a
  particle. *Rad* is a **noun**. `kennen` and `wahr` genuinely fuse into one word; a noun
  object never does, and post-1996 the verb is «Rad fahren», two words, capital included.
  **Rule: after fixing a class, print what the fix now produces for every member.** The
  first check asked "is the participle impossible?" and `radgefahren` is not impossible,
  only wrong — a question one step narrower than the defect.
  *And it kept going.* Removing `rad` restored the original bug for that one card, so the
  real fault was never the prefix list: the **card** carried a pre-reform spelling.
  Re-carding it to «Rad fahren» then failed `corpus:validate` — because
  `voc:A1:Rad fahren` **already existed**. A duplicate had been sitting in the corpus
  under two spellings of one verb, invisible to a merge tool that matches on term
  equality. Correcting the spelling is what made it visible, and `corpus:dupes` merged it
  on the next run. **Three defects in one thread, and each was only reachable by fixing
  the one in front of it.**

- **The module was stateful and my probe never configured it.** *(2026-08-26.)*
  Scanning every corpus verb through `conjugate()` for participles that cannot exist
  (`ge` + a separable prefix + stem) returned **sixteen**. Two of them —
  `mitteilen → gemitteilt`, `zustimmen → gezustimmt` — were the probe, not the code.
  `conjugate` splits a prefix only when the remainder is a verb it *knows*, and what it
  knows is `SEED_ROOTS` until `setKnownVerbs()` hands it the corpus at boot. The app
  makes that call. My script did not, so the module answered as a stranger to its own
  vocabulary.
  **Rule: before measuring a module, do what the app does to it first.** A pure function
  can be called cold; one with an init step reports on a configuration nobody ships.
  *What saved the number:* the same test then failed on `zusammen → gezusammt` — the
  fixture was feeding a bare prefix in as a verb — and re-measuring properly, before and
  after, gave **14 → 0**. Fourteen of the sixteen were real. The correction cost nothing
  because it happened before the finding was written down anywhere but a terminal.

- **A test passed for a reason unrelated to what it claimed to test.** *(2026-08-26.)*
  `route.ts` rejoins the tail of a hash (`parts.slice(2).join('/')`) instead of taking
  `parts[2]`, so a sector name containing a slash survives. I wrote a test for it,
  asserted the right name, watched it go green — and then, following this file's own
  "inject the defect and watch it fail" rule, swapped the rejoin for `parts[2]` and
  **the suite stayed green**. The test used `%2F`. `split('/')` does not split on an
  encoded slash, so `parts[2]` already held the whole name and the rejoin was never
  reached. The case the rejoin actually defends is an **unencoded** slash — a hand-typed
  URL, or a link written before `encodeURIComponent` was applied — which the test now
  uses, and which does fail under the mutation.
  **Rule: when a test covers an escaping, encoding or splitting rule, write the input in
  the form that exercises the rule, not the form the app happens to emit.** The app's own
  output is already canonical, so a test built from it can only ever prove the
  round-trip.
  *The general version, and the reason this entry is here rather than in a commit
  message:* the mutation check is not a formality you perform on tests you already
  trust. It is the only thing that distinguishes a test from a test-shaped assertion,
  and it caught this one on the first try.


### 2026-12-16 — the blind-test scorer failed a pair the tester got right

**What was believed.** `namesAny` matches the accepted terms as whole words, so a reply
that names one card cannot also name another.

**What was true.** The pair tester answered *"bread roll (das Brötchen)"* for the roll and
*"bread (das Brot)"* for the loaf: right on both counts. The scorer still failed the pair,
because *bread roll* contains *bread* as a whole word, so the first reply "named" das Brot
too. The single test had the same leak from the other side: a picture of das Brot named
*bread roll* would have passed, though the tester had read it as the other card.

**The rule: a whole-word match is not a meaning match. A term counts only where no longer
term of another card covers the same words.** `scripts/heft/qa.ts` now drops a match that
a longer match of the other word (in a pair) or of any other card's `en` (in a single)
contains, and `qa.test.ts` holds both cases.

The same day it failed *frühstücken* beside *das Frühstück* for the same kind of reason. The
tester answered *"to have breakfast (frühstücken)"*, right again, but the scorer lets a term
take an inflection (*-en*, *-s*, *-ed*), so *frühstücken* also matched *Frühstück* + *-en*.
The verb's own term matched the same letters, so neither match was the longer one and the
noun won by default. **Where two terms match the same letters, the term that needed no
ending is the one named.** A match now counts as covered when another card's term covers it
and is either longer or spelled out in full, so the infinitive belongs to the verb. And
where both words of a pair share a gloss (*der Schrank* is also a wardrobe), only the terms
they don't share can tell them apart, so a shared term counts for neither.

### 2026-12-20 — pair partners shared a singles batch whenever the round was small

`blind.ts` promises that the two words of a confusable pair never share a singles batch,
so that no tester names one picture by ruling out the other. It counted the batches
first, from the number of singles alone, and put a word whose partners filled every
batch into the smallest one anyway. A round of nine singles or fewer has one batch, so
every pair in it was shown together: a script found eight batches like that, seven of
them already answered (der Computer and der Laptop, das Handy and das Telefon, das
Wetter and der Schnee, der Schnee and der Winter, der Frühling and der Sommer, der Junge
and das Mädchen, der Reiseführer and der Tourist), some perhaps paired only later.

**Rule:** a word that no batch can take opens a new batch. The words those seven batches
showed together are tested again as singles, apart, and both tries stay in the log.

### 2026-12-20 — a layer that was one straight line drew nothing

The till's screen stood on a post, and the post was the only shape in its ink layer: a
vertical line. The picture validated and rendered without it. The renderer runs every
layer through a filter whose region is the layer's own box plus 4%, and a vertical
line's box has no width, so the region was empty and the filter drew nothing. The
validator checked every shape against the board but never a layer's box.

**Rule:** the validator now refuses a layer whose box has no width or no height. A lone
straight line joins a layer that has other shapes in it.

### 2026-12-20 — I accepted the agent noun the rule says to refuse

The health chunk's accepted answers listed *smoker* for rauchen and *dreamer* for
träumen, and *sick person* for krank, two weeks of practice after the rule above said
that an agent noun goes under `not`. Der Raucher and der/die Kranke are cards of their
own. A tester then named the smoking figure "smoker", and the answer passed.

**Rule:** before a chunk's first test, read each verb's and adjective's accepted list
for a person noun. The fix came after the answer, so it only ever tightens: rauchen's
"smoker" now fails, and rauchen is redrawn.

### 2026-12-20 — the scorer passed a pair the tester said it guessed

The pair tester put der Junge and der Mann the right way round and called it a guess:
"the two are otherwise very similar". The scorer read only which picture each answer
named, so the guess counted as told apart. A right guess is a coin that landed well: a
learner who sees both pictures would have the same even chance.

**Rule:** a pair is told apart only when the tester is at least fairly sure. A guess
fails the pair, whichever way it falls.

### 2026-12-20 — the byte cap was set before any picture had two people

The Heftskizze validator capped a picture at 4096 bytes, a size taken from the pilot's
pictures, each with at most one figure. One grown-up from the kit's `person()` measures
1842 bytes and a child 2318, so the cap forbade the pictures the guide itself asks for:
a mother holding her baby, a father carrying his child, a family hand in hand. The
people chunk failed the validator on every picture with two figures.

**Rule:** size a cap on the largest picture the rules require, measured, not on the
pictures drawn so far. The cap is now 8192 bytes. The level budget in
`scripts/budget.ts` still bounds the whole file, and the node cap still bounds the
picture.

### 2026-12-20 — a pair tester swapped its own labels, and an ending made a person a verb

**What was believed.** A failed pair means one of its two drawings is ambiguous, so
one of them gets redrawn.

**What was true.** For *das Auto* and *fahren* the tester labelled picture A "to drive"
and B "car", but its reason ("a driver at the wheel, speed lines") described B, and the
file hashes confirmed A was the parked car. The drawings were fine. The slip was in the
label. **Rule: when a pair tester's reason contradicts its answer, retest the pair
unchanged (`blind.ts --retest`) and keep both tries in the log.** Redrawing would have
changed two drawings that read correctly. The retest told them apart, "sure".

The same day, a reading of the scorer found it would pass *reisen* on the answer
*traveler*. A term may take an ending, and *-er* is one (German *kleiner*, English
*warmer*), so *travel + er* matched. The rival that should catch it, der/die Reisende,
spells *traveller*, and the US spelling escapes. Any agent noun that is not a card of its
own escapes the same way: *swimmer* for *schwimmen*, *runner* for *laufen*. **Rule: where
an accepted verb has an agent noun, list it under the entry's `not`, fixed before the
test like the rest.** `qa.ts` treats those terms as rivals, and `qa.test.ts` holds the
case.

### 2026-12-20 — a singles tester swapped two of its own keys

**What was believed.** A singles tester's reply is keyed by the file it describes, so
a wrong answer means the drawing read wrong.

**What was true.** In nature-1 round 1 the reply for the moon's file was "snow" (alt
"winter", "snowfall") and the reply for the snowy tree's file was "moon" (alt "night",
"crescent"). Each answer described the other picture, and the files were checked by eye:
the tester had swapped two keys. The moon read correctly, and the scorer failed it. **Rule:
when two answers in one batch each describe the other's picture, the tester swapped its
keys. Keep both tries in the log, take each answer as the reading of the picture it
describes, and retest an unchanged drawing in a later round.** It is the singles form of
the pair swap above, and the same check finds it: read the alternatives against the
picture before redrawing.

**It recurred the next round, and the cause is how the files are opened.** Round 2 of
nature-1 and round 1 of nature-2 had one more singles swap (the dog read "forest" and the
forest "dog") and two pair tests with A and B the wrong way round, whose reasons followed
the wrong binding. The testers took 7 to 16 seconds for 7 to 20 files, so they read in
parallel, not one file after another; in both singles swaps the slip fell on the last two
files of the batch. A reason cannot catch a binding slip, because the reason is written
about the wrong file too. **Rule: a tester opens one file at a time, in the order given, and writes its answer
for that file before it opens the next; a pair tester opens A, then B, one pair at a
time.** The slips are kept in the log and the drawings are tested again unchanged
(`blind.ts --again` for singles, `--retest` for pairs).

### 2026-12-20 — the gender gate failed the batch on a base rate of zero

**What was believed.** `gender.ts` compares the pencil predictor with "the base rate
(always guess the commonest article)", as its header says.

**What was true.** The code computed the base rate by leave-one-out as well: for each
noun, the majority article among the *other* nouns. With 181 nouns at der 65, die 66,
das 50, holding out a *die* noun leaves a tie (no guess) and holding out any other
leaves *die* (wrong), so the base rate came out 0/181. The pencils' 73/181 then showed a
"lift" of 40 points and failed the batch. Measured against the commonest article
(66/181), the lift is 4 points, under the gate. Leave-one-out is right for the pencil
predictor, which learns from the data. A constant guess learns nothing, and holding
out one noun only pushes it away from that noun's class. With near-balanced classes
that drives it to zero. **Rule: a baseline is the plain constant guess on the whole set.
Leave-one-out applies only to a predictor that learns.** `gender.ts` now uses the
commonest article's share, and `gender.test.ts` holds the near-tie.

### 2026-12-21 — an accepted answer was another drawn card, and no pair put the two side by side

*alt*'s accepted German listed *kaputt*, an A1 card with a drawing of its own, and a
tester named the old shoe "worn-out shoe (kaputt)". The answer passed on its English,
but the German said the two pictures could be taken for each other, and no pair test
had shown them together. A script over every accept file found the same gap for *die
Postkarte* (which accepts *Karte*) and for *der Lehrer* and *die Lehrerin* (each accepts
the other); its fifth hit, *Essen* for *die Lebensmittel*, was the script folding case,
since the noun is not the verb *essen*. The same retest named the full glass "wet
(nass)", another drawn card, though it had passed as "full" before.

Each became a pair, and three were told apart. The fourth, *der Lehrer* with *die
Lehrerin*, failed though the tester put each on the right picture: the scorer drops the
German two words share, and each had accepted the other's.

**Rule:** an accepted German word is never another drawn card's word: two drawn cards
are two pictures, and a pair test, not the accepted list, shows whether they are
confused. *kaputt*, *Karte*, *Lehrer* and *Lehrerin* came off the lists, and *voll* with
*nass* became a pair as well. `qa.test.ts` checks it, case and all.

### 2026-12-21 — a retest put a relation word among nouns, and the tester named the object

A retest round packed the redrawn pictures of seven chunks into one singles batch. *vor*
(a ball before a box) sat among a shoe, a notebook and a kiosk with no other relation
picture beside it, and the tester named the box; the old shoe, among nouns, was named
"shoe". Every other relation word and adjective in those chunks had passed beside
pictures of its own chunk, so the retest asked these two a harder question than their
first test asked the rest. The pair tests of the same drawings were told apart, sure.

**Rule:** a singles retest keeps a word among pictures of its own chunk, none of them
its partner, as its first test had it; `--again` adds them. Every try stays in the log.

### 2026-12-21 — a pair failed on the gloss I gave the tester

A pair tester is given both words with a gloss each and answers "<English> (<German>)",
echoing the labels it was given. For *einkaufen* the gloss was the card's own English,
"to shop, to buy groceries", and *groceries* is an accepted answer for its partner, *die
Lebensmittel*. The tester put each word on the right picture, "sure", and said why (a
person pushing a trolley; a still life of milk, bread and cheese), but its answer for
the trolley echoed the gloss, so the scorer found both words in it and failed the pair.
The English half of a pair answer is my own gloss coming back, so it can only be as
distinct as the glosses are. The German half is the word the tester chose, and two
cards never share one.

**Rule:** `toldApart` reads the German in the brackets first. When each answer names
one of the two words there, and not the same one, that decides the pair; only when the
German is missing or names neither does the English decide. `qa.test.ts` holds the case.

### 2026-12-21 — a tool written for A1 spelled the level into its options

`blind.ts --again` and `--retest` turned each bare word into `voc:A1:<word>`, and the
scratch script that writes the pair testers' sheets looked glosses up the same way. The
first A2 round, the four redrawn pictograms, came out of it with empty glosses on its
pair sheet, which I caught before sending it. An A2 word given to `--again` would have
matched no card and been left out of the round without a word.

**Rule:** a tool that takes a bare word resolves it against the cards it holds and
stops when it finds none or two. It never builds an id from a level it assumes.

### 2026-12-25 — I changed the scorer when the accept list was wrong

An A2 tester named *der Kellner* for the waitress, and *die Kellnerin*'s list accepted it.
I first taught the scorer to refuse a rival's name, and it began failing words the
testers had got right. The fault was in the list: each level draws words the level before
had accepted as synonyms (*Rad* for *das Fahrrad*, *Hof* for *der Bauernhof*, *zeichnen*
for *malen*). The change to the scorer went back out.

**Rule:** when an answer passes that should not, or the reverse, read the accept list
before the scorer. `qa.test.ts` now fails a list that names another drawn card, and
`gate.py take` prints the clash before the test, while the list may still change.

### 2026-12-25 — a new verb's gate test could pass because the page never loaded

A test of the authoring gate looked its verb up on de.wiktionary and expected a refusal.
Offline, the look-up failed, the gate refused, and the test was green for a reason it did
not name.

**Rule:** a test that expects *no* gives its subject every fact from a fixture, and
asserts the reason as well as the refusal. No unit test calls a network.

### 2026-12-25 — one Vitest flag without its partner reads as a broken suite

`--maxWorkers=2` alone, meant to be kind to a Mac other sessions share, crashes Vitest:
its default minimum is higher than the maximum asked for. Two agents reported a broken
suite before one read the message.

**Rule:** cap Vitest with `--minWorkers=1 --maxWorkers=2`, both.

### 2026-12-25 — five things a blind tester reads that the drawer did not mean

A mechanic bent over an engine was *to repair* and a hiker on a trail *to hike*; one
striped shirt was *shirt*; a map drawn as an object was *map* and never *route*; a
microphone near a shoulder was a tap on it. Each was drawn correctly. The tester names the
action before the person, the thing before its property, and whatever is largest.

**Rule:** ask of a sheet what the largest shape is and what the figure is doing, before
asking whether it is right. The A2 list is in PICTOGRAMS, H10.

### 2026-12-25 — a merge moved the wrong definition onto the right card

*der Klub* was merged into *der Club*, which had no definition, so the merge carried
Klub's over: a parliamentary group in Austria. The keeper would have been taught with a
sense its gloss and its examples do not have. The spelling that went had also stopped
being read in texts, because the card it lived on was gone.

**Rule:** a merge is read field by field like a new card, above all the fields the keeper
lacked. And the spelling that goes needs its readers, all of them: I gave it back to the
matcher and not to the search box, so *Klub*, *Disko* and *selbständig* found nothing
there until the last look. `OTHER_SPELLINGS` (`src/lib/spellings.ts`) now serves both.

### 2026-12-25 — I passed a merge on the tests I thought it touched

After the seven merges I ran `src/lib`, `src/data` and `scripts/corpus`, 3,348 tests, all
green, and called the lane verified. Six of the spellings that went had published word
pages (`/wort/klub`), and the test that no published page may 404 lives in `scripts/pages`.
The full suite on a clean clone found it.

**Rule:** a merged or renamed card moves its public address too. Add the old slug to
`scripts/pages/redirects.json` in the same commit as its `ID_MAP` entry, and pass a corpus
batch on the whole suite, never on the folders that look related.

### 2026-12-25 — three backlog examples were no longer true

*Schadenfreude* had become a card, a gate gap had been closed on 2026-12-12 without its
line being struck, and the sentence that proved a misreading read right. Each cost an
agent a search for a fault that was gone.

**Rule:** the first step of a backlog item is to reproduce its example on the tree in
hand. If it no longer fails, say so on the item before looking for one that does.

---

## Class 3 — a lookup over data with duplicates

**The rule: ask "does a row matching X exist?", never "what does the index say X is?"
until you have proved the index is unique.**

This is Class 2's most common single cause and earns its own entry because it recurred.
Duplicates were also shadowing each other in the *matcher's* first-wins index, so a
token resolved to whichever copy came first — often the one with no plural recorded.
Merging 874 duplicate groups improved matcher accuracy **with `matcher.ts` untouched**:
verb 0.75 → 0.97, plural 0.84 → 0.995, adjective 0.84 → 0.935. The measurement bug and
the product bug had the same root.

### 2026-11-21 — *der Tag* was "borrowed from English"

**Believed:** a Wiktionary entry keyed by word and part of speech is one word, so its
etymology can be joined to a card on those two fields (`corpus:transfer`'s first run).
**True:** *Tag* has two masculine noun entries: the inherited *der Tag, die Tage* and the
loan *der Tag, die Tags* (a tag). The join merged them, and *Tag, Tee, Bus, Post* came
out as English loans. The first six A1 examples showed it. Separately, one entry's
`cog|en` template named a Dutch word (*woning*), so a template's language code is not
proof of the language either.
**Rule:** join a dictionary entry to a card on every field that tells homographs apart.
For a noun that means the gender **and the plural**. Trust a cognate only when the
entry's own prose names it as English.

### 2026-11-21 — the transfer gate passed *Enkel · ankle* and *Schlager · hit*

**Believed:** with homographs separated by gender and plural, and English cognates
read from prose, the *hidden* class was ready to ship once its English word was common.
**True:** reading the 252 lines it would have shipped found five kinds of wrong line.
*der Enkel* (grandchild) still joined the obsolete *Enkel* (ankle): same gender, same
plural. *saugen · suck* came in as a borrowing because a `sl` template marks a
**semantic loan**, where only the sense was borrowed. *lesen · lease* is English in a
sense nobody knows it by (“to gather”), and *Robbe · rub* was only "compared".
*Muster · english*, *Kragen · for* and *U-Bahn · known* were prose that is not a
cognate statement at all. When I then added a resemblance gate, it let *Schlager · hit*
through, because it applied the g ↔ y pattern to an English word with no y.
**Rule:** before shipping a generated line, read every line a learner at A1–A2 would
see, not three. A pattern is evidence only where both sides of it are present.
Separate homographs by their senses as well as their headword lines.

---

## Class 4 — an id is a promise, and moving one breaks it silently

**The rule: any change to a card's identity — rename, relevel, merge, reorder — is a
schedule migration. Ship `ID_MAP` entries in the same commit. If ids are positional,
that is a latent version of this bug.**

- **Word ids embed the level** (`voc:B1:der Tisch`), so the Goethe A1 relevel of 162
  words shipped 162 `ID_MAP` entries — *plus nine existing entries re-pointed*, because
  they aimed at ids the pass had moved (`voc:A2:Oben` → `voc:A2:oben` → `voc:A1:oben`).
  Three files hold a card id and all three must migrate together.
- **Grammar exercise ids are positional** — `gex:<level>:<pointIndex>:<exerciseIndex>`,
  where the index is the point's array position. Inserting a point anywhere but the end,
  reordering two, or moving one between levels **silently re-points every subsequent
  learner schedule**. No error, no way to notice. It has never bitten only because the
  writer exclusively appends — load-bearing behaviour that reads like an implementation
  detail. **Still open** (BACKLOG).
- **A collision has two shapes, and only one of them has an id.** The day after the
  Visum duplicate, `die Stau` corrected to `der Stau` — which existed at **another
  level**, so the ids did not clash and the id guard added for Visum saw nothing.
  A rename must be checked against the invariant in *term* space as well as id space.
  *(Caught by `corpus:validate`'s new cross-level rule, one pass after it was written.)*
- **A rename can collide.** Correcting `die Visum` → `das Visum` (2026-08-14) produced a
  term the corpus already had at B1, so a gender fix silently *created* a duplicate — the
  exact defect Now #3 had spent 874 merges removing. `genderfix.ts` had a guard for this
  and it did not fire: it checks `byId`, and the two cards had different ids because they
  sat at different levels. **A rename guard must check the invariant the rename can break,
  not just the one the id enforces.**
- **An ID_MAP that must be pasted by hand is not a migration.** `merge-dupes.ts` ended by
  *printing* its entries with "paste the entries above into `src/data/idmap.ts`" — a file
  whose own header says do not edit by hand. A forgotten paste does not fail loudly; it
  resets every affected learner's schedule to new. It now writes the file, with the same
  carry-forward `genderfix.ts` uses. **If a step is required for correctness, a script
  does it.**
- **The list of files holding an id was itself wrong — there are four, and this file
  said three.** `public/data/freq.json` keys frequency ranks by card id, and no migration
  pass re-ran `corpus:freq`. Measured 2026-08-15 while merging the inflection duplicates:
  **47 of its 1,986 keys pointed at cards that no longer existed**, stale since the A1
  relevel and the 874-group dupe merge. The cost is invisible by construction — those 47
  cards silently fell to "unranked" in the frequency-within-band ordering of fresh cards,
  which is a worse ordering and not an error. **An enumeration of "everything that holds
  an X" is itself a check that needs writing, not a sentence in a doc**; `corpus:validate`
  now errors on a rank whose card is gone, and every migration script's closing "Next:"
  line names `corpus:freq`. Same class as the plural notations and the entrance guard:
  the enumeration was incomplete, not the logic. (See also the checklist item above,
  which has been corrected from three files to four.)

---

### 2026-08-27 — the guard that refused 111 correct answers

`fetch-plurals` would not propose a plural for any noun ending `-ung`, `-heit`, `-keit`,
`-ion`, `-ie`, `-ik` and nine more suffixes. The reason was sound and is written in its
header: wiktionary attests «die Transparenzen» (overhead slides) for *Transparenz* and
«die Höflichkeiten» (pleasantries) for *Höflichkeit*, and neither is the plural of the
word on the card. Two real defects, correctly diagnosed.

The fix generalised from two words to a suffix, and the suffix has **thousands** of
members. `die Erinnerung → die Erinnerungen`, `die Gelegenheit → die Gelegenheiten`,
`die Veränderung → die Veränderungen`, `die Behauptung → die Behauptungen` — all
refused, all perfectly ordinary. 111 nouns sat unresolved behind a guard built from
two counter-examples, and the report called every one of them *"needs a ruling on
whether a learner should meet it"*, which reads like a considered position rather
than a regex firing.

**The discriminator was never morphological.** A card carries a plural when the plural
means more than one of the thing the gloss names, and says `nur Singular` when the noun
names a mass, a process, a field or a quality. That is a question about *this word's
meaning*, so it cannot be answered by its ending — and the 199 rulings that closed it
split roughly half and half across the very suffixes the guard treated as uniform.

**Rule: when a guard's justification names two examples and the guard matches two
thousand rows, the guard is wrong even though the examples are right.** Count what a
new refusal actually catches before trusting the shape of it — and be most suspicious
when the refusal message is *"needs a human ruling"*, because that phrasing makes an
unexamined pile look like a considered one.

## Class 5 — a document asserting something the code contradicts

**The rule: when two docs disagree about a fact, that is a bug with a severity, not a
style question. Fix it at the anchor ([VISION.md](VISION.md)) and let the others follow.**

- **The licence, four ways.** `README.md` said the code was *proprietary*;
  `ATTRIBUTIONS.md` said *MIT*; `package.json` said `"license": "MIT"`; and no LICENSE
  file existed. On the single most load-bearing fact about an open-source project.
  *(Caught 2026-08-13.)*
- **Accounts, two ways.** `BACKEND.md` says *"the call was made: build toward accounts
  and a backend."* `CLAUDE.md` says *"Local-first, no backend."* Both authoritative.
  **Still open** — recorded in VISION as the top open decision rather than resolved
  quietly, because it is the user's call and not a documentation problem.
- **The design system forbade a hazard it then shipped.** DESIGN §7 documented the
  entrance-animation rule and defended against it in CSS — and the rule was never
  applied to the Framer route transition every navigation goes through, which left
  1,769px of content at `opacity: 0`. *A rule stated in a doc but not enforced in the
  code is a comment, not a rule.*
- **"0 terms left on more than one card" — asserted by CHANGELOG, enforced by nothing.**
  `corpus:validate` returned **PASS** on a corpus containing a duplicate, because its
  dupe check is keyed on `(level, term)` and cross-level duplication — the entire defect
  Now #3 removed — was invisible to it. The end state of a large pass is exactly the kind
  of thing that needs a check written *at the same time*, or the next pass quietly undoes
  it. *(2026-08-14; the check now exists and was verified to fire before it was trusted.)*
- **The README described a UI that had been replaced.** A left sidebar (`TopBar` had
  replaced it), three destinations (four), four drill types (ten), and no mention of the
  exam surface at all. *(2026-08-13.)*

### 2026-12-21 — "shift the whole body" moved only the parts I hadn't placed

The kit's `FrontPose.dy` said it shifts the whole body. It shifts the default body: the
arm and leg points a pose gives are absolute and stay where they are. I drew *springen*
as a star jump with `dy: −20` and limb points placed as if they would move with it, and
the legs stretched from the lifted hips down to the ground. The review at 260 px caught it.

**Rule:** the comment now says what the code does. Before you trust a parameter's doc,
read the lines that use the parameter.

### 2026-12-21 — the licence promised a provenance file per chunk, and two chunks had one

`public/data/heft/LICENSE.txt`, written by `build.ts`, sends a reader to
`scripts/heft/qa/<chunk>.meta.json` for each chunk's author and brief, as ATTRIBUTIONS asks
of generated media. The pilot and *food-1* had one; the other twenty-one chunks, drawn
afterwards, had none, and nothing checked. The tester's model was never missing: each
round names it in `<chunk>.answers.json`.

**Rule:** a file that a licence or a manifest points to is checked to exist, by a test.
`qa.test.ts` now fails on a drawn chunk without its `meta.json`.

---

## Class 6 — generated content, unspot-checked

**The rule: a generator bug is four hundred bad items, not one. Spot-check a sample
before writing, and prefer authoring the judgement while generating only the mechanism.**

`corpus:genex` took the exercise bank 887 → 5,207 across 35 derivable points. **The
first run produced six wrong forms.** They were caught, but the lesson set the policy
for the Connections game still in the backlog: *author the categories, generate only the
members* — a script can guarantee the facts but not that a category is interesting.

The same principle is why `authoring:new` refuses to write a card it cannot verify:
facts are looked up in de.wiktionary and never generated, and every example must contain
a real inflection proved by the app's own matcher rather than a substring test.

**An authored rule over-generalised, and over-generalising is worse than omitting.**
*(2026-08-20.)* `Mittelfeld: Ergänzungen & Angaben` shipped the noun rule as *"a Dativ
noun goes in front of the Angaben, an Akkusativ noun goes after them"*. The second half
is only true of an **indefinite** Akkusativ. A definite one is known information and may
cross the Angabe: *«Ich habe die Rechnung gestern in die Filiale geschickt»* is as
neutral as *«Ich habe gestern die Rechnung …»* — and Dreyer §22, the source the point was
built from, prints both as model answers on the same line. A learner holding the flat
rule marks a correct sentence wrong and, worse, trusts the verdict. **Rule: before
shipping a teaching rule, write the sentence it would reject. If that sentence is good
German, the rule is a default and must say so.** Omitting the case would have left a gap;
stating it flat built a wrong test. Caught while doing the same textbook page by hand.

---

## Class 7 — my own reasoning, in review work

**The rule: separate a finding (anchored to a measurement) from a verdict (labelled as
judgment). Withdraw over-strong claims in place, keeping the original, rather than
deleting them.**

- **An over-strong claim, withdrawn.** I wrote that mobile coach marks pushed the grade
  buttons below the fold and *"made grading impossible."* The outer wrapper does scroll
  (`scrollHeight` 722 vs `clientHeight` 640). What was true: the primary action starts
  below the fold on first run. The overstatement was withdrawn in place. *(2026-08-05)*
- **A speculative fix, declined.** A vertical swipe starting on the flip card scrolled
  nothing in the simulator, twice. Synthetic swipes and iOS's real touch-axis
  arbitration are not the same thing, so a speculative fix to the *grading gesture* was
  not worth the risk. Confirm on hardware first. *(2026-08-05)*
  - ✅ **Settled 2026-08-21, and the caution above was right.** A third simulator run
    reproduced it with a matched control — a 6-point vertical `touch_path` starting on
    the card moved nothing in either direction, the identical path starting 30pt above
    it scrolled fine — and I wrote that the card "swallows vertical scroll." **That was
    wrong.** Instrumenting the page settles it: the card's `touch-action` resolves to
    **`pan-y`** (Motion sets it inline from `drag="x"`), and across a synthetic vertical
    pointer gesture **`preventDefault` is never called** and `defaultPrevented` is
    `false` on every move. The instrument was itself controlled — the same rig run
    *horizontally* did reach Motion and translated the card — so the vertical result
    means what it says. No code path blocks a native vertical pan there; the simulator
    result is an artefact of injected touches, which never engage the compositor path
    that honours `touch-action`. **Rule: a device pass driven by synthetic input cannot
    tell "the app blocked this gesture" from "the harness cannot produce this gesture."
    When a gesture looks blocked, stop measuring outcomes and instrument the mechanism —
    what a library does to an event is decidable on any machine; what a finger does
    is not.**
- **A floating button measured at one scroll position is not a finding.** *(2026-08-21.)*
  I reported that the session FAB "sits on interactive content", with numbers: 28.1% of
  the *People & Health* treemap tile, 10.7% of the Library's A1 concepts button. Both
  measurements were accurate and the conclusion was still wrong — they were taken at one
  arbitrary mid-scroll position, and mid-scroll overlap is what a floating action button
  *is*. `App.tsx` already carries a `pb-20` gutter whose comment names finding #31 and
  states the real invariant: every tile stays *reachable by scrolling*. Testing that
  instead — scroll each route to the bottom at 320px, then ask what interactive elements
  remain under the FAB — returns **none, on all three routes**. **Rule: for anything that
  floats, the finding is never "does it overlap" but "is there something that cannot be
  moved out from under it." Measure the invariant the code claims, not the snapshot you
  happened to take.**
- **A regex over a file is not a count of an export.** *(2026-08-13.)* I reported
  "214 Redemittel across 27 groups" from `grep`-ing `de:` out of the speaking modules.
  The real figure is **129**: the same pattern also matches the *model answers*, which
  are the bulk of those files. Caught only because a test asserted `>= 200` and failed.
  *Count inside the thing you are counting* — scope the read to the export, not the file.
- **A mean over a bimodal distribution described nothing.** *(2026-08-13.)* I closed
  the C1/C2 exercise-depth item quoting "A1 averages 64 exercises per point" — true, and
  useless. `corpus:genex` had generated 50+ items for 29 derivable points, which pulled
  every mean up and hid the shape: **A2 mean 56.5 / median 8 · B1 mean 36.9 / median 6 ·
  B2 mean 21.6 / median 6.** In fact **76 of 113 points at A1–B2 hold 5–11 exercises**,
  and C1/C2 — the levels the critique called a rumour — are the only two with no thin
  point at all. The whole finding was inverted by a statistic that averaged a spike with
  a floor. *Report the median and the minimum for any distribution you have not plotted;
  a mean is only a summary when the data has one mode.*
- **A taxonomy finding that was half right and aimed at the wrong half.**
  *(2026-08-13.)* PEDAGOGY said "2,201 cards, 34% of the corpus, in five bins that
  carry no semantic information". Measured card by card, three of those five —
  *Adjectives*, *Adverbs*, *Core verbs* — are coherent part-of-speech decks, and
  *Core Vocabulary* is largely function words, which genuinely have no topic. Only
  *Miscellaneous* (501) was the defect claimed. Meanwhile the *real* taxonomy bugs were
  invisible to that framing and turned up only when the data was queried directly:
  seven sectors existing twice under case variants, 118 cards whose field had no
  `sectors.json` row at all, and a Miscellaneous **group** carrying 35 correctly-named
  but misfiled sectors. *A count of the biggest buckets is not an audit of the
  taxonomy — check the joins (name collisions, orphaned keys, group assignment), not
  just the sizes.*
- **Three findings in one critique died on contact with the grammar bank.** Verb valency
  ("derivable via the matcher" — it is not), modal particles ("the words are not in the
  lexicon" — they are, as lexical senses, and five points teach the system), and
  Redemittel ("Lexi has almost none" — 129 ship inside the exam speaking labs). The
  common cause: **PEDAGOGY.md measured the card corpus exhaustively and the grammar
  bank, the exam papers and the speaking labs not at all**, so anything taught outside a
  card read as absent. *Before calling something missing, grep the whole `src/` and
  `public/data/` for it, not the one file you already have open.*
- **Two counting slips in one review.** In PEDAGOGY.md I wrote "72 raw findings"
  (actual 73, when counted with a script rather than by eye) and compressed BACKLOG's
  "1,493 definitions flagged across three kinds" into "1,493 flagged enumerations"
  (enumeration is 1,064 of them). Both were caught before the doc was final. *Class 1
  applies to review documents too — count with a script.* *(2026-08-13)*
- **A doc rule read too literally, then too loosely.** PERSONAS.md says *"don't start a
  fourth persona doc."* I nearly skipped a pedagogy review to comply, then nearly
  created it without comment. Correct handling: it forbids a fourth *round of the design
  review*; a different lens is a peer, and the exception belongs written down in both
  files. *(2026-08-13)*
- **Calling work "blocked" without testing the block.** *(2026-08-13, corrected by the
  user.)* I reported that Tier 2's content items were "blocked on the network-gated
  authoring pipeline". Two things were wrong. **The pipeline is designed for a Claude to
  write the content** — `scripts/authoring/card-authoring.md` is titled *"Claude task
  prompt"* and says *"Run it with Claude (no third-party LLM APIs)"*; the gate verifies
  *facts* (gender, plural, POS, IPA), and the contract's own rule is "facts are never
  generated; only the gloss and the example sentence are written". And **the network was
  never tested** — one `fetch` to de.wiktionary from this environment returned 9,340
  bytes. Neither half of the claim survived thirty seconds of checking.
  **Rule: before reporting something as blocked, execute the smallest thing that would
  prove it.** A blocker asserted from a doc summary is a guess.

---

## Class 8 — solving the wrong half of a problem

**The rule: when a critique names a feeling or a gap, check where the person actually
had it before deciding where the fix goes.**

A persona reported that the app "felt like a spreadsheet." It was actioned as *the feel
layer* — sound, count-up, a named best moment — all inside the **recap**. A later round
found the feeling had never been addressed where she had it: **at the moment of
answering**, and in the instrument room. The work was good and landed in the wrong place,
which is more expensive than not doing it, because it closes the ticket.

Related: the B2B "teacher needs to see progress" problem was read as *needs a backend*
for months. Asked directly, six teachers wanted **paper** — and one argued against a
dashboard while wanting the outcome.

---

## Class 9 — a string that is right for display and wrong for matching

**The rule: a field shaped for a card is not a field shaped for a query. Before matching
against a corpus field, print three real values of it.**

Caught 2026-08-26, building the lexicon search on Words.

**What was believed.** `Word.term` is the German headword, so ranking exact matches
first, then prefixes, then substrings, puts the word you typed at the top.

**What was true.** `term` carries the article for every noun — `das Haus`, not `Haus`,
which is correct on a flashcard and is the whole point of the field. So `fold(term) === f`
and `fold(term).startsWith(f)` were both **unreachable for ~40% of the corpus**. Every
noun fell through to the "contains" rung and was then sorted alphabetically, which is how
searching *haus* returned **`das Autohaus`, `das Gasthaus`, `das Gehäuse`, `das Haus`** in
that order. The comparator was correct. The input to it was the wrong shape.

**How it was caught, and how it was not.** Not by reading the function — it reads fine,
and I had already read it twice. By taking a screenshot of the results and noticing that
the word I typed was fourth. The fix matches both the full term and the article-stripped
one, and breaks ties on headword length so a base word beats its compounds.

**The same class, same session, same cause — looking rather than reading.** The search
field is `type="search"`, which makes WebKit draw its own clear button; the component
already rendered a labelled 44px one. Two ✕ side by side, the smaller and unlabelled one
being the easier tap. Invisible in the JSX, obvious in a screenshot. There were **two**
such fields — the grammar search had carried it since it was written.

**Related, and worth stating separately: seed data is data, and a wrong seed reports as
an app bug.** Seeding `lexi.snap.v1` by hand to test an established-learner surface, I
wrote rows without a `groups` key. `groupDeltas` calls `Object.keys(base.groups)`, so
Progress died into its error boundary — and for several minutes that read as a regression
in the pass I was making. It was not. *But the diagnosis is a real finding anyway*: one
malformed row in the only copy of a local-first learner's history takes out the heatmap
permanently, and `lastSeen()` twenty lines above already validates its shape. Filed.
**Rule: when seeded state produces a crash, prove the seed is well-formed before you
believe you broke something — and then ask whether real data could ever reach that
shape.**

**The third instance, 2026-08-27 — the same field, feeding a *network* query.** The
authoring lookups build their de.wiktionary URL from `term`. `stripArticle` removes
`die`, and nothing removes the sense parenthetical, so `die Decke (Bett)` was fetched
as **`Decke (Bett)`** — a page that does not exist. Four cards reported as "no
de.wiktionary entry" when the entry was fine and the *key* was wrong. Worse in
`fetch-ipa`, which skips any term containing a space so as not to ask for the
pronunciation of a phrase: the parenthetical supplies the space, so those cards were
never even attempted. **One badly-shaped key starved two different fields, and both
failures reported as an absence in the source rather than a defect in the caller.**

That is the tell worth keeping: *this class does not report as a bug, it reports as
missing data.* A wrong query returns nothing, and nothing looks exactly like a gap.
The search version returned bad rankings and the IPA version returned an empty
column; neither ever threw. **Rule, sharpened: when a lookup reports that a source is
missing a lot of entries, print the keys it actually sent before believing the source.**


---

## Removing a feature is a change to everything that leaned on it

*Added 2026-09-05, during the refocus that deleted the grammar syllabus, the exam
room, the observatory, the reading room, the typing race and the worksheet printer.*
Every one of these was caught **by driving the running app**, not by the type checker,
and each is the same shape: *a thing that was correct only because of something that
no longer exists.*

- **The drill lost its name.** The mode pill on an interleaved drill was suppressed on a
  learner's *first* encounter with that mode, with a good reason: on a teach card the
  rule panel above already named the system, and at 375px the two labels overlapped
  (measured, with coordinates, in the comment). The rule panel went with the grammar
  syllabus. The suppression stayed. Result: a Diktat opens as a speaker button and an
  empty text box, on the one card where the learner has never seen the exercise before —
  *exactly backwards*, and produced by a fix that was right when it was written.
  **Rule: when you delete a component, grep for what was hidden *because* it existed.**
  A conditional whose justification names a deleted thing is now unjustified.

- **A caption that describes a different exercise.** `whyLine`'s drill case ended
  "— now produce it". True of the recall drill it was written for; false of the Diktat
  (you are spelling a sentence you heard), and wrong about what a gender item asks. With
  eleven modes it was one sentence stretched over many; with four it was 75% wrong on a
  surface the learner reads every few cards. Now per-mode, with a test that all four
  tails differ. **Rule: copy written for one member of a set, over a set, is a bug that
  reports as vagueness.**

- **The C2 problem, one component late.** `store.studyLevel` exists because "highest
  level in the CEFR filter" resolves to **C2** for an unplaced learner, and the filter
  defaults to all six. It was adopted by `PathCard` and never by `LevelProgress`, which
  is the component that renders the actual sentence — so the descriptor panel still read
  *"C2 means being able to…"*. Invisible while the level strip lived on a page hidden in
  week one; the first thing an unplaced beginner saw once Fortschritt became a primary
  tab. **Rule: a fix applied to a caller is not applied to the thing that renders. Grep
  for the *symptom* (`Math.max(...ALL_LEVELS...)`), not for the fix.**

- **Four files hold one colour, and three of them drifted.** `theme.ts` names the rule —
  the status-bar colour must match `--color-bg` in `index.css`, the pre-paint script in
  `index.html`, and the manifest. The ground moved to warm paper on 2026-08-26 **in
  index.css only**, so the mobile status bar sat at the retired cool grey (#e7ecee) above
  a warm page, and the installed PWA's splash was still terminal black (#080b11) — the
  identity §1 retired in *July*. **Rule: a comment that lists the other places a value
  lives is a test that was never written.** Nobody reads a four-way invariant on the day
  they change one of the four.

- **What did *not* go wrong, and why.** The learner's `gex:*` and `gram:*` FSRS rows were
  left exactly where they are rather than migrated or deleted. The migration walk that
  moved them across an id change was removed; the rows were not. Deleting a learner's
  schedules because a *feature* moved is the betrayal commitment 2 forbids, and "the
  code that reads them is gone" is not the same claim as "the data is worthless".

---

## A promise that neither resolves nor rejects is worse than one that throws

*Added 2026-09-05.* Running the app in an embedded browser that denies IndexedDB by
policy, the boot splash never went away. No error, no console warning, no timeout. The
chain was four `await`s deep and every link was written correctly:

    main.tsx  Promise.all([initData(), hydrate()])
      store   hydrate()  → await idbGet(...)
      idb     idbGet()   → await open()
      idb     open()     → new Promise(res => { req.onsuccess = ... })

`idbGet` has a `try/catch` whose `catch` falls back to localStorage, and **that fallback
was the correct answer the whole time**. It was never reached, because the denied context
returned an `IDBOpenDBRequest` that fired *no event at all* — not `onerror`, not
`onblocked`, nothing. A promise that never settles does not throw; it just stops.

Three things worth keeping:

- **Rule: every promise wrapping an event-driven browser API needs a timeout.** The whole
  class — `IDBOpenDBRequest`, `getUserMedia` in some webviews, `serviceWorker.ready`,
  permission prompts — is specified in terms of events that *may* fire. "The spec says it
  errors" is not the same as "the browser fires an error". `open()` now races 2s, handles
  `onblocked`, catches the synchronous `SecurityError` some contexts throw *instead* of
  returning a request, and does not memoise a failed open.
- **The tell:** an error path that exists, is correct, and is provably never taken. If a
  fallback never runs, ask whether the thing it falls back *from* can fail to fail.
- **And the honest framing, which is what made this worth fixing rather than working
  around:** a local-first app that cannot start is worse than one that starts without its
  history. The history is still on disk, and the learner can at least see something is
  wrong.

*Found by accident, in a tool's sandbox rather than on a learner's phone. It would have
reached the real thing eventually — Safari private mode, a second tab holding an old
version open, an enterprise storage policy — and reached it as a support message saying
"it just doesn't load", which is the report you cannot act on.*

---

## Ten seeded learners on a real phone, and what only they could find

*Added 2026-09-05, after driving the app in Mobile Safari on an iPhone Simulator
as ten personas — from a cold visitor to a C1 with a narrow level filter.*

The method is the finding as much as the bugs are. **The app's interesting states
are earned**: a B1 with a 400-card backlog and a gender blind spot is two
thousand grades and thirty days away, so the surfaces that only exist in those
states had never been *looked at* — only reasoned about. A dev-only seeder
(`lib/devseed.ts`, `?seed=<persona>`, provably stripped from production) made
them a URL away, and six real defects fell out in an hour.

**Every one was invisible in a desktop browser at a desktop size.** Not one would
have been caught by the suite, the type checker, or the pane I had been using all
session.

- **The primary action was under the tab bar.** The session player was designed
  for a full-bleed room with no navigation, and its card was
  `h-[clamp(340px,52vh,460px)]`. `vh` does not know that ~52px of the viewport is
  an app bar and ~74px is a floating tab bar, so on a 956pt phone the page came
  to 1,008px and the **grade buttons sat below the fold** — on a page that does
  not look scrollable. *Rule: when chrome starts floating over content, every
  `vh` in the app is now a lie. Grep for the unit, not for the symptom.*

- **Fixing that exposed a five-year-old clipping bug.** The flip card's front face
  is `overflow-y-auto` with `justify-center`, which clips at **both** ends —
  the exact defect the *back* face's own comment records and fixes. The front got
  away with it only because it had always been tall enough. *Rule: a bug fixed on
  one of two symmetrical things is fixed on one of two symmetrical things.*

- **And the fix for *that* silently did nothing.** `justify-[safe_center]` is not
  a Tailwind arbitrary value that compiles; it emits an invalid declaration, the
  browser drops it, and `justify-content` falls back to `normal` — which
  happens to stop the clipping, so it **looked like it worked**. Caught only by
  reading `getComputedStyle`. *Rule: after writing a CSS rule you have not used
  before, read it back off the element. "The layout changed" is not evidence that
  your rule is what changed it.*

- **`9/5`.** Nine words saved against a daily goal of five. Arithmetic that reads
  as a bug, above a progress bar already pinned full. A goal that has been beaten
  is not a ratio. *Rule: every `n/total` needs an answer for `n > total`, and the
  answer is usually to stop being a fraction.*

- **A one-point chart drew a solid slab.** `Bars` sets column width to `100 / n`,
  so a single data point filled the whole panel — and "Known growth" accrues one
  point per study day, which means **every learner's first study day** saw the
  most confident-looking chart in the app drawn from one number. The panel's
  subtitle already said "accrues one point per study day", so the short case was
  known about and answered in *copy* while the chart kept drawing. *Rule: a
  caption acknowledging an edge case is not handling of that edge case.*

- **A restore restored the cards and not the scope.** `importData` writes the
  CEFR filter to localStorage, but `levelFilter` is a module-level variable read
  once at import — long before. The restored B2–C1 learner got a feed full of A1
  words. It had been invisible because the *one* caller, Settings, reloads the
  page right afterwards and says so in a comment. **That made the function
  correct only if the caller reloads, which is a rule that holds until the next
  caller.** *Rule: a function that needs the caller to do something afterwards is
  a function with a bug and a note about it.*

- **And auditing that array found four keys that were never backed up at all** —
  the feed's saved and favourite lists, the muted drills, and `lexi.texts.v1`,
  **the passages the learner pasted into the text scanner**. The most obviously
  *theirs* thing in the app, and the one nobody would think to check. Found by
  reading `SETTING_KEYS` against the key declarations above it, which took two
  minutes and had never been done. *Rule: an allow-list is a place things are
  forgotten. Read it against what it is supposed to cover, on a schedule.*

**One methodological trap worth naming.** Repeated seeding wedged Safari's
storage for an origin, and the app sat on its boot splash — which I twice began
diagnosing as a product bug. It was my harness. But it was *also* the thing that
made me add a budget to the boot, and that guard is real: `initData` and
`hydrate` are now both bounded, so a wedged store shows the app or an error
rather than a logo forever. **A test harness's own failure is still evidence
about what the product does when something goes wrong underneath it.**


## Pointed at real news, four checks were wrong *(added 2026-09-24)*

- **A substring is not a word.** The news topics filtered stories by keyword, and on
  409 live articles the careers topic had caught *Hinter·gründ·e* (for *Gründer*),
  *Gründe* and *Wett·bewerb* (for *Bewerbung*). The fix is a word-start anchor, and the
  audit that found it read every hit of every keyword topic, not a count.
- **`\b` does not know German** — twice in one session: a sentence splitter's
  abbreviation test matched *llt.* inside *fällt.*, and a "did the learner use this
  word?" check compiled learner-facing text into a `\b` pattern. Both caught by tests
  written in German.
- **The direction of error decides the rule.** Excluding names from the meter's
  denominator, a suffix rule for words de.wiktionary has no page for called eight real
  nouns names (*Fachaufsicht*, *Reformagenda*, *Dialogforum*…). A missed name costs
  the learner a point; a noun passed off as a name is the meter lying upward. The rule
  now rejects any unlisted token containing a word the corpus knows, and errs toward
  counting.
- **A wrong lemma is invisible; only a diff shows it.** Comparing the old and new
  matcher token by token on 25 articles showed the compound rule had been reading
  lowercase present participles as nouns ending in *Ende* — *führenden* as `führ` +
  *das Ende* — for as long as it existed. **When you change a resolver, diff its output
  on real text in both directions — newly resolved *and* changed — and read it.**

---

*Maintenance: append, don't rewrite. An entry stays after its bug is fixed — the rule is
the point, and a fixed bug is the evidence the rule is real. If a rule turns out to be
wrong, add a dated correction under it rather than deleting it.*

---

## The harness is not the product *(added 2026-09-06)*

Four false findings in one session, all from the same root: **the tool you observe
through has properties the product does not.** Each was briefly diagnosed as a bug
before being caught.

**The browser pane runs hidden.** `document.hidden` is `true`, so
IntersectionObserver never fires and rAF is suspended. Every gesture test reported
"nothing opened" and the dwell counter reported zero exposures after eight seconds —
on code that works. *Rule: anything driven by scroll position, intersection or a
drag must be verified on the iPhone simulator. The pane is for reading the DOM.*

**The pane has no status bar and no browser toolbar.** At 402×874 it reported
**zero overflow** on a layout that clipped the second row of grade buttons on a real
iPhone, which loses ~59pt to the status bar and ~50 more to Safari's toolbar.
*Rule: a layout measurement from the pane is a lower bound on the space the phone
actually has. Confirm the tight ones on device.*

**HMR can leave a stale stylesheet.** The welcome CTA measured **1.23:1** contrast in
dev after a long editing run — invisible text on the primary button of the first
screen. Production measured 5.01. *Rule: before reporting a visual defect from the
dev server, hard-reload, and check the same element in production.*

**`content-visibility: auto` hides text from `innerText`.** A feed slot returned an
empty string while rendering perfectly; `textContent` had it all. *Rule: read feed
slots with `textContent`.*

And one that is a genuine product-adjacent trap: **repeated seeding wedges Safari's
storage for an origin.** Symptom is a mixed persona state — localStorage from the
new seed, IndexedDB from the old — which reads exactly like `importData` merging
instead of replacing. It does not; `idbSet(CARDS_KEY, …)` replaces the whole blob.
*Rule: start a second dev server on another port for a clean origin rather than
diagnosing it again.*

## A test that accepts any answer cannot catch a wrong one *(added 2026-09-06)*

`lexicon.test.ts` asserted "either the word is here, or an arrow points somewhere".
For `Häuser` the first branch was true — the umlaut-folded key collided with the
surname *Hauser* — so the suite was green while looking up the plural of *Haus*
answered **"housekeeper"**.

Rewritten to name the expected lemma, it immediately found two more defects: a
self-referential pointer, and chains (*Grusse* → *Gruss* → *Gruß*) the client's
single hop could not follow.

**Rule: an assertion whose predicate is a disjunction over "something exists" is a
smoke test, not a guard. Name the answer.** The same shape appeared twice more this
session — a session-cap test that would have passed on an empty queue, and a
persona-fix test whose corpus sweep would have passed with zero cards loaded. Both
now assert that the thing being bounded was actually over the bound first.

## Widening a shared predicate has two consumers *(added 2026-09-06)*

`eligibleModes` answered "what drills does this word qualify for" and was used by
*both* the per-word practice sheet and `buildMixedSession`. Adding `reverse` and
`cloze` — which apply to every card — was correct for the sheet and turned a
forty-item day into mostly drills.

**Rule: before widening a predicate, grep its callers and ask whether they are
asking the same question.** They were asking two: *what should ride along in
today's queue* and *what can I do with this word right now*. Split into
`eligibleModes` and `practiceModes`.

A smaller sibling from the same hour: `[...first, ...middle, ...last].slice(0, N)`
drops the pinned *last* element first, so a run capped at four silently lost the
`recall` it had just been told to end with. **Trim the middle, never the ends.**

## A mechanic with no observable output cannot be evaluated *(added 2026-09-06)*

The bookmark was doing real work — `buildBriefing` served saved words ahead of its
own picks — and `savedWords()` had exactly one caller in the entire app, inside the
store. No surface listed them. The owner's read was "I don't see its value", and
that was the correct read of what was on screen.

**Rule: when a feature is questioned, first check whether its output is visible
anywhere. A promise about a future session is not feedback.** The fix was not to
argue for the mechanic or delete it; it was to give the counter that already
advertised it somewhere to go.


## The tree you were handed is not the product *(added 2026-09-06)*

A persona pass was opened by starting `npm run dev` in the worktree that happened to
be checked out, and driving that. Twelve routes, thirty-odd screenshots and most of a
findings list later, the owner pointed out that the live app is at `#/feed` — a route
that does not exist in that tree. The checkout was `eafed2e`; production was
`4b5fe7c`, nine days and one complete restructure later. **Four of the tabs under
test had been deleted from the product.** Everything anchored to a screen in Today,
Practice, Read, Exam or Print was work on a museum piece.

What makes this worth writing down is that the check was **already built and already
free**. `vite.config.ts` emits `version.json` for exactly this question, and its own
comment says why it exists: *"There was no way to tell whether the app on a phone was
the build you just deployed."* One `curl` would have caught it in the first ten
seconds, before any state was seeded or any screenshot taken.

**Rule: pin the build before the first screenshot.** `curl <site>/version.json`, then
match `builtAt` to a commit with `git log --format='%h %cI %s' --all`. Say in the
write-up which commit you tested. A finding that does not name the build it came from
cannot be reproduced and cannot be closed.

**Corollary, because the pin nearly failed too:** `version.json` reports `sha: "dev"`
for any build made outside Vercel's CI, and `__BUILD_TIME__` is inlined into the
bundle, so the asset hash changes on every build and cannot be used to identify one
either. `builtAt` plus commit timestamps was the only thing that actually resolved
it — the live stamp fell 35 seconds after one commit and 13 minutes before the next.
That is a thin margin to be relying on; the stamp should carry the sha for local
builds too.

**And the trap under the trap:** the stale tree was not obviously stale. It had a
recent commit date, a clean `git status`, matching docs, and it built and ran. Nothing
about it *looked* wrong from the inside. Freshness is a property of the deployment,
and it can only be read from the deployment.

### 2026-09-24 — the same mistake again, and this time it reached production

A whole session — a news reader, a tutor, matcher work, docs — was built on `main` at
`eafed2e`, the same museum piece. Then it was **deployed with `vercel --prod` over the
glass build** that production had been serving since 2026-09-09. The owner noticed
before any learner did.

Two things made it possible, and both are now fixed rather than warned about:

1. **This entry lived only on the glass branch.** `main` — the tree a new session is
   handed — did not contain the lesson that would have stopped it. A lesson on an
   unmerged branch protects nobody. *Fix:* the production line is now `main`.
2. **Nothing checked what production was before replacing it.** *Fix, as a rule:*
   before `vercel --prod`, read what is live — `vercel inspect <prod-url> --logs`
   prints the build's module count and bundle sizes, which fingerprint a commit (this
   is how the Sep 9 deploy was identified as `11dc927`: 2,165 modules and a 759.55 kB
   main bundle, reproduced by building that commit) — and refuse to deploy a tree that
   does not contain it: `git merge-base --is-ancestor <prod-commit> HEAD`.

**Rule, sharpened: freshness is a property of the deployment; so is permission to
replace it.** Read production before building, and again before deploying.

## A done-when can name a case that does not exist *(added 2026-09-08)*

BACKLOG D6 asked for a homograph detector and set the bar as: *finds `schicken`,
`bar` and `die Braut` without hand-seeding.* Two of those are real. `die Braut` is
a clean card — both examples name it, both translations say *bride*, and the three
other cards that mention Braut (`die Hochzeit`, `der Brauch`, `cremeweiß`) all use
it correctly as scenery. There is nothing there to find.

The pull, once two of three were passing, was to widen the rule until the third
appeared. That is fitting the instrument to the answer, and it is the same failure
as loosening a tolerance to make a test go green — except worse, because the
widened rule then reports its noise as findings for ever.

**Rule: a done-when is evidence, not an oracle.** When a check passes on every
case but one, the next question is whether the last case is a case, and the way to
settle it is to look at the data rather than at the rule. Write down what you found
and change the done-when.

**The corollary that paid for itself here.** `bar` *was* real and did not fire, for
a reason that only appeared under instrumentation: the rule needs the sentence to
resolve to a different **card**, and «Wo ist die Bar?» resolves back to the
adjective `bar` because `die Bar` is not in the corpus and the matcher folds case.
That is not a tuning problem, it is a second defect shape, and it got a second
rule. Two cases that look alike from the outside — a lowercase word wearing another
word's example — turned out to need different mechanisms, and only measuring told
the difference.

## A grep that finds nothing may not have looked *(added 2026-09-08)*

`grep -n levels src/store.ts` printed nothing. So did `grep -c level`. So did every
other search of the file, in a 1,786-line module that is *full* of the word — and
each one exited 0, which is grep's way of saying "no matches", not "I declined".

`src/store.ts` contains three raw NUL bytes. They are deliberate in intent — a NUL
is the field separator in a confusion-pair key, chosen because a learner-facing
German string could contain any printable one — but they were written as literal
bytes rather than as the escape `\0`. GNU and BSD grep both classify a file with a
NUL in it as **binary** and, by default, print `Binary file … matches` or nothing at
all. `ripgrep` says so out loud; plain `grep` does not.

Every search of the app's core store had been silently answering "not found" for as
long as those bytes have been there.

**Rule: an empty search result is a claim, and it needs the same scepticism as a
surprising one.** When a grep of a file you *know* contains the term comes back
empty, check the file, not the query — `rg` will tell you, and
`python3 -c "print(open(p,'rb').read().count(b'\0'))"` settles it in one line. The
same class covers a `.gitignore`d path, a symlinked directory grep will not follow,
and a search rooted one directory above where the code lives.

The fix is to write the escape: `\0` in a string literal is one NUL at runtime and
two ordinary characters on disk. Same behaviour, and the file is text again.

## A `rem` is a promise that the thing scales *(added 2026-09-07)*

At an iOS accessibility text size the top bar went 56 → **137px**, the four controls in
the session header measured 470px of a 393px row and wrapped to three lines, and the
profile avatar's right edge sat at 431px of a 402px viewport. The first fix followed
the curve: the header divides to ≈3.5rem at every setting, so `--bar-t` became
`3.5rem` and tracked it exactly. It worked, and it was treating the symptom.

The header grew because Tailwind's spacing scale is `rem`, so `w-11 h-11` — the app's
own idiom for an icon button — is 44px at a 16px root and **110×110 at a 40px one,
around a 15px vector glyph**. Neither the touch target nor the ink is text. A 44pt
target is a physical size, because fingers do not get bigger when type does; a lucide
icon is drawn at a `size` prop in px and could not scale if it wanted to. Pinning
those boxes in px took the header **flat to 56px from a 16px root to a 53px one**, and
`--bar-t` went back to being a pixel constant — honestly, this time.

**Rule: `rem` on a box says "this grows with the reader's type". Ask whether that is
true before writing it.** It is true of the study card, whose bounds are now `rem` for
exactly this reason — its contents grew while its px ceiling did not, so the face
scrolled and the *headword* fell below its own fold. It is false of every bar, touch
target, icon box, badge and safe-area gap in the app.

**Corollary: a threshold-gated fix is wrong just below its threshold.** The first pass
put the chrome caps behind `html[data-type='ax']` (root ≥ 30px). At a 28px root — one
step below, and a setting a lot of people actually use — the profile button was at
448px of 402. The caps are `min()` now and therefore unconditional: the same rule at
every size, resolving to the resting value at rest, so there is no step to be wrong
just under. `data-type` survives only for the two things `min()` cannot express —
dropping the tab labels, and turning the feed from a carousel into a list.

## A negative result from a blind instrument *(added 2026-09-07; this entry replaces a wrong one)*

`Üben` was reported as losing its umlaut in the tab bar, diagnosed as `leading-none`
clipping the diaeresis out of an 11px line box, and fixed. The fix appeared to change
nothing, and the finding was **withdrawn** — written up here and in BACKLOG as a
screenshot artefact, with a confident mechanism: two physical pixels of ink at 11px,
lost in the simulator's downscale of a 3× buffer, and `Wörter` surviving the same
capture because a lowercase ö sets its dots nearer the x-height.

**All of that was wrong, and the original finding was right.** Re-run on the same
simulator, at the same text size, through the same capture: with `leading-none` the
tab reads `Uben`; with `leading-[1.35]` it reads `Üben`. The capture resolves the mark
perfectly well. The mechanism is the obvious one — the label is `truncate`, which is
`overflow: hidden`, so a 1em line box against a font whose own is ~1.2em trims 0.1em
of ascent, and on a *capital* that is exactly where the diaeresis lives.

The withdrawal rested on one measurement: `scrollHeight === clientHeight === 15`,
identical before and after. That number is true and it is irrelevant. `scrollHeight`
compares **layout boxes**. Glyph ink that overflows its line box does not enlarge the
box, does not scroll, and does not appear in any geometry API — it is simply painted,
or, under `overflow: hidden`, not painted. The instrument was structurally incapable
of seeing the defect, and its silence was read as a clean bill of health.

**Rule: an instrument that cannot see the defect has not cleared it.** Before a
measurement is allowed to withdraw a finding, show that the measurement *would have
changed* had the finding been true — the same discipline as proving a guard fires by
injecting the defect, applied to diagnosis instead of to tests. Here that would have
been one line: does `scrollHeight` differ between `leading-none` and `leading-2`? It
does not, for any content, which ends the argument before it starts.

**And the sharper version of the corollary that was already here.** The old entry
said: when a fix ships and the symptom is unchanged, go back to the diagnosis. That is
half of it. The other half is that "unchanged" is itself a measurement, and it has to
be made on the build carrying the fix — which, during the days this was first looked
at, was not the build being screenshotted. A negative result is only as good as the
thing it was taken against.

The general rule the old entry was reaching for still holds and is worth keeping:
**do not diagnose a sub-pixel defect from a screenshot alone.** But the way out is not
any DOM number that happens to be at hand. It is a *differential* — change the
suspected cause, capture again, compare. That is what finally settled this, and it
would have settled it the first time.

A comment explaining a bug that was never there had already been written into the
source. It is gone, and `src/lib/umlaut-clip.test.ts` now bans the combination
outright: `overflow: hidden` with `line-height: 1` clips ink in any script with tall
diacritics, and this is a German app.

## Instrument the browser before you theorise about it *(added 2026-09-07)*

The iOS keyboard defect — after typing, the top bar sits under the status bar and the
text scanner's result cannot be reached — was diagnosed twice from screenshots and
fixed twice wrongly.

**First theory: the document is scrolled and nothing scrolls it back.** Fix: publish
`visualViewport.height` and shrink the shell to it. Result: the shell got shorter while
the page stayed where it was, so the floating tab bar — anchored to the shell's bottom
— jumped into the middle of the screen and sat on the textarea.

**Second theory: then stop the document scrolling at all.** Fix: `position: fixed` on
the shell, `overflow: hidden` on `body`. Result: no change to the symptom, plus a new
horizontal shift that clipped the back arrow off the left edge.

**Then a sixty-line probe rendered `window.scrollY`, `visualViewport` and the
scroller's metrics into the corner of the running app**, kept a history because a
`position: fixed` overlay is itself off-screen at the moment worth reading, and
answered it in one screenshot:

    y0   vv714@0,0     rest
    y0   vv377@0,0     keyboard opens
    y154 vv377@0,154   Safari scrolls to reveal the caret — and returns to 0 by itself
         ...and before the fix: vv330@25,167 s1.14

`window.scrollY` was **0** the entire time and `#main` was `t0 714/714` — no overflow.
The document was never scrolling and the scroller was never stuck. **Safari had zoomed
to 1.14**, because the textarea is `text-sm` (14px) and iOS auto-zooms any focused
input under 16px. The pan was the zoom's consequence. Both fixes were treating symptoms
of a disease the page did not have.

The real fix is one CSS rule — `input, textarea, select { font-size: max(16px, 1em) }`
on coarse pointers — and it was already known: it had been written on a stale branch
weeks earlier, then **withdrawn as "not present on the live build"** on the strength of
one surface that happened not to zoom.

**Rule: for any defect whose cause lives in the browser's own layout state — scroll,
zoom, viewport, focus, keyboard — read that state out of the running app before
proposing a mechanism.** A screenshot shows you a symptom and every theory that fits
it. Two fit here and both were wrong.

**Corollary on withdrawals.** A finding withdrawn on one counter-example is not
withdrawn, it is unmeasured. The zoom was real on `#/text` and absent on the search
sheet, and checking the second surface first cost a fix that was already written.

---

## A question you have not measured is a question about last month *(added 2026-09-09)*

**Believed:** the six Track E items were rulings, so there was nothing to measure —
they were filed as *questions*, and a question does not go stale.

**True:** each of the six was filed as an assertion *plus* a question, and **three of
the six assertions were false by the time anyone read them**:

| filed | measured 2026-09-09 |
|---|---|
| "the first session is twenty verbs" | seven function words and no verb until 15 — the frequency sort had already landed |
| "random distractors make a four-option question free" | pick-the-longest scores 24.4% against 25.0% chance; every shape strategy is at or below chance |
| "the dwell inference is invisible" | true, and *worse* — it is dropped in two independent places, not one |

Two of those would have produced work against a defect that no longer existed, and the
third would have under-specified the fix.

**The rule:** *before writing up a question, measure its premise.* A backlog question
carries a claim about the app inside it, and claims decay at the speed of the codebase —
E1's premise was falsified by a change made three items away in the same document.
Measure first, then argue; and pin the measurement, so the question retires itself when
its ground moves. `src/rulings.test.ts` exists for exactly that and is not a feature's
tests.

**The corollary, which is the more useful half.** A fix can *move* a failure instead of
closing it, and the moved failure inherits the closed item's ✅. Ordering the first
session by frequency (F2) did exactly what it promised and replaced twenty verbs with
seven function words — because the commonest words in any language are the ones that
hold sentences together, so `so`, `nur` and `sehr` are the *correct* output of a
correct sort. Nothing in the item's done-when could have caught it: the done-when said
"weight by core rank", and it does. **When you close an item, re-run the persona
complaint that opened it, not the done-when you wrote for it.**

**And a third thing fell out of measuring, which no amount of arguing would have
found:** `freq.json` ranks 87 of 1,170 A1 cards, and not one of `sein`, `haben`,
`werden`, `gehen`, `Zeit`, `Kind` or `gut`. The sort everyone had agreed was right is
sorting on a signal that is absent exactly where it is load-bearing — so `grillen` is
still introduced before `sein`, which is the original complaint, surviving its own fix.

---

## A correct algorithm on an absent signal *(added 2026-09-09)*

**Believed:** the first session was ordered by frequency. The code said so, the test
said so, the backlog item was ticked.

**True:** `byFrequency` was reading a rank that existed for **87 of 1,170 A1 cards**,
and for none of `sein`, `haben`, `werden`, `gehen`, `Zeit`, `Kind`, `nicht`, `ich`,
`gut`. Unranked cards sort *last*, so the words the ordering existed for were the ones
it could not see, and `grillen` was introduced 70th against `sein` at 118th — the exact
complaint the sort had been written to answer.

The reason is worth the entry. `freq.json` was projected from `provenance.json`, which
records a rank when a card was **discovered through** a frequency list. That is a rank
for the cards that needed one least: a word already in the corpus for other reasons —
which is every core word — never earned one. The data source answered a different
question from the one the consumer was asking, and both were internally consistent.

**The rule:** *when you sort, filter or score on a field, measure its coverage on the
population you are actually sorting.* Not its coverage overall — 29% corpus-wide hid a
7.4% coverage on the one band the first session comes from. A null-sorts-last policy
turns a coverage hole into a silent, confident wrong order, and nothing about it looks
like a bug: no exception, no empty screen, no failing test.

**Corollary — a unit test cannot see this.** `store-session.test.ts` had a fixture of
three cards with hand-written ranks, and it passed for exactly the reason it was
useless: the fixture supplied the field the real data was missing. The check that
caught it ran the shipped `firstRunIds` against the shipped `vocab.json` and *printed
the ten cards*. Where a field comes from real data, at least one test has to use the
real data.

**And the second-order lesson, from the same day.** `src/rulings.test.ts` was written
to pin the *premises* of six open questions, and it failed twice within the hour — once
when the premises were first measured, once when the fixes landed. That is the file
working. A question is only worth asking while its premise holds, and a ruling is only
worth keeping while the state it was made about survives; both deserve an assertion,
not a paragraph in a document nobody re-runs.

---

## The clock you started is not the clock the user is on *(added 2026-09-09)*

**Believed:** a game that starts when the learner presses Start starts when the learner
presses Start.

**True:** between that press and any audio arriving, iOS shows **two** system dialogs —
Speech Recognition, then Microphone. The track was started at `listen()`, so it ran the
whole time the learner was reading prompts they had to answer. Driven on the Simulator,
a twelve-word run was **on word 8 by the time the second dialog was dismissed**: seven
words "missed", none of them by the learner, produced by the app's own timer.

The feature exists to never tell a learner they got something wrong when the machine
was at fault. It did exactly that, in its first minute, from the one direction nobody
had thought to guard — not the recogniser, the app.

**The rule:** *when a browser API can interpose a dialog, the clock starts at the event
that proves it is over, not at the call that asked.* `start()` is a request;
`onaudiostart` is an answer. The same shape applies to anything gated on a permission —
camera, geolocation, notifications, clipboard — and the tell is that the API has a
"started" event *separate* from the method that starts it. That event exists precisely
because the gap is real.

**Corollary, learned twice in one file.** Arm on the event **once per run**, not once
per session. The recogniser stops after every pause and has to be restarted, so a
per-session reset would have handed the learner a fresh deadline every time they
stopped talking — a bug that would have made the game *easier* and been correspondingly
hard to notice.

**And the reason this was found at all:** it is invisible in the browser pane, which
never shows a permission dialog and where `requestAnimationFrame` is suspended anyway,
so the track does not move and nothing looks wrong. The pane also reported
`clientWidth: 0` for the accessibility-size check in the same session, which is the
false negative already on this list. **Two instruments, one session, both blind in the
same direction: flattering.**

---

## A frame that waits for visibility is a frame that never comes *(added 2026-09-25)*

**Believed:** the sky's paint loop could skip work while `document.hidden`, since
nobody is looking. **True:** the first paint was *inside* that gate, so a sky mounted
in a background tab — or in the browser pane, which runs hidden — painted nothing at
all: a blank 300×150 canvas with a correct `aria-label` over it. It looked like a data
bug and was chased as one.

**Rule: paint one correct frame unconditionally, at mount and on `visibilitychange`;
gate only the *loop*.** rAF already throttles itself in a hidden tab; your code must
not add a second, stricter throttle on the first frame. This is §7's safety rule
applied to canvas: an animation may not hide content, and "not yet painted" is hidden.

**Corollary — seeding test data into a running app.** A synthetic learner written to
IndexedDB from the app's own page was overwritten within a second by the app's
persist of its in-memory state. Write test state from a page on the same origin where
the app is *not* running (e.g. open `/lexi/data/freq.json`, then dynamic-`import()`
the idb and ledger modules), then navigate to the app.

**And one the tests caught first.** The replay camera frames on a quantile of the lit
stars' radii so one outlier cannot throw it out. Rounding the rank to nearest made the
0.92-quantile of six items the *maximum* — the outlier itself. A robust statistic on a
small sample degenerates to the extreme; take the floor rank, and test it at small n,
which is where the camera spends its first second.

## Ten thousand cards, and what the gate let through *(added 2026-09-25)*

**A FAIL was committed.** Batch 2 of the 10k push was committed with `corpus:validate`
failing (*der Pole*, a Polish man, collided with *der Pol*, whose plural is *die Pole*).
The fix was a form ruling; the rule was a land script that commits only on PASS. **Then
that script failed silently:** under `set -e`, `OUT=$(npm run corpus:validate)` exits the
script the moment validate exits non-zero, so the else branch that prints the errors never
ran. Nothing bad was committed, and nothing said why. *Rule: a guard that refuses
without saying why is half a guard — capture with `|| true`, then branch on the output.*

**"Already in corpus" compares headwords, not lexemes.** *die Ersparnis* passed the gate
because the existing card is headed by its plural, *die Ersparnisse*. *Rule: a coverage
check has to know that a card can be headed by a plural, a `der/die` pair or a
government form; the miner's `covered()` now does.*

**Derived data goes stale without a sound.** After +3,179 cards, `freq.json` covered
54.7% of the corpus and a rulings test failed. The ranker's input,
`scripts/corpus/data/kernwortschatz.tsv`, is gitignored and was missing from the main
checkout (it was in an old worktree). *Rule: run the whole suite after a batch, not
after the tenth; a corpus change is a code change to everything derived from it.*

**Wiktionary's plural is not always the learner's plural.** The gate filled *die Sekte*
for *der Sekt* (a real plural, "kinds of sparkling wine", which reads as "sects"), plus
*die Schachs* and *die Hardwares*. It is right about the dictionary and wrong about the
question. *Rule: read the gate's plural lines before `--write`, and mark mass nouns
`nur Singular` through `fix-authored.ts`.*

**The matcher's blind spots are rejections of correct German, not errors.** Separable
participles (*bereitgestellt, abgeschafft*), irregular strong forms (*verdorben,
erwiesen*), e-drop adjectives (*flexible, übler*), hyphenated compounds and ambiguous
plurals are not resolved to their headword, so a correct example is refused. Write the
infinitive after a modal, or the uninflected form, and the example passes. This is a
coverage gap in `lib/inflections`, not a reason to loosen the gate.

## A refusal that protects one case silences the common one *(added 2026-09-25)*

**Believed:** "where wiktionary lists two plurals they mean different things, so a
human must choose" (`verify.ts`, `fetch-plurals.ts`). **True:** that holds for
*Wörter/Worte* and *Stare/Stars*, and it is false for *Pizzas/Pizzen*, *Kommas/Kommata*
and *Fachleute/Fachmänner*. The refusal left 105 nouns with no plural, and nobody ruled
on them, so the rare case cost the common one its drill. The same pass
found the Countries shortcut proposing *nur Singular* for *der Pole* because the
sector also holds people. **Rule:** when a guard refuses a whole class, count what it
refuses and read ten of them. If most are the easy case, split the class by the
evidence the source already carries (here: sections, headline qualifiers, sense
lines), and send only the remainder to a human.


## A `flex-1` is only as tall as its parent lets it be *(added 2026-09-25, panel round 3)*

**Believed:** the Üben card "takes the space genuinely remaining" — its own comment said
so, `SwipeCard` was `flex-1 min-h-[16.25rem] max-h-[28.75rem]`, and a guard test pinned
that class string.

**True:** two ancestors between it and the bounded stage were content-sized (the
header-and-stage wrapper was a plain block; the `card-in` wrapper was a flex column
without `flex-1`), so there was never any free space for it to grow into. The card sat
on its 260pt floor on every phone, clipping its own example, while the column around it
was centred with empty paper above the header and below the buttons. The panel's
screenshots measured the card at ~258pt; making both wrappers `flex-1 min-h-0` grew it
to ~296pt on the same iPhone 17 Pro in Safari with no other change.

**Rule:** a size class is a request, not a measurement. When a layout claims to fill
space, check the rendered height on the simulator — and walk every ancestor up to the
one with a definite height: each must itself be a growing flex item, or the claim is
decoration. A test that pins the class string cannot see this.

## "The minifier will drop it" is a claim about a bundle — open the bundle *(added 2026-09-26, panel round 3)*

**Believed:** a `VITE_STORE_BUILD` flag, being a literal after the build, would make the
store bundle *not contain* the story code — the first draft of `lib/platform.ts` and
`vite.config.ts` said so in their comments, and the commit message repeated it.

**True:** the checks are calls (`storiesAvailable()`), and the minifier does not inline a
function's return value into its callers. A `VITE_STORE_BUILD=1` build's main chunk
still contained the tagesschau endpoint. The stories are unreachable in that bundle,
not absent — which is all the store rule needs, but not what the comment promised.

**Rule:** dead-code elimination is a property of the output, not of the source. Before
writing "the branch is dropped", build it and grep the chunk for a string only that
branch contains.

## A cache keyed by file name inherits the filesystem's idea of equal *(added 2026-09-26)*

**Believed:** "the Wiktionary lookup is case-insensitive, so noun/verb homographs clash"
(*Kollektiv/kollektiv*, *Schrecken/schrecken*, *Elend* reported as an adjective) — a
property of the dictionary, worked around by dropping cards all through the 10k push.

**True:** de.wiktionary is case-sensitive. The gate cached each page as
`<title>.txt`, and macOS's filesystem is not: `Elend.txt` and `elend.txt` were one file,
so whichever page was fetched first answered for both. A phrase gate looking up *Noch*
and then *noch* found the capitalised miss cached and reported "no entry for noch".

**Rule:** a cache key that goes through a filesystem is only as distinct as that
filesystem's names. Encode what it would fold (the cache now marks every capital), and
when migrating an old cache, trust an entry only if it can prove what it is — a page
whose own heading matches the title is reused, anything else is fetched again.

## A dry run must not write its durable record *(added 2026-09-26)*

**Believed:** `corpus:relevel:a1` was safe to run without `--write` to see what it would do.

**True:** it rewrote `scripts/corpus/a1-rulings.tsv` — "the durable record" of every A1
promotion — on every run that found something to promote. A second pass over a grown
corpus found 4 and replaced the 162 recorded rows with those 4, on a dry run. An
earlier fix had covered only the case where it found nothing.

**Rule:** a script's dry run writes nothing, including its logs of record; and a record
is merged, never regenerated from one run's findings.

## A card id lives in more places than the corpus *(added 2026-09-26)*

**Believed:** moving a card to another level means changing its id in `vocab.json`,
`provenance.json` and `src/data/idmap.ts` — the three places `relevel-a1.ts` names.

**True:** `scripts/corpus/form-rulings.ts` names cards by id too (`keep voc:A1:warten`
beside `voc:B1:warten auf + A`). After the rebalance moved `warten auf + A` to A2 the
ruling pointed at a retired id, stopped ruling, and validate failed on the collision it
had settled. And two derived files keyed by id went stale without a sound —
`inflections.json` (not rebuilt since before 3,200 cards landed) and `freq.json` — until
tests caught them.

**Rule:** before moving an id, `git grep` for it across the repo, not a list of known
holders. After any corpus change run `corpus:split`, `corpus:freq`, `corpus:inflections`
and the whole test suite, not only `corpus:validate`.

## The browser pane is shared with every agent in the session *(added 2026-09-26)*

**Believed:** a `javascript_exec` in the browser pane inspects the app I just started on
port 5183.

**True:** a reviewer agent working in its own worktree had navigated the same pane to its
own dev server on port 5197. The check fetched a pictogram file that did not exist in
that worktree, got the SPA fallback, and "proved" the feature broken.

**Rule:** assert `location.port` (or the origin) at the top of every pane check while
agents are running, and prefer the simulator for anything that must be *seen*.

## Union-merging code is not resolving a conflict *(added 2026-09-26)*

**Believed:** conflicts where both sides only *added* — CHANGELOG bullets, new
`describe` blocks — resolve by keeping both sides.

**True:** for prose it did. For `sw.test.ts` the conflict boundary fell inside a block,
and "ours then theirs" produced a file that ended mid-function ("Unexpected end of
file"); the suite reported *no tests* rather than a failure, which is easy to read past.

**Rule:** keep-both is for append-only prose. For code, rebuild the file from one side and
paste the other side's whole unit in, then run that file's tests and read the count.


## A shared tool is shared *(added 2026-09-26)*

**The Browser pane's tabs are not yours.** During the panel review ten agents worked at
once. A script run in "the" tab to render the share card landed on a page another agent
had just navigated to on its own dev server — and moved that page to `#/progress`. No
harm done, and only noticed because the tab's title and port had changed under the next
call. *Rule: when several sessions run, open your own tab (`tabs_create`) and pass its
`tabId` on every call; read the tab's URL before trusting a result from it.*

**A number drawn into a picture is a number nobody re-reads.** The same review found the
meta description a third stale because a count was typed into `index.html`. The link
preview it replaced was about to repeat the mistake in pixels. *Rule: public counts
arrive as build-time tokens (`lib/publicCopy.ts`) and images carry no counts at all.*

**CoreSVG (`sips`) ignores `<tspan>` positions inside a `<text>` that has none of its
own** — three headline lines rendered on top of each other at y≈0, off the canvas. It
also drops a quoted family in a `font-family` list (`'New York', Georgia` fell back to
Helvetica). *Rule: one `<text>` per line, unquoted family names, and look at the PNG.*

## CI builds from git; the deploy builds from the upload *(added 2026-09-27)*

**Believed:** CI green on `main` meant the deploy would build — CI runs the same
`npm run build`.

**True:** CI checks out git; `vercel deploy` uploads the working directory minus
`.vercelignore`, which excludes all of `scripts/`. The marketing branch made
`vite.config.ts` import `scripts/marketing/publicCopyPlugin.ts`, so every deploy after
the panel merge failed with "Could not resolve" while CI passed.

**Rule:** anything the build imports must survive `.vercelignore` —
`scripts/vercelignore.test.ts` now checks every relative import in `vite.config.ts`.
And a green CI is not a deploy: read the deploy's own build log before saying it shipped.

**Again, 2026-11-21.** `npm run build` gained `node scripts/pages/build.ts`, and the
deploy of 1934d5e failed with "Cannot find module" while CI, the local build and the
pre-push checks all passed. The test guarded what `vite.config.ts` imports, not what
the build script runs, so it was a one-instance rule. Production stayed on 119c5a6;
nothing broke for learners. **Rule, widened:** the test now reads `package.json`'s
`build` script and checks every file it runs, and the files those read beside them.

## A model of a matcher is a second matcher, and it drifts *(added 2026-10-02)*

`node scripts/costs.ts` §5 reported the deploy upload as **1,767.2 MB of 100 MB, 4,790
files**, a deploy that cannot exist: production at `e064a34` had been built from that
same `.vercelignore` five days earlier. The script re-implements the ignore file by
testing each pattern against a bare *file name* (`^scripts/.*$` against `scripts`),
which was true while every pattern was a bare name. The 2026-09-27 deploy fix turned
`scripts` into `scripts/*` plus two negations, so the copy now ignores nothing under
`scripts/` and counts the 1.6 GB of corpus dumps the real CLI never sends. CI cannot
notice, because nothing fails on a number that is only printed.

**Rule: a script that predicts another tool's behaviour is a second implementation of
that tool, and it goes stale the first time the input uses a feature the copy lacks.**
Either call the tool itself (`vercel build` or a dry listing) or test the copy against
the pattern shapes the input really holds, the way `vercelignore.test.ts` does for the
config imports. Until it is fixed, treat §5 as unreliable whenever `.vercelignore` has
a `/` or a `!` in it.

## A function that looks stateless can be holding a gigabyte *(added 2026-10-02)*

**Believed:** `predict({ text, voiceId })` from `@diffusionstudio/vits-web` was a pure
call. Text in, WAV out, safe to call as often as needed. Walk mode called it once per
clip, and so did the HD voice on every speaker tap.

**True:** every call reads the 63 MB model out of storage and builds a **new**
`InferenceSession`. Nothing releases it, so each one keeps the model's weights in
onnxruntime's WebAssembly heap. A few taps never showed it. Hören's first 30-minute
programme needed ~150 clips and died on the iPhone simulator with *"Can't create a
session. failed to allocate a buffer of size 63531379"*. On the next load of the same
tab it failed on the first clip, because the process still held the earlier heap.
Walk mode had shipped with the same leak at a smaller dose.

**Rule:** before calling a library function hundreds of times, read what one call
allocates. Then run it at the real count on the real device class, not three times on
a desktop. `lib/tts.ts` now builds one session per voice and keeps it, using the
library's own pinned parts. A 60-word programme then renders in about half a minute.

## Text you did not write is an instruction channel unless you close it *(added 2026-10-04)*

**Believed:** the tutor's prompt was safe because the system prompt said what to do.
The article was "just the input".

**True:** `lib/ai.ts` put the article's title, paragraph and sentence into the user
message as plain lines, with nothing marking them as material rather than requests. A
news story is text from the web. Any sentence in it saying *ignore the above* sat in
the same channel as the learner's real request. The output was trusted too: whatever
came back went on screen.

**Rule:** untrusted text goes into a model as **data**:
- inside tags;
- with the characters that could close the tag defused;
- under a system rule saying the tags never hold instructions.

Validate the reply against what it claims to quote. Put the provider key where page
script cannot read it, and the prompt where the page cannot write it. `api/tutor.ts`
does all four, and `tutor-server.test.ts` proves each guard fails when removed.

## A swipe that passed on the simulator felt broken in the hand *(added 2026-10-11)*

**Believed:** swipe-to-grade worked, because two simulator swipes on 2026-10-11
committed and advanced.

**True:** the card had `dragElastic={0.6}` against `dragConstraints={{ left: 0, right: 0 }}`,
so it moved at 60% of the finger, and the 90px commit needed about 150px of thumb.
The simulator's scripted swipes went 220px and crossed the bar easily. A real thumb
mostly fell short and the card sprang back, and a grade on release made the card
vanish with no exit. The owner's screen recording showed it as "twitchy, almost
glitchy".

**Rule:** a gesture that gets scripted and a gesture that gets felt are tested
differently. Script a *slow, short* drag too, about 100pt at 0.5s, because that is
the real thumb's motion. And never put elastic against a zero constraint on
something meant to be dragged *off*: it is a rubber band, and the hand reads it as
resistance.

## A headword is not a lemma *(added 2026-10-12)*

**Believed:** every verb card had attested inflections once `corpus:inflections` ran,
so an article's *erwies* or *hinzuweisen* would light up whenever the card existed.

**True:** `inflections.ts` keyed cards by `term` with only the article stripped. A
card's term is shaped for a flashcard — `sich erweisen`, `hinweisen auf + A` — and no
Wiktionary headword is spelled like that. So **all 104 reflexive and all 34 governed
verbs had zero attested forms**, while 1,759 of 1,909 verbs looked covered. Found by
running a real article through the new `corpus:textcov`: three dark tokens whose
cards existed (*erwies*, *hinzuweisen*, *weiterzuentwickeln*).

**Rule:** anything that asks a dictionary about a card asks with `lookupLemma` (or
`government().lemma`), never with `term`. `lib.ts` has said so since August; the
inflections builder predated it. And measure a coverage tool on *running text*, not
only on word lists: a list hands you lemmas, and that hides every bug in getting
from a form back to one.

**And the fix had its own version of the bug.** Keying on the lemma gave the forms to
*every* card sharing it, and first-wins handed them to whichever came first: **287
tokens moved owner** on the first rebuild — *bat* from *bitten* to *bitten um + A*,
*litt* to *leiden (unter)*, *bessere* from *gut* to *sich bessern*. Measured by
diffing the matcher over every newly attested form, old table against new. Now a
pattern card gets attested forms only when it is the sole card for its lemma, and a
reflexive card never takes a form the adjective path claims; seven owners still
change, and each was read (lowercase verb forms beating noun plurals, by design).
**Rule, sharpened:** a change to what the matcher indexes is measured as *who owns
each token, before and after*, not as a hit rate — a rate can stay flat while 287
tokens change hands.

## `str.replace` with an empty needle writes everywhere *(added 2026-10-14)*

**Believed:** slicing a block out of `index.css` between two anchors and replacing
it was safe, because both anchors existed.

**True:** the anchors were in the opposite order to the one assumed, so the slice was
empty — and Python's `s.replace('', block)` inserts `block` between *every character*.
The 68 KB stylesheet became 5.7 MB in one call. It was caught because the next `grep`
printed megabytes, and nothing had been committed; `git checkout` and a re-apply fixed it.

**Rule:** an edit script that replaces a computed slice asserts, before writing, that
the needle is non-empty, occurs exactly once, and that `start < end` with a sane
length. Prefer the Edit tool for anything that is not mechanical.

## The owner's phone is the largest, newest screen the app will meet *(added 2026-10-14)*

**Believed:** the session fitted, because it fitted on a 17 Pro at default text and
the card's bounds were already in `rem` "so they survive Dynamic Type".

**True:** a friend's first session, on an iPhone 13 mini at **Extra-Extra Large**
text, put both grade keys under the tab bar. The card's 16.25rem floor came to
~340pt — `rem` scaled the floor with her text while her screen stayed 375×812, so the
column overflowed. Measured her text size from her screenshot (tab labels 64pt wide
against 52pt at default), reproduced it with `simctl ui … content_size`, and the drills
overflowed too: four answer keys plus a prompt cannot fit 650pt at that size, at any
padding.

**Rule:** before believing a layout, drive it on the smallest current phone at a large
text size — `xcrun simctl create` a 13 mini or an SE, then `simctl ui <id> content_size
extra-extra-large`. Floors are capped by the viewport (`min(…rem, …svh)`), and anything
that still cannot fit must be *reachable*: the session scrolls the item's end above the
tab bar on mount and on growth. `review-structure.test.ts` pins both.

## A new card can steal its neighbour's forms *(added 2026-10-17)*

**Believed:** adding *die Schwere*, *die Moderne*, *die Leere* — quality nouns the
gate verified, each with its own correct example — could only add coverage.

**True:** the moment they shipped, *in schweren Zeiten* resolved to *die Schwere*,
*Moderne Geräte* to *die Moderne*, *Leere Flaschen* to *die Leere*. The dative-plural
fallback (*-n* stripped, noun accepted) and the sentence-initial capital both handed
the adjective's forms to the new noun. The gate cannot see this: it checks that the
new card's *own* examples light up, not what the new card takes from everyone
else's. It surfaced only when ownership over *every* shipped example was diffed
against `HEAD`.

**Rule:** after a corpus batch, diff token ownership over all shipped examples
against the last commit — old corpus and inflections from `git show HEAD:…`, new from
disk, the same matcher for both — and read every row where a token moved from an old
card to a new one. Gaps filled (`∅ → new`) are the point; `old → new` is either a fix
or a theft, and only reading the sentence says which.

## A failing floor is a finding, not a threshold *(added 2026-10-17)*

**Believed:** `rulings.test.ts` failing at 74.5% ranked against a 75% floor was the
corpus outgrowing an arbitrary number, so the floor could be reframed around A1–B1.

**True:** the floor was doing its job. 2,613 cards had no rank and sorted in build
order inside their band — *sieben*, *zehn* and *die Haltestelle* among them at A1 —
and the hand-authored C1 families made it worse. A rank existed for nearly all of
them in the Leipzig list the provenance tier already came from. Adding that tier
took coverage to 96.9% and A1 to 95.5%; lowering the floor would have shipped the
gap.

**Rule:** when a coverage test fails after the corpus grows, ask what the uncovered
rows are before touching the number. A floor is lowered only with a measurement of
why the uncovered rows do not matter, written next to it.

## `\w` is ASCII, and the government strip was copied four times *(added 2026-11-10)*

**Believed:** `.replace(/\s+\w+\s+\+\s+[ADG]$/i, '')` folds a governed card to its
lemma — `achten auf + A` → `achten` — and the checklist's rule about `\b` covered it.

**True:** `\w` stops at *ü*, so every card governed by **für** or **über** kept its
tail (`nachdenken über + A`, `sich eignen für + A`, `sich interessieren für + A` …),
and the five bare prepositions written `wegen + G`, `dank + G`, `statt + G`,
`während + G`, `innerhalb + G` have no word for `\w+` to eat at all. Fifteen cards.
The pattern lived in `freq.ts` (no rank, so they sorted last in their band),
`kernwortschatz.ts` and `candidates.ts` (reported as owed), and `asr-match.ts` (the
spoken lemma kept its `+ A`). It was found only because the new exam-coverage check
copied the line, called `wegen` and `nachdenken` missing, and the authoring gate
refused the second `nachdenken` on its example — a batch had `wegen` in it and the
gate would have **written** that one, as a twin of `wegen + G`.

**Rule:** the checklist line about `\b` is about `\w` too — over German text use
`\p{L}` with the `u` flag. And a normalisation that exists in more than one file is
one bug in several places: when a comparison of headwords says a common word is
missing, check the fold before the corpus.

## A new check relearns the old check's lesson *(added 2026-11-10)*

**Believed:** matching Goethe's lists on the article-stripped lemma was enough for a
coverage number.

**True:** `relevel-a1.ts` had already written down why not, in a comment — `der Dank`
finds the preposition `dank`, `das Lokal` the adjective `lokal`, `reisen` the noun
`das Reisen`. The first run of `corpus:examcov` had no part-of-speech guard and
reported all three as covered; with it, `singen`, `reisen`, `fotografieren`, `tief`,
`das Leben` and `der Wert` turned out to have **no card at all** — only their
nominalised or same-spelled twins did.

**Rule:** before writing a second instrument over the same input, read the first
one's header. The guard that cost a session to find is in a comment, not in a library.

## A fallthrough `else` is an enumeration with one case missing *(added 2026-11-13)*

**Believed:** the session renders three drill kinds, so `gender ? … : plural ? … :
<RecallItem>` in `Review.tsx` is complete — the scheduler only weaves those three.

**True:** the *orphan* path does not go through the scheduler's three. It resurfaces
any due `gym:<mode>:<id>` whose mode is in `MODE_TAG`, and since 2026-09-06 the
practice sheet has been writing `gym:reverse`, `gym:cloze`, `gym:usage` and
`gym:synonym` schedules. So a word practised once in the sheet came back days later
in Üben as a **typed recall** — under the caption "Drill", for a word that may never
have been known, graded onto the *recognition* card's schedule. Found by reading
where a tenth mode would have to be registered, not by a failing test: nothing
enumerated the modes the session can be handed.

**Rule:** the checklist's line on enumerations applies to a ternary chain too. When
a union grows, grep for every `: <Default` and every `Record<string, …>` beside it —
a `Record<Mode, …>` fails the build when a case is missing, and a fallthrough ships.

## Moving a layer moves it for every caller *(added 2026-11-13)*

**Believed:** search works — type a word, tap the card Lexi teaches, read its entry.

**True:** on 2026-09-06 `Layer` stopped being a `fixed z-[200]` portal on `body` and
began rendering into `#layer-root` at `z-40`, *inside* the shell, so the bars stay
visible. `SearchSheet` stayed a `fixed inset-0 z-[190]` portal on `body`, and it
opens `WordDetail` — a `Layer`. So for two months the entry opened **behind** the
sheet that asked for it: tapping a search result did nothing a learner could see.
No test fails, because the dialog is in the DOM with the right label; the browser
pane cannot see it either. It was found by trying to reach a word on the simulator.

**Rule:** when a shared container changes where it mounts, list every component
that renders it and ask what is on top of each one. And "is in the document" is not
"is on screen" — a test for an overlay has to ask what covers it.

## A `src` line is a claim that the source was read *(added 2026-11-14)*

**Believed:** *der Totschlag* has the plural *die Totschläge*, rare but real, so the
guarded fix for a new card's empty plural could say so and cite the dictionary page.

**True:** the page was not read before the row was written. de.wiktionary gives
`Nominativ Plural=—` and `{{kPl.}}` — no plural — which is why the gate had left the
field empty in the first place. The row was applied with a `src` naming a page that
says the opposite, and was caught only because the other three rows in the batch
prompted a look. The gate refuses a fact it cannot verify; `fix-authored.ts` trusts
whoever writes the batch, so the rule "facts are looked up, never written" has
exactly one enforcement point there, and it is the author.

**Rule:** fetch the page before writing a `src` for it, and paste the line that
decides it into the `src`. An empty field the gate left empty is a finding about the
dictionary, not a blank to fill from memory.

## The comment said "a lemma always wins"; the loop said "whoever came first" *(added 2026-11-14)*

**Believed:** `buildMatcher` indexes base forms before inflections — its own comment
says *"Base forms first, so a lemma always wins over another word's inflection"* —
so *Der Zeuge* resolving to *das Zeug* (plural *die Zeuge*) had to be the plural's
fault. On 2026-11-10 the plural was "fixed" to `nur Singular`, against a dictionary
page that says *Zeuge* and marks no sense singular-only.

**True:** the loop added each card's headword **and its plurals in the same pass**.
A card earlier in corpus order claimed its plural before a later card's headword
was ever offered, and `add` is first-wins. The comment described the design; the
code implemented it only within one card. The corpus was edited to work around a
matcher bug, and the edit overrode the dictionary to do it.

**Rule:** when a card "needs" a fact changed so that the matcher behaves, the
matcher is the suspect. And a comment that states an invariant is a claim to test,
not a description to trust: write the two-card case it implies.

## The filter the app chose overrode the word the learner chose *(added 2026-11-14)*

**Believed:** a bookmark is an instruction — VISION says so, the feed says so, and
`buildBriefing`'s own comment says a scheduler that then taught something else
"would be telling them their attention does not count".

**True:** the saved words were looked for **inside the level filter**. Placement
narrows that filter to A1…placed, and search, the feed's entry and the text scanner
all let a learner save a card from any level. So a learner placed at B1 who saved
the C1 words from their class was never taught one of them, with nothing on screen
saying so; and the scanner's *Study these N* dropped the same words on the way into
the session, because a custom id list "honours levels". Four tests written against
the premise failed before a line was changed. Found from the outside — by asking why
somebody with 157 of their class words already in the app was learning them in a
chat instead.

**Rule:** when two of the app's own rules meet, the one the learner stated wins over
the one the app inferred — and the place to check is every `filter(inLevels)` on a
path that begins with a deliberate press.

## The scroller outlived the route *(added 2026-11-14)*

**Believed:** `App.tsx` said so in a comment — "a route change puts a fresh scroller at
the top". The route container is keyed, so it remounts on every navigation.

**True:** the container remounts; the element that *scrolls* is `<main>`, and nothing
ever remounts that. Measured: Fortschritt scrolled to 1500, tap *Themen* → Themen opens
at 596, its own maximum, i.e. at the bottom. Themen's index → a group kept the same
offset, so a group opened on its sixth deck. Every tab and every drill-in landed
wherever the last page had been left. Found by driving the app; the comment had been
true once, when the keyed element was the scroller.

**Rule:** a comment about what the browser will do is a claim. Read `scrollTop` after
the navigation — and when a container is keyed "so it resets", check that it is the
container holding the state.

## `line-clamp` is a `display`, and it replaced the one that was there *(added 2026-11-14)*

**Believed:** `short:line-clamp-1` on the "why this card" line trims it to one line
on a short phone.

**True:** `line-clamp` sets `display: -webkit-box` with a vertical orient, and that
line was `display: flex` — icon, then sentence. Under 700pt of viewport height (every
iPhone in Safari, no desktop pane) the row became a column and the clock sat on a line
of its own above its sentence, off-centre. Shipped 2026-10-14 with the `short:` variant.

**Rule:** clamp the text, never the row that holds it. `dynamic-type.test.ts` now
refuses a `flex`/`grid` element that also carries `line-clamp`.

## `touch-action` on the button does not cover the tap after it *(added 2026-11-14)*

**Believed:** `button { touch-action: manipulation }` removes double-tap zoom from
the app.

**True:** it removes it from *a button that is there when the second tap lands*.
Fourteen quick taps on *skip* zoomed the session to 1.6×: every other tap arrived while
the control was inert or being replaced, so its target was the page, and the page had
no rule. The primary loop is two keys in the same place — *Show answer*, then *Knew
it* — which is a double-tap by construction.

**Rule:** a gesture you want gone from the app is switched off at the root, not on
each control. `manipulation` still allows pinch-zoom, which is the one that matters
for accessibility.

## A press and a scroll start the same way *(added 2026-11-14)*

**Believed:** tapping a star in *Dein Deutsch* selects it.

**True:** the canvas selected on `pointerdown`. On a phone the sky is most of the
screen, so the drag that scrolls past it began on it: a random word was selected, a
haptic fired and a panel opened under the thumb mid-scroll.

**Rule:** select on `click`. `pointerdown` is for things that must answer before the
finger lifts, and choosing is not one of them.

## The answer above the question, a third time *(added 2026-11-14)*

**Believed:** the practice sheet's header was safe — the article was taken out of it
in September and the preposition on 2026-11-13, each with a comment saying why.

**True:** both fixes removed one *field*. The header still printed the headword through
*Find it*, *In a sentence* and *Recall*, whose answer **is** the headword: "Which word
is it? — without", under a header reading *ohne*.

**Rule:** when the same defect is fixed twice by naming a case, the third fix is to
derive it. The header now asks the step what it is asking for.

## A word wider than its card, and a ruler held at the wrong size *(added 2026-11-14)*

**Believed:** `break-words` keeps a long headword inside its card.

**True:** it does, by breaking it at any letter: *der Bundespräsiden / t*. And the
first count of how many cards that touched was wrong by 2.8×, because the probe
measured Fraunces at 100px. The face has an optical-size axis and is **16–17% wider
per em at 34–46px** than at 100px. Measured at the sizes the app draws, on a 390pt
phone at the iOS default text size: 758 headwords broke mid-word in the feed, 410 on
the session card, 138 in the entry, 30 as a drill prompt.

**Rule:** measure type at the size it is set. `scripts/probe/headword-fit.js` is the
instrument, and `lib/fit.ts` carries its table.

## A hot reload is a remount *(added 2026-11-15)*

**Believed:** the recap undercounted a session — 3 new words learned reported as
*New learned 0*, two drills as one — so the counters were resetting mid-session.

**True:** I had edited `drills.tsx` while that session was open on the dev server.
Fast Refresh cannot keep state for a module that exports non-components, so it
re-executed the importers and remounted `Review`, which restored the queue position
from storage and started its counters from zero. Driven again with no edit in between,
the recap was right. A temporary log and a second run in the pane separated the two
before anything was "fixed".

**Rule:** don't edit source while a stateful flow is open on the dev server you are
judging it on — or start the flow again after the edit before believing its numbers.

## A stored count is a cache of the corpus, and nothing invalidated it *(added 2026-11-15)*

**Believed:** `sectors.json` holds each sector's card count and levels.

**True:** it held them as of the last script that rebuilt it. `authoring:new` and
`fix-authored` add cards and never do, so 215 of 274 counts had drifted — the word map
offered *Communication (156)* for a sector of 228 words, and deck level ranges left out
every C1 card added since. Nothing failed: the numbers were plausible.

**Rule:** a number derivable from the corpus is derived where the corpus is loaded,
not stored beside it. Where it must be stored, the tool that changes the corpus
rebuilds it, and `corpus:validate` checks it.

## A sticky offset inside a padded scroller cleared the bar twice *(added 2026-11-19)*

**Believed:** `sticky bottom-[var(--bar-b)]` inside the layer's scroller would hold the
film's *Weiter* just above the tab bar. **True:** on iOS Safari it floated about 80pt
above it: the offset was measured inside the scroller's `padding-bottom`, which is
already `--bar-b`, so the clearance applied twice. (Engines have disagreed on this;
the pane was not checked, which is the point — do not depend on it.)
**Rule:** a control that must clear the bars is positioned against the box the bars
sit in (`Layer`'s `footer`), never made sticky inside a padded scroller.

## A tap during a draggable's entrance froze it *(added 2026-11-19)*

**Believed:** a layer that slides in and is draggable to dismiss always arrives.
**True:** motion's drag stops the running animation on pointer-down, and a tap never
becomes a drag, so nothing restarted it: pressing *Weiter* as a film opened left the
panel a third of the way across the screen. Every layer had it; the film made it
likely. **Rule:** a drag that can interrupt an entrance is enabled only once the
entrance completes (`onAnimationComplete`).

## One baseline-aligned grid did not grow its rows on WebKit *(added 2026-11-19)*

**Believed:** a `grid-cols-[1fr_auto_1fr] items-baseline` grid of buttons would lay
out three wrapped clauses per side. **True:** on iOS Safari the rows kept single-line
height and the clauses printed over each other.
**Rule:** rows whose items can wrap are their own top-aligned grids — and long content
is played on the simulator, not inferred from the pane.

## Reserving every film card for its unit stole the A1 words *(added 2026-11-19)*

**Believed:** reserving each film's cards for its unit first would stop two units
teaching one word. **True:** it handed *fragen* and *helfen* — set beside *eine Frage
stellen* in the C1 FVG film — to a C1 session and took them from the A1 units.
**Rule:** a claim across units needs a direction (course order) and a floor (a card two
levels below the unit is scaffolding, shown and not taught).

## A film quotes the example, so the example's sense is now a claim *(added 2026-11-19)*

**Believed:** a card's examples were checked by the gate. **True:** the gate proves an
example contains an inflection of the headword — *steigen*'s "Ich steige aus" passes
(it is *aussteigen*, glossed "I fold"), as do *halt*'s "Halt!" and *wohl*'s "Lebe wohl".
Nobody looked while the examples sat behind a card's back face; a film that quotes one
asserts it. **Rule:** a surface that puts examples in front of learners checks the sense
of each one it uses, and fixes the misfits through `authoring:fix`.

## A negative check matched "boolean" *(added 2026-11-19)*

**Believed:** `expect(src).not.toMatch(/lean/i)` proved the C1 switch was gone from
`Kurs.tsx`. **True:** it fired on `boolean`. **Rule:** a "must not mention" check names
the identifiers (`courseLean`, `LeanPicker`), never a substring of English.

## The budget was red on `main`, and `main` was deployed *(added 2026-11-19)*

**Believed:** the boot-set budget passed at a360957, the commit production runs.
**True:** a build of a360957, made this session, measures 848.2 KB against an 820 KB
ceiling — it shipped failing. **Rule:** `node scripts/budget.ts` is part of the deploy
checklist, and a red budget is fixed or raised in its own commit before the next deploy.

## Trailing whitespace inside an inline-block collapses *(added 2026-11-19)*

**Believed:** `<span style="display:inline-block">{gender} </span>{word}` sets a space
between the article and the word. **True:** the space is the last thing on the
inline-block's own line, so it collapses — every film's gender reveal read
"dasAbendessen". **Rule:** a space between inline-block pieces goes outside them.

## A button shrink-wraps a size container to zero *(added 2026-11-19)*

**Believed:** a fitted headword (`GenderTerm fit`) inside a `block` button takes the
button's width. **True:** `.hw-box` is `container-type: inline-size`, which gives it no
intrinsic width, and a button sizes to its content even as a block — the measure was 0
and every trap beat printed "das Menü" one letter per line. **Rule:** every ancestor
between a fitted headword and a sized box gets an explicit width (`w-full`).

## A pair item that is a card's term becomes a taught card *(added 2026-11-19)*

**Believed:** a `pair` beat's columns are written German. **True:** `filmTerms` drafts
any item that is exactly a card's term into the unit's session, so a column of *darauf,
daran, darum* would have taught *darauf* with its wrong gloss "after". **Rule:** before a
film ships, print what it resolves to (`scripts/probe/course-survey.ts` lists the unit's
cards) and read every gloss a learner will be drilled on.

## Six personas found fifty bugs a green suite could not *(added 2026-11-20)*

**Believed:** 2,261 passing tests, a clean typecheck and a PASS from `corpus:validate`
meant the app was sound. **True:** six persona audits (a restorer, a fast typist, a
hostile paster, a night-shift traveller, a reader on a train, a VoiceOver user) found
about fifty real defects in an afternoon, three of them silent data loss (a stale
second tab overwrote the other's grades and undid a restore; a restore over the quota
half-applied and stopped all saving). The suite tests what somebody thought of; a
persona tests what somebody *does*. **Rule:** before calling a surface robust, run it
through a persona whose habits are not yours, and make each finding a test.

## A test can assert the bug *(added 2026-11-20)*

**Believed:** a fix that turns a test red has broken something. **True:** three tests
here encoded the defect being fixed: "flushes the hydrated map on pagehide" was the
idle tab overwriting newer data; "a run of at least three steps" counted a step that
rendered nothing; the reader probes asserted the crash. **Rule:** when a fix turns a
test red, restate what the test protects as *what it prevents* (the checklist's rule
for citations) before you make it green; if what it protects is the defect, rewrite it
to the new invariant and say so in the test.

## A writer that saves its whole copy is a race with every other copy *(added 2026-11-20)*

**Believed:** writing the whole in-memory card map on every grade and on `pagehide` was
safe because nothing else writes it. **True:** a second tab is something else, and so
is a restore made in another tab. **Rule:** a store a learner can open twice writes
only what it changed, merged into what is stored inside one IndexedDB readwrite
transaction (`idbUpdate`), which the browser serialises across tabs; and a tab that
changed nothing writes nothing.

## `toISOString().slice(0, 10)` is the UTC date *(added 2026-11-20)*

**Believed:** fixed in the store on 2026-09-09. **True:** five other files built day
keys the same way (session resume, Stats, the reminder, the goal date, the sky
replay), so Singapore mornings and Toronto evenings were a day off. **Rule:** a day key
comes from `localDayKey()`; grep for `toISOString().slice(0, 10)` and allow it only in
a download's file name.

## The simulator's text tool is not a keyboard *(added 2026-11-20)*

**Believed:** `text` types what it is given. **True:** it pastes through the clipboard,
mangles non-ASCII into Mac Roman (`ü` became `√º`) and drops everything after the first
newline. **Rule:** use the simulator for layout and touch; put content into fields
through the DOM (`form_input` in the browser pane) and read the result there. And the
dev server's base is `/lexi/`: open `http://127.0.0.1:<port>/lexi/`, or the page is blank.


## A test that reads the wall clock passes until it is run at midnight *(added 2026-11-20)*

**Believed:** the forecast test in `store-budget.test.ts` was deterministic, because it
creates every card it reads. **True:** it graded cards at the real time and read the
"today" column, and a Good grade's first step is minutes long, so at 23:51 every card
fell due tomorrow and the column read 0. The pre-deploy run caught it; CI runs in UTC
and would have hit it at 23:50 UTC. **Rule:** a test that reads a day bucket, a due
date or `localDayKey()` pins the clock with `vi.setSystemTime` at noon UTC, which is a
safe distance from midnight in every zone from UTC−11 to UTC+14. Rerun it with
`TZ=Pacific/Kiritimati` and `TZ=Pacific/Pago_Pago` to prove it.

## A mock that hands out the stored object makes two tabs one tab *(added 2026-11-21)*

**Believed:** the two-tab test for the blind-spot log proved the merge. **True:** it
passed with the whole-log write put back, because the mock's `idbGet` returned
`stored[key]` itself, so both "tabs" pushed into one array and every overwrite looked
like a merge. The card tests never saw it: cards are revived into new objects at boot.
**Rule:** a storage mock returns `structuredClone` of what it holds, as a real read
does, and a test of a concurrency fix is shown failing on the unfixed code before it
is believed.

## A conjugator check that read the wrong field *(added 2026-11-21)*

**Believed:** 137 reliable verbs disagreed with their attested tables. **True:** 104
were the check's: it joined a separable verb's *rief an* only when `separable` was set,
and that field is null for every verb built from the irregular table; and it missed a
participle spelled like the infinitive (*übertragen*), which the tables leave out.
Fixed, the count was 33, and all 33 were real. **Rule:** the class-2 rule held again.
Read three hits before the count; here the first three were all *sah durch*-shaped.

## A table that lists both forms attests the wrong one *(added 2026-11-21)*

**Believed:** `corpus:conjugate-check` at zero meant every reliable verb's Präteritum
and participle were right. **True:** it asked whether the generated form *is in* the
attested table, and Wiktionary lists the regional form beside the standard one
(*gehaut, gehauen*) and two verbs' forms side by side (*schuf, schaffte*). «gehaut»,
«gemahlt», «abgehaut» and *schuf* for *manage* all passed. The backlog line that sent
me there was wrong too: it said *schaffen* "drills *schuf*", and no drill asks the
Präteritum. **Rule:** a membership check against a list that can hold alternatives
proves *a* form, not *the* form. Flag the rows with two answers and rule them. Before
fixing a reported symptom, trace the path where it reaches the learner.


## A new overlay that `go()` does not know about outlives every tab *(added 2026-11-21)*

**Believed:** a word link (`#/w/<id>`) was done once it opened the entry and Back left
it. **True:** on the phone, tapping *Üben* under it moved the tab and left the entry on
top. `go()` and `returnTo()` close every overlay by name, and the comment above them
records the same miss for the saved-words sheet in September; the new `link` state was
not on the list. **Rule:** an overlay state added to `App` is added to both reset lists
in the same change, and checked by tapping a tab through it on the simulator.

## Hot reload splits a module-level stack in two *(added 2026-11-21)*

**Believed:** → did not close the entry, because the layer's key handler never ran
(the pane said the key arrived un-prevented). **True:** I had edited `Layer.tsx`
mid-test. Fast Refresh gave the feed a new module with an empty layer stack, while the
open layer had registered with the old one, so the feed saw no layer and the layer
thought it was not on top. A clean reload passed all four arrows first time. A second
false lead in the same hour: the pane suspends animation frames, so an exiting layer's
DOM node lingers after a correct close. **Rule:** after editing a module that holds
module-level state (`Layer`'s stack, the store), reload before testing a key or
gesture, and judge "did it close" by a screenshot, not by the DOM.

## An ignore pattern without a leading slash matches at every depth *(added 2026-11-21)*

**Believed:** `release/` in `.gitignore` ignored the build output folder. **True:** it
also ignored `scripts/release/`, so the release script and its tests were missing from
`git status` and would have been left out of the commit. **Rule:** an ignore line for a
root folder starts with `/`, and `git check-ignore -v` is run on a source path beside
it before the line is committed.

## A true etymology can point at the wrong meaning *(added 2026-11-21)*

**Believed:** a transfer line is safe once Wiktionary's etymology proves the relation
(*Brief* and *brief* both come from Latin *brevis*). **True:** eight shipped lines named
the very English word a learner mistakes the card for: *Brief · brief*, *wollen · will*,
*Rezept · receipt*, *Flur · floor*, *Gang · gang*, *Angel · angle*, *Brand · brand*,
*überall · overall*. "Related to English *brief*" under *letter* teaches the trap. The
same script printed all eight as false-friend candidates in the same run, and nothing
compared the two lists. A second slip in the same pass: BACKLOG said "170 of the 897
rows are compounds", joining two numbers from one report that count different things
(170 is compound nouns with both parts visible, out of 1,429). **Rule:** before
shipping a transfer line, read the false-friend candidates it overlaps (65 of the 171 still ship one
after this pass); a curated entry in `falseFriends.ts` removes the line on the next
`--write`. And a doc sentence that relates two numbers quotes the line that relates
them.

## A child's effects run before its parent's, so a stack built in effects is upside down *(added 2026-11-21)*

**Believed:** the layer stack (`Layer.tsx`) was ordered by when each layer opened,
which is the order the learner sees. **True:** a word link (`#/w/<id>`) renders the
search sheet *and* the entry inside it in one commit. React runs the entry's effect
first, so the entry joined the stack first and the sheet, invisible behind it, landed
on top; `restack` then made the only visible thing on screen `inert`. On the phone the
entry neither scrolled nor took a tap, and only a reload got out. Every word link in
production 83adc29 does this. The phone pass that shipped word links looked at the
entry and pressed browser Back, and never touched the entry itself. **Rule:** an order
taken from effects is child-first within a commit; a stack of nested things must place
a layer above the one that contains it, not above whatever registered before it. And a
new way into a surface is verified by using the surface it opens: scroll it and press
its own back button.

## What the app takes out of the address bar, a reload cannot put back *(added 2026-11-22)*

**Believed:** rewriting a word link (`#/w/<id>`) to `#/feed` on arrival was tidy, since
the feed is what sits under the entry and Back should not reopen the word. **True:** the
app reloads itself at boot when a new build is live (`reloadIfBuildMoved`), and that
reload read the rewritten address, so a returning visitor who opened a link just after
a deploy got the feed. Found on production 76d68ce, older than it. The same pass found
the welcome tour drawn over the entry, because the tour knew the surface but not what
covered it. **Rule:** the address keeps whatever the screen shows until the screen stops
showing it; tidy it on close, not on arrival. Anything the app does to itself on boot (a
reload, a tour, a restore) is tested by arriving through a deep link, not only through
the front door.

## A reused preview port serves the build its service worker remembers *(added 2026-11-23)*

**Believed:** `npm run preview` on port 4318 showed the build just made. **True:** the
simulator's Safari had visited that origin weeks earlier, and the service worker that
build installed answered the navigation from its own cache. The phone showed an app
claiming "6,700 words", and for several minutes the about page looked unreachable,
until a port the device had never visited (4327) served the real build. **Rule:** on the
phone, a freshly built preview goes on a port that device has never opened, or its
build stamp (`version.json`) is read before anything on screen is believed. A port is an
origin, and an origin keeps its worker.

## The gate is stricter than the app it guards *(added 2026-11-23)*

**Believed:** «example does not contain *kneifen*» meant the sentence lacked the word.
**True:** the gate builds its matcher over the corpus plus the draft, without the
attested table (`inflections.json`) the app loads. A draft has no table yet, so every
form the rules cannot generate is invisible to the gate. Batch C of the frequency gaps
had 13 rejections on the first pass. Every sentence was correct German: *gekniffen*,
*errang*, *aufgehängt*, *heimgekommen*, *preisgegeben* and *vollendete* are all in the
table once `corpus:inflections` runs. I rewrote them into infinitives before checking,
which is the narrowing `verify.ts` warns about. **Rule:** before rewriting a rejected
example, look the form up in the dictionary table. A regular-looking form the gate
cannot see is a gap in the gate, not in the sentence.

## A card the gate passes can still take other cards' sentences *(added 2026-11-23)*

**Believed:** a card that passes the gate is safe to land. **True:** *ausarbeiten* and
*gutmachen* passed. Then `ownership` showed them taking *arbeiten* in «Zunehmend arbeiten
Menschen von zu Hause aus» and *machen* in «Tschüss, mach's gut!». The matcher reads any
clause-final particle as the verb's, and *aus* closing *von … aus* or adverbial *gut*
look exactly like one. Telling them apart is not decidable from the particle: «Ich gehe
von einem Erfolg aus» really is *ausgehen*. *von … an* is the same trap: on 2026-12-13
*anspielen* took «Der Neuzugang spielte von Anfang an». So is a base verb whose stem is
another word: *ausbessern* took «fiel besser aus», where *besser* is the comparative.
**Rule:** read every "taken
from an old card" line. When one is wrong and the matcher cannot tell, the new card waits, because two
wrong glosses in other cards' sentences cost more than one missing card.

## A theme variable Tailwind never saw is not in the CSS *(added 2026-11-26)*

**Believed:** `var(--color-${level.toLowerCase()})` works because `--color-b1` is
declared in `@theme`. **True:** Tailwind v4 emits a theme variable only when its name
appears in source it scans. Nothing spelled out `--color-b1` in full, so the variable
was never written. The B1 paper's cover printed its level in plain black, and the
feed's level label had the same bug. The typecheck, the build and the guard suite were
all green. **Rule:** never build a theme variable's name from data. Spell every value
out in a literal map (`LEVEL_INK` in `lib/ui.ts`, `markColor`) so the scanner sees it,
and check the computed colour, not the class list.

## `$&` in a replacement string is not a dollar and an ampersand *(added 2026-11-26)*

**Believed:** a scripted edit `s.replace(old, text)` inserts `text` as written.
**True:** a replacement *string* is a template. `$&` means "the matched text", and the
text being inserted was a regex escaper whose body is `'\\$&'`. The edit spliced
the old code into the middle of the new, and `quiz.ts` no longer parsed. **Rule:** in
scripted edits use `s.split(old).join(text)` or a function replacer, and make the
script throw when `old` is not found. The same pass had an edit to `fit.ts`'s comment
that matched nothing and reported nothing.

## A file restored from history is older than the guards *(added 2026-11-26)*

**Believed:** the exam room's views, restored from the commit before 2026-09-05, were
working code. **True:** they predated three guards and both look rulings. They had
mono capitals, faded-ink opacity and rem-sized icon boxes, which `design-rules` and
`dynamic-type` refuse. They also carried telc B1's numbers onto every paper. The
writing task said "45 Punkte" and "~150 Wörter" on Goethe papers, and the writing clock
defaulted to 30 minutes where Goethe A1 gives Lesen und Schreiben 45. **Rule:** a
restored file is new code. Run the guard suite on it, then read every number it prints
against each paper it now serves. A number written for the one paper that existed at
the time is a claim about every paper now.

## Three options that move are a reading test *(added 2026-11-26)*

**Believed:** shuffling options is always fairer. **True:** the generated gender
questions shuffled *der · die · das* for every item, so each question began with
finding where the articles had gone this time. The drills had always pinned that order.
**Rule:** shuffle an open set of options. A closed set the hand learns (the three
articles, a grade scale) keeps one order everywhere.

## `includes` is a regex over German text too *(added 2026-11-26)*

**Believed:** the cloze builder found the headword in its example. **True:** it found a
substring. It would blank *Rat* inside *Ratgeber*, and turn *Tische* into "____e",
leaving a gap that was not the word. The checklist's rule about `\b` was obeyed, and
the bug was a substring test that is not a regex at all. **Rule:** whole words only,
with `(?<!\p{L})…(?!\p{L})` and the `u` flag. An example where only an inflected form
appears is skipped, not half-blanked.

## A best score across sittings with different maxima *(added 2026-11-26)*

**Believed:** the best sitting of a paper is the one with the most points. **True:** a
silent sitting (no Hören) is scored out of what was sat. Raw points would rank an old
full sitting above a better silent one. **Rule:** when the denominator can differ
between rows, compare shares and show the row's own maximum.

## Changing the display face invalidates every table measured from it *(added 2026-11-26)*

**Believed:** `lib/fit.ts` was face-agnostic apart from its advance table. **True:** its
margin and its accuracy claim were measured too. Fraunces was 16–17% wider at headword
sizes than at 100px, and Bricolage Grotesque goes the other way (3% wider at 24px than
at 40, 6% narrower at 60). Swapping only the table would have left a margin that let a
word be set wider than it fits. **Rule:** a new face means rerunning
`scripts/probe/headword-fit.js` and replacing the table, `MARGIN`, `TRACKING` and the
comment's stated error from the same run.

## A generator that imitates a drill skipped the drill's rules *(added 2026-11-26)*

**Believed:** the generated quizzes were fair, because every key sat among real
glosses from the learner's band. **True:** the first quiz opened on the phone asked
what *Nigeria* means and offered "Nigeria" among "to do a doctorate", "post-war period"
and "to mark". The quiz drew wrong answers from every part of speech, kept words spelled
the same in both languages, and let a card's synonym stand as a "wrong" answer. The
meaning drill had closed all three long ago, and ruling 7 sweeps it in
`rulings.test.ts`. The quiz had no such sweep. Its loop also only stopped early when all
four kinds were asked, so the vocabulary test built an item from every card in the band
and took seconds. Fourteen green unit tests had seen none of it. **Rule:** a new
generator of items is held to the same corpus sweep as the drill it imitates, from the
first commit. Read its first screen on the phone before trusting its unit tests.

## A default that becomes a grade *(added 2026-11-26)*

**Believed:** filling the criteria a learner had not touched with B saved taps on the
self-marking panels. **True:** one tap on criterion I committed B for II and III, and
the score treated that as the learner's mark. A *Bewertung eintragen* button committed
B, B, B outright. A self-assessment the app completes is the app's assessment, made
without reading the text. **Rule:** a mark is written only once the learner has given
every part of it. Until then it is a draft, and nothing downstream reads it.

## A floor drawn as a verdict *(added 2026-11-26)*

**Believed:** the results could score what was marked and colour the total pass or fail.
**True:** with Sprechen unmarked, a sitting read *nicht bestanden* in red over a red
0/25 bar, and the fail was stored in the paper's history and on its cover stamp. A
missing mark is not a zero, and the learner had not failed anything. **Rule:** a result
with an unmarked part says which part, draws no bar for it, uses neither red nor green,
and is stored as provisional, so that nothing later reads it as a verdict.

## A class that paints a background has to own all of it *(added 2026-11-26)*

**Believed:** `.lined` drew the ruled sheet, because it comes after `.bg-card` in the
stylesheet. **True:** it replaced `background-image` and `background-size` but not
`background-blend-mode`, so `bg-card`'s `soft-light` blended the pink margin into the
white, and it showed only where it crossed a rule. In dark mode `html.dark .bg-card`
is more specific and replaced the lines altogether. My first theory, an iOS bug with
`background-attachment: local`, went into a comment before a test page with five
variants showed the CSS painting correctly on its own. The same pass found the global
`:focus-visible` ring drawing over every text field's `focus:border-accent`, because
unlayered CSS beats every Tailwind utility, `outline-none` included. **Rule:** a class
that paints a surface sets every background longhand it relies on, or the element drops
the other class. A rule in `index.css` outside a layer cannot be overridden by any
utility, so it is written knowing that. A "browser bug" is reproduced in isolation
before it goes into a comment.

## A removed feature leaves its pictures and its doors *(added 2026-11-26)*

**Believed:** the silence pass removed every trace of sound, since nothing imported the
audio modules any more. **True:** the install screenshots in the manifest still showed
a speaker button and Hören's headphones. Themen still rendered a *Sag es* door behind an
`onGame` prop that nothing passed. Two comments described tapping a word to hear it, and
the link preview promised walk mode. The grep had looked for imports. **Rule:** when a
feature goes, grep its name in props, copy and comments, read the link-preview text, and
retake the pictures (`npm run screens`, `og:image`, `og:gans`).

## A percentage is the share of the number beside it *(added 2026-11-26)*

**Believed:** Fortschritt's headline was right, because each figure in it was right.
**True:** it printed known words beside a percentage of *seen* words, so an A1 learner
read "98 of 1,256 · 9%" above a level strip that said 8%. **Rule:** a percentage
printed beside a count is that count divided by its total. When two surfaces show the
same share, they compute it the same way.

## A codemod reads text, not syntax *(added 2026-11-26)*

**Believed:** a regex that added `translate="no"` after every `lang="de"` in JSX was
safe. **True:** it also rewrote comments that quoted the attribute, and put `translate`
on SVG `<text>`, where it is not a valid attribute. **Rule:** read a codemod's diff by
file before keeping it, run the typecheck, and give the guard that enforces the result
an exemption list (here `GERMAN_EXEMPT`) instead of a looser pattern.

## The comment said interleave, and the code concatenated *(added 2026-11-26)*

**Believed:** the persona seeder took its words one frequency band at a time, top band
first, as its comment said. **True:** it concatenated the bands, so a `b1` learner knew
the rare words of one band before the common words of the next, and the sky was dark
at the centre, where the commonest words sit. It was found by looking at the sky, not
by reading the seeder. The same mistake is recorded on 2026-11-14 (*The comment said "a
lemma always wins"*). **Rule:** when a comment describes an order, test the order.

## A hot reload is a remount, a second time *(added 2026-11-26)*

Driving a Goethe A1 sitting on the phone, I edited `Results.tsx` and `lib/exam.ts`, and
the room jumped back to *Vorher*. The sitting survived, because it is stored, but the
view did not. The rule from 2026-11-15 stands, and it is on the checklist above. Finish
the drive, then edit.

## A clock said from its round numbers *(added 2026-11-27)*

*These four were written after their fixes, not when they were caught, which is the
order this file asks for.*

**Believed:** `uhrzeit` was right, because the table it was written from passed: *acht
Uhr*, *Viertel nach*, *halb*, *fünf vor*. **True:** at 14:03 it said *fünf nach
zwei*. It rounded to the nearest five before it considered *kurz*, so the three minutes
either side of :00, :30 and :60 came out as the next five. The test that walked every
minute of the day checked only the shape of the sentence (a full stop, no *ein* before
*nach*), not what it said. **Rule:** a function that turns a continuous value into
words gets its boundaries tested (here :03 and :04, :26 and :27, :33 and :34, :56 and
:57), not only the values the table was written from. A sweep over every input proves
that nothing throws, not that anything is right.

## A slot measured on the phone it was built on *(added 2026-11-27)*

**Believed:** the Jetzt slot fitted, because after two rounds of tightening it fitted
on the iPhone 17 Pro. **True:** at 375×550, the height Safari leaves on an SE, it ran
140px past its box and the new welcome 23px. At 375×701, just above `short:`, every
*halb* minute ran 21px over. Word slots measured the same way fitted with 0px over. The
17 Pro is one of the bigger phones on the simulator list, and the smallest supported
iPhone is not on that list at all. **Rule:** a feed slot is measured at 375×550 and
375×701 at its longest content before it is called done (DESIGN §12·4). The simulator
then confirms the look; it does not stand in for the measurement.

## An empty filter is a beginner's *(added 2026-11-27)*

**Believed:** ordering Jetzt's words by "not yet known", then "inside the level
filter", served every learner. **True:** a cold learner has no filter, so every word
was inside it, and the seeded shuffle served *die Laune*, *die Verspätung* and *das
Nickerchen* on day one. **Rule:** an empty filter usually belongs to someone who has
not chosen yet, not to someone who wants everything. When nothing else decides, the
easier word goes first.

## An exemption in a guard is a defect with a permit *(added 2026-11-27)*

**Believed:** `review-structure.test.ts` held every entrance to DESIGN §7's safety
rule. **True:** it filtered out the recap's check badge, which entered from `opacity:
0` and `scale(.4)`, the exact case the rule exists for. **Rule:** an exemption in a
guard says why its case is safe. One that cannot say why is a defect: fix it and delete
the exemption.

## A summary is a doc *(added 2026-11-28)*

**Believed:** Wortbau has 72 rows. The conversation summary written at a context limit
said so, and the docs pass was briefed to use "only the numbers listed" there.
**True:** `WORTBAU.length` is 71. The summary was written from memory of the work, not
from a run. **Rule:** a number that crossed a context summary is a number from a doc.
Re-run it before it goes into a doc. Checked that way, every other count in the pass's
CHANGELOG entry held, and one sentence needed rewording.

## A generator is sampled before it is shown *(added 2026-11-28)*

**Believed:** the compound splitter's readings could feed Wortbau directly, since they
already decide which nouns are compounds elsewhere in the app. **True:** of 60 readings
sampled by hand from 1,105, about one in six was wrong (*Angelpunkt* as fishing rod +
dot, *Netzwerk* as net + plant). For a flag that only withholds an unlock, that rate is
tolerable. For an equation shown to a learner, it teaches one wrong word in six.
**Rule:** before a generated reading is displayed as fact, sample it by hand and write
the rate down. If the rate is not near zero, curate, and let the generator propose
rather than decide.

## Curating is an audit *(added 2026-11-28)*

**Believed:** picking 71 compounds was selection, and the cards under them were right.
**True:** reading their parts one at a time found three defects the validators pass.
*Der Hafen* was glossed "harbour/harbour". *Das Geschoss* led with "projectile" over a
sentence about a weapon, where the compound needs "floor". *Die Taschenlampe* was glossed
with a definition, and is filed at C1. The glosses went through `fix-authored`; the
level waits for a schedule migration. **Rule:** any pass that reads cards one at a time
will find defects. Budget time for the fixes, run them through the gate, and file what
the pass cannot fix.

## Two analyses that spell the same word *(added 2026-11-28)*

**Believed:** a linking letter explains *Kinder* in *Kindergarten*: *Kind* + *er*.
**True:** *Kinder* is the plural, and the card says so. `joinOf` tried linking letters
before plurals, so the join note would have taught a linker where German has a plural.
A reveal had the same blind spot: *Zeitgeist*'s first English sense is "Zeitgeist", so
the equation answered the question with itself. **Rule:** when two analyses produce the
same string, prefer the one the learner can check on a card. A reveal must say something
new, so an English sense equal to the headword is skipped.

## A label is a claim about everything under it *(added 2026-11-28)*

**Believed:** Wortbau's "More with …" chips could list compounds that share either part.
**True:** the first version mixed parts, so *Handwerk* offered *Werkzeug* under "More
with *Hand*". The second kept to one part but looked for it in one position only, so
"More with *Zeit*" showed *Hochzeit* alone on the simulator while *Zeitschrift* and
*Zeitgeist* existed. **Rule:** a label names a property, and the test asserts that
property of every item under it, for every row. `wortbau.test.ts` now does.

## An animation id is an identity *(added 2026-11-28)*

**Believed:** `layoutId`s scoped to the slot (`wb${k}-art`) were unique enough.
**True:** a chip swaps the compound inside the same slot, and motion would have flown
the old word's article into the new word's tile. **Rule:** a shared-layout id includes
the identity of the thing it names (`wb${k}-${whole}-art`), not only where it is drawn.

## A guard that greps source must match code *(added 2026-11-28)*

**Believed:** `not.toMatch(/data-word/)` kept the attribute out of `WortbauSlot.tsx`.
**True:** it failed on the file's header comment, which explains that the slot has no
`data-word`. A guard that matches prose either fails on documentation or teaches people
to stop writing it. **Rule:** match the syntax (`/data-word\s*=/`), and prove the guard
fires by adding the defect to a copy.

## A URL in `src/` is a promise to the legal page *(added 2026-11-28)*

**Believed:** URLs that only cite model cards in `lib/engines/registry.ts` were inert.
**True:** `legal-page.test.ts` reads every `https://` host in `src/`, and it failed on
`huggingface.co`, which `legal.html` does not name. The test was right to fire. It
cannot tell a citation from a fetch, and a model download from that host would be a real
request. **Rule:** a host in `src/` is either named on the legal page or listed in
`LINK_ONLY` with its reason, and the reason says what would change it (LOCAL-AI.md: name
the host before an engine is switched on).

## A control on two pages is measured on both *(added 2026-11-28)*

**Believed:** the *Heute | Kurs* switch sat in the same place on both halves, because
both render the same component. **True:** it sat 5px lower on Kurs, and on a returning
learner's day the return notice above Üben's header pushed it further down. Switching
halves made the control jump under the thumb. **Rule:** a control that appears on two
surfaces is measured on both (`getBoundingClientRect().top`), with every notice that can
appear above it showing.

## An alias is the same place *(added 2026-11-28)*

**Believed:** rewriting `#/words/kurs/B1` to `#/kurs/B1` was a navigation like any
other. **True:** it pushed a history entry, so Back from the course led to the page
already showing. **Rule:** an old address rewritten to its canonical spelling replaces
the entry. `hashWrite` now compares the current route's own canonical hash with the next
one.

## A button names a door *(added 2026-11-28)*

**Believed:** "Browse the lexicon" told a learner where the button went. **True:**
nothing in the app is called the lexicon; the door is *Themen*. **Rule:** a button that
leaves for another surface uses that surface's name as the tab bar shows it.

## New words are where the dictionary has not reached *(added 2026-11-28)*

**Believed:** a batch of late-2026 vocabulary would pass the gate like any other.
**True:** eight of the cards had facts the gate could not verify from de.wiktionary, so
they needed 13 cited Wikidata rulings. *Paketstation* had no source at all and was
dropped. After the write, `validate --strict` still failed on missing plurals and IPA,
which `fetch-plurals`, `compose-ipa` and an `ipa-absent` row filled. **Rule:** for words
the world has just made, check what the sources hold before drafting. `authoring:new`
passing is half of landing.

## A probe word is a word *(added 2026-11-28)*

**Believed:** *Mehrweg* was a fair word to probe the corpus with. **True:** it lives as
the first part of compounds (*Mehrwegflasche*, *Mehrwegbecher*) far more than as a word
of its own, so the probe asked for something no card should be. **Rule:** a coverage
probe's words pass the same lookup a card would before the probe's count means anything.
The probe now asks for *Mehrwegflasche*.

## Copy that restates a table drifts from it *(added 2026-11-28)*

**Believed:** the Settings readout could describe the engine registry in its own words.
**True:** it contradicted the registry twice in one pass, as verdicts changed underneath
it. **Rule:** a sentence that summarises data is built from the data, or a test holds it
to the data. The readout now reads `readiness()`.

## The simulator's arrow keys belong to Safari *(added 2026-11-28)*

**Believed:** arrow keys would step the feed on the simulator, as they do in a desktop
browser. **True:** they scrolled Safari, and the feed did not move. **Rule:** drive the
feed on the simulator with swipes that start more than 4pt from an edge.

## A time is not a clause *(added 2026-11-28)*

**Believed:** the matcher's clause boundaries were punctuation, and punctuation was
punctuation. **True:** the colon in *10:30* closed the clause, so in «Er kommt um 10:30
Uhr in Berlin an» the *um* sat at the clause's end, looked like a particle, and *kommt*
was read as *umkommen*, to die. The first course chapter that sent a train somewhere
found it. **Rule:** a digit-to-digit `:`, `.` or `,` (*10:30*, *9.15*, *11,40*) is part of a
number, not a boundary. `matcher.test.ts` holds all three.

## A name can be read as two words *(added 2026-11-28)*

**Believed:** a declared name was excluded from the reading meter. **True:** only when
no card matched it, and *Hoffmann* and *Plagwitz* matched as compounds (*Mann*,
*Witz*), so they counted as German the learner should know. **Rule:** a declared name
that resolves only as a compound is a name. A name that is a word outright (*Koch*)
still counts, so the serial's people are given names no card spells: the teacher is
*Albers*, not *Wolf*.

## The capital is the class *(added 2026-11-28)*

**Believed:** where two cards share a spelling, the matcher's rules 4b and 4c chose
between them. **True:** they only weighed nouns against verbs and adjectives, and
first-wins settled everything else, so *Ich war gerade beim Arzt* was *die Gerade*, a
straight line; *Was ist los?* was *das Los*; *Vielen Dank* was the preposition *dank*;
*den Link* the adjective *link*. 250 tokens across 249 of the 27,037 example
sentences, every one checked by hand and every one wrong before. A2 chapters written
for the course found it. **Rule:** mid-sentence, a capital means a noun and a small
letter means anything but. Rule 4b also asks a noun's own headword and 4c any other
word's; the sentence's first word proves nothing. `matcher.test.ts` holds both.

## A pattern card is also a word *(added 2026-11-28)*

**Believed:** *wegen + G* was the card for *wegen*. **True:** the matcher indexed it
only under its whole term, *wegen + g*, and no plain *wegen* card exists, so every
*wegen* in the corpus went to the dative plural of *der Weg*: 112 tokens across 112 of
the 27,037 example sentences. Its neighbour, *das Jahr in Zahlen*, sent *Zahlen* to the verb, because the article search for a nominalised
infinitive reached past *in* to *Jahr*'s *das*. A B2 chapter on *wegen, trotz, während*
found both. **Rule:** a preposition card written with its case heads the bare
preposition when no other card does, and a determiner never reaches across a
preposition. Together they moved 113 tokens, each checked by hand and each wrong
before. `matcher.test.ts` holds both.

## A reading fix moves the gate's reasons *(added 2026-11-29)*

**Believed:** the matcher's capital-class fix was covered once `src/` passed. **True:**
the authoring gate in `scripts/corpus/lib.ts` reads examples with the same matcher, and
its test asserted *why* it refused the noun *die Tausend* in «kostet fast tausend Euro»:
`miscased`, because the matcher used to hand the lowercase token to the noun. Rule 4c
now hands it to the numeral, so the noun is `absent`. The refusal stood; only the reason
moved, and only the full run showed it. **Rule:** after any matcher change, run the whole
`npm test`, never a `src/` subset. Where a gate test fails on its reason alone, check that
the verdict still holds before you update the expected reason.

## What a thing was is read from git *(added 2026-11-29)*

**Believed:** C1's Beruf route had been two units short of the Hochschule route, so the
2026-11-28 pass "gave it the same weight". The first draft of COURSE.md said so.
**True:** `git show HEAD:src/data/course.ts` has four units in each route, Kern, Beruf
and Hochschule. What was unequal was the *naming*: the old COURSE.md gave the university
route its exams (telc C1 Hochschule, DSH, TestDaF) and the work route only "telc C1, the
workplace", which is the general exam, and the C1 page named neither. The claim came
from the shape of the request, not from the files. **Rule:** a sentence about how
something used to be is read from `git show HEAD:<file>` before it goes in a doc, the
same as a number.

## A chunk named by a chunk is out of the worker's sight *(added 2026-11-29)*

**Believed:** prefetching the chapters and films from the Kurs page made the course
readable offline once a learner had seen it online. **True:** `adoptShell` in
`public/sw.js` keeps only the hashed files the new entry script and stylesheet name.
The split put the chapters and films in chunks that only the Kurs chunk names
(`grep -c a1-<hash>.js dist/assets/index-*.js` → 0), so every deploy deleted them, even
a deploy that changed neither, and a learner offline after it was told the chapter
"needs a connection the first time it opens", for a chapter they had already read.
Before the split the same text sat inside the Kurs chunk, which the entry names, so it
survived. Found while checking the docs' sentence "a course seen online reads offline".
**Rule:** when code moves into a new lazy chunk, ask which file names it and whether
the worker keeps what that file names. The worker now reads every kept chunk that is
cached for the chunks it names, and `sw.test.ts` fails against the old worker.

## A count is a set, not a product *(added 2026-11-29)*

**Believed:** the committed course reached 1,248 cards, because it had 52 units and a
unit taught 24, and the docs pass was about to say so. **True:** 1,220, counted as a
set of card ids on a worktree of `HEAD`. A unit's film cards came before the cap,
some sectors held fewer than 24 cards at the level, and no card was taught twice. The
product was written down once, crossed a conversation summary, and arrived looking
like a measurement. **Rule:** a number of things reached is counted as a set, by a
script, and a "before" number is counted on a worktree of the commit it describes.

## A fixture that keeps a name proves nothing about a deploy *(added 2026-11-29)*

**Believed:** the worker fix of the entry above kept a learner's cached chapters across
a deploy, because `sw.test.ts` passed and failed against the old worker. The deploy
pre-flight said so, and the owner approved the push on it. **True:** two builds that
differ only in `LEXI_BUILD_SHA` rename 15 of 32 assets, the entry and `Kurs` among
them. `__BUILD_SHA__` is compiled into the entry, and Rollup renames every chunk that
imports a renamed chunk. The chapter and film chunks keep their names, but the only
file that names them is the new `Kurs` chunk, which no cache holds the moment the new
shell lands, so the walk never reaches them and they are pruned as before. The fixture
gave the naming chunk the same name in both builds, which was the very thing in
question. The entry above is wrong for the same reason: before the split the text sat
in a `Kurs` chunk that every deploy renamed, so it did not survive either. Found while
planning to check the cache across the deploy that shipped `9212ebe`, which went out as
tested because the fix is harmless (it only ever keeps more). **Rule:** a claim about
what survives a deploy is measured on two real builds (`LEXI_BUILD_SHA=a` and `=b`,
then compare `dist/assets`), not on a fixture that assumes the answer.

## A failure that was always ignored is already happening *(added 2026-11-30)*

**Believed:** while building the refresh for the entry above, an adopt that could not
fetch a file was a rare event (a connection dropping half-way), so it could safely mean
"delete nothing this time". All 30 worker tests passed, and each new one failed against
the old worker or a mutant. **True:** every adopt already fails a fetch. The paper grain
is an SVG inside a data URI in the stylesheet, and its own `filter='url(%23n)'` matched
`assetRefs`, resolved to `assets/%23n`, and was fetched as if it were a font, a 404
every time, ignored. With the new rule the worker would never have pruned again. The
fixtures' stylesheet had no data URI. The two-build run of the previous entry's rule
caught it before anything was committed. **Rule:** before an ignored failure gets a
consequence, count how often it already happens on a real build. Nothing was watching
it, so it may never have stopped happening.

## A pipe reports the last command's exit *(added 2026-11-30)*

**Believed:** the pre-flight for `d03b6a3` passed: the chain printed `exit=0`. **True:**
two tests had failed. `npm test` was piped into `grep` to shorten its output, so the
chain carried on with `grep`'s exit, and the build, budget and corpus steps ran green
after it. Reading the output caught it before the push. The failures were the copy's
fault, not the code's: `git archive` makes a tree with no `.git`, and
`text-files.test.ts` runs `git ls-files`. A `git clone` of the same commit passed all
3,107. **Rule:** run a pre-flight step unpiped, as `lexi-deploy` writes the chain, and
make the clean copy a clone of the commit, which is what CI checks out.

*Again on 2026-12-12, on a push.* `git push … | tail -1 && git fetch …` was refused by the
remote, and `tail` printed only "failed to push some refs" and exited 0. The chain went
on, and the reason was lost. Nothing was harmed, since a refused push changes nothing and
the log showed `main` unmoved. A retry fast-forwarded. **The rule covers a push too:**
run `git push` unpiped and read all of its output.

## A navigate to the URL you are on is not a reload *(added 2026-11-30)*

**Believed:** navigating the pane to `…/#/kurs/a1` while it showed `…/#/kurs/a1` reloaded
the page, so a staged deploy could be checked by navigating again. **True:** when two URLs
differ in nothing but the fragment, or not at all, the navigation stays in the document:
nothing is fetched, the worker sees no navigation, and the page carries on. The first
reading after the switch said the worker had not adopted the new shell and the app had
not reloaded. That was a finding about code that never ran, caught because the
navigation entry's `type` still said `navigate`, from the first load. **Rule:** reload
with `location.reload()`, and check that `performance.getEntriesByType('navigation')`
says `reload` before reading anything after it.

## A fill that normalises its input can write a value nobody wrote *(added 2026-11-30)*

**Believed:** `apply-authored` filled the seven new uncountable nouns (*Schadenfreude*,
*Fernweh*, *Tag der Arbeit* …) with `—`, the corpus's mark for a noun whose plural does
not arise, and `corpus:validate --strict` passed on it. **True:** it wrote `die —`. The
tool puts `die` in front of any plural that arrives without an article, so the absence
became a malformed plural. The dry run printed only *fields set: 7*, not the values,
and validate checks that a plural is present, not that it is well formed. It was caught
by reading the cards while choosing Wortbau rows. `fix-authored` had known since
2026-08-25 that `—`, `nur Singular` and `nur Plural` are values, not plurals missing an
article. **Rule:** after a fill, read the values it wrote. And a field with sentinel
values needs them named in every tool that writes it, not only in the one that broke
first.

## A catch around a loop body turns a crash into a smaller index *(added 2026-11-30)*

**Believed:** the guard that keeps a separable verb's imperative from being a subject
pronoun (*wirst los* → `wir`) worked: the probe sentence read right afterwards. **True:**
it named `SUBJECT_PRONOUN`, which `buildMatcher` declares further down, so every
separable verb with a two-letter-plus imperative threw a ReferenceError. The conjugation
loop wraps its body in `try { … } catch { /* skip unconjugable */ }`, so nothing
failed: each of those verbs silently lost its imperatives, and *Lies das bitte vor*
stopped reading `vorlesen`. The probe passed because the bug removed the wrong reading
along with the right ones. `tsc` caught it (TS2448); the run did not. **Rule:** run
`npm run typecheck` after any matcher edit, before reading its output, and check that a
fix still reads one sentence it should *gain*, not only one it should lose.

## A golden file records a misreading as faithfully as a reading *(added 2026-11-30)*

**Believed:** the serial's word links were right wherever the golden file agreed with
them, and every re-record of `annotate.txt` had been read. **True:** at HEAD the matcher
read every *meine* (263) and every *meinen* (66) in the golden as the verb *meinen*, so
*Meine Mutter* linked to "to mean". *meine* is a form of both cards, and the verb won the
lookup. Each re-record carried it forward, because a re-record diff shows only what
changed, and this never did. It was caught reading the serial chapter by chapter, not by
a test. The first fix then read *Andere meinen, Leerverkäufe …* as a possessive across
the comma, which came out of reading all 327 lines the fix moved, not a sample.
**Rule:** a golden file is a record, not a check. When a form belongs to two cards
(*meine*, *sein*, *recht*), grep the golden for it and read what it reads as before
trusting a chapter that uses it, and read every line a fix moves.

## A chapter test reads the words, not the story *(added 2026-11-30)*

**Believed:** the serial was checked: `stories.test.ts` holds every chapter to its
level, and each chapter had been read for its German. **True:** reading A2 to C2 as one
story, for who, when and how many, found errors no test can see. The examiner at Maya's
C2 defence was a Herr Lorenz, Jonas's surname since B1. A C1 chart kept the staff at
twelve after B2 had raised it to fourteen. Maya's weekly C1 meeting fell on the Friday
her contract makes a paid study day. A pharmacist refused to sell to a chain, which
German law does not allow to exist. **Rule:** read a serial as its continuity editor:
keep a sheet of names, dates, numbers and places, and check each chapter against it as
well as against its level. Check a world fact (a law, a date, a ban) before a character
leans on it.

## A padding in rem grows with the text, and a grid item will not shrink to fit it *(added 2026-11-30)*

**Believed:** the session recap was safe at an accessibility text size: its text wraps,
and DESIGN's caps hold the chrome. **True:** at a 28px root the recap card was 547px wide
on a 402px phone and clipped on both sides. `Button`'s side padding and gap were in rem,
so they grew with the text, and a label that does not wrap plus its padding (*Browse
Themen*, 370px) was wider than the card. The card is a grid item, and a grid item will
not shrink below its widest child, so the page widened instead of anything wrapping. The
backup nudge and Üben's empty state had the same shape. **Rule:** cap chrome's padding
and gaps with `min(<rem>, <px>)` (index.css, *the caps are written with min()*), so the
default size is unchanged and only the text grows. Give a grid or flex item that holds a
button `min-w-0`. Measure at 28, 33 and 40px roots, not only at the default.

## Truncation is an overflow nobody reports *(added 2026-11-30)*

**Believed:** the course passed the accessibility-size check, because nothing on its
pages overflowed. **True:** it fitted by cutting its text. The one yellow button read
*Weiter: Be…*, hiding the unit it opens; each part of a unit read *The applicati…* and
*74 of 229 stu…*. A check that compares `scrollWidth` with `clientWidth` passes all of
them, because `truncate` is an overflow, handled. **Rule:** at an accessibility size,
read every `truncate` and `line-clamp` on the screen, not only the overflow. A label that
names what its action acts on (a unit's name) wraps; it does not truncate.

## An answer that opens under the footer is an answer never read *(added 2026-11-30)*

**Believed:** a film's guess beats worked on a small phone, because on the iPhone 17 Pro
the options and the reveal sat above the footer that floats over the film. **True:** on
an SE (375×667, with Safari's bars) a guess beat opened with an option under the dimmed
*Guess first*, and after a pick the reveal, which is the beat's point, opened under
*Weiter*. The learner could press Weiter over an explanation they never saw. The pane at
375×550 had not shown it, because the reveal exists only after a tap. **Rule:** scroll
whatever appears in answer to a tap into view (`scrollIntoView({ block: 'nearest' })`),
and give the scroller a `scroll-padding` that names every bar floating over it, so
*nearest* means clear of the chrome. Check a guess on the smallest phone after the tap,
not only before it.

## A diff's added lines are not added rows *(added 2026-11-30)*

**Believed:** Wortbau gained 25 rows: `git diff | grep -c '^+  W('` said so, and the
number went into BACKLOG. **True:** it gained 23. Two of the 25 were rows already there,
edited (*das Werk* now reads "work", not "works"), and a diff shows an edit as one line
out and one line in. It was caught by counting the file at both ends: 71 rows at HEAD and
94 now. **Rule:** count rows in the file at both ends (`git show HEAD:<file>`), never the
`+` lines of a diff.

## An import from a lazy chunk's module brings the whole module into the entry *(added 2026-11-30)*

**Believed:** the Konnektoren page was small, about 2.5 KB, and safe to load with
Themen. **True:** it imported `cardByTerm` from `data/course.ts`. That module carries the
course's index and its themes, so the course's data, about 119 KB raw, moved from the
lazy Kurs chunk into the entry, and the entry grew from 275.2 to 317.6 KB gzipped
against a 285 KB ceiling. Every learner would have downloaded the course before first
paint. Typecheck and 3,257 tests passed; the budget in the clean-clone pre-flight caught
it. **Rule:** before a page that loads with the app imports from a module inside a lazy
chunk (`course.ts`, `films/`, `stories/`), read what that module imports. Run `npm run
build && node scripts/budget.ts` when adding an eager page, not only at the pre-flight. A
helper that needs only the lexicon lives on its own (`data/byTerm.ts`).

## A fixture that stands for "unknown" goes stale when the value becomes real *(added 2026-12-01)*

**Believed:** `store-backup.test.ts` proved that a region the app does not know reads as
the standard, using `'ch'`. **True:** the day Switzerland joined, `'ch'` was a region,
and the test failed on correct code. **Rule:** a fixture that stands for *not a value*
takes one that can never become one (`'zz'` is no region and no country code), and says
so in a comment.

## A table for a headword is not a table per card *(added 2026-12-01)*

**Believed:** `corpus:inflections` gave each card the forms of its own Wiktionary entry.
**True:** it keyed the entries by headword, so two cards sharing one took both tables:
*der Schild* (shield) took the sign's *Schilder*, *die Band* the volumes' *Bände*, *das
Erbe* the heirs' *Erben*. **Rule:** where a source has several entries for one string,
give each card the entries that agree with what the card says (its gender), and merge
only those. And filter only where there is a choice: *das Schneebrett* has one entry,
which says *m* where de.wiktionary and the card say *das*, and *die Möbel*'s *die* is a
plural's. A card whose entries all disagree keeps them all, or it is left with nothing.

## A new reading rule defers to the cards that already read the words *(added 2026-12-01)*

**Believed:** pairing a two-word phrase card's first word with its verb (*recht haben*,
*weh tun*) only added readings. **True:** *wehtun* is a card too, and already reads *Das
tut weh* through its separable particle, so the pairing had to stand aside for it. The two
cards exist because one word was carded twice (BACKLOG). **Rule:** before a matcher rule
claims tokens, find the cards that already read them; then re-record the golden file and
read every line that moved.

## A glob under zsh is expanded before grep sees it *(added 2026-12-01)*

**Believed:** `grep -rn … --include=*.ts` had found no references left. **True:** zsh
expands an unquoted `*.ts` itself, or stops with *no matches found*, so grep never
searched what was meant. It happened twice in one session. **Rule:** quote every glob
passed as an argument (`--include='*.ts'`), and have a check that finds nothing say how
many files it read (see *A grep that finds nothing may not have looked*).

## The pane passed a page that scrolled sideways on the phone *(added 2026-12-01)*

**Believed:** a sweep in the pane comparing each page's `scrollWidth` with its width had
found every page that scrolled sideways at an accessibility size. **True:** on the SE
simulator, a page it had passed still moved sideways under a thumb. **Rule:** a sideways
scroll is found on the phone, by dragging the page sideways at the size under test. The
pane's number is a first pass, never the verdict.

## No seed reached the empty day *(added 2026-12-01)*

**Believed:** two phone passes had driven Heute at an accessibility size. **True:**
Heute's Kurs band shows only on a day with nothing due and no new words left, and every
persona, *clear* included, still had the day's new words, so neither pass reached it.
**Rule:** when a pass reports a screen *not reached*, the fix is a seed that reaches it
(`?seed=empty`), written before the next pass.

## Tailwind scanned the docs and the corpus *(added 2026-12-01)*

**Believed:** every utility in the stylesheet was used by a component. **True:**
Tailwind v4 scans the whole repository unless told otherwise, so CHANGELOG lines
generated *pb-20* and *inline-grid*, and a gloss *capitalize*: sixteen selectors no
component used, shipped to every learner against a 16 KB ceiling. **Rule:** the
stylesheet names its sources (`@import "tailwindcss" source(".")` and `@source
"../index.html"`). A new place that writes class names goes on that list, or its classes
are silently missing from the build.

## Driving Mobile Safari on the simulator: four traps *(added 2026-12-01)*

- A swipe that starts on the sky's canvas pans the sky, not the page. Scroll from a strip
  with no canvas under it (x ≈ 24pt).
- On the SE, a swipe that started at y ≈ 580 of 667 opened Safari's tab switcher. Start
  swipes at y ≤ 470.
- Every `open_url` opens a new tab, and one session piled up more than a dozen. Close
  them in the switcher between runs.
- A tap made while the page is loading is lost. Take a screenshot, and tap once the page
  is up.

**Rule:** what the simulator does with a gesture is a fact about Safari before it is a
fact about Lexi. Look at the screen after each gesture before reading anything into it.

## A hand-typed list of papers never covers the newest one *(added 2026-12-01)*

**Believed:** `exam.test.ts` held every paper to its structural checks. **True:** it named
the six papers by hand in four places, so six new papers would have been checked by none
of them unless all four lists were found and extended. **Rule:** derive a test's cases
from the registry (`PAPERS`), or assert that the hand list equals it, so a new entry is
either tested or fails a test.

## A build stamp to the minute cannot tell two builds apart *(added 2026-12-01)*

**Believed:** Settings → Version would show which of two staged builds the worker had
adopted. **True:** two builds made three seconds apart (02:51:52Z and 02:51:55Z) showed
the same minute, so the screen could not tell a deploy from none. The second was rebuilt
a minute later. **Rule:** when a check depends on telling builds apart, make them differ
in what it reads, or read `builtAt` in full from `version.json`.

## The stylesheet's tests decide what a text size may gate *(added 2026-12-01)*

**Believed:** four `html[data-type]` rules (the session's count, Fortschritt's charts, the
exam room's short tests, a connector's row) needed only to look right on the phone.
**True:** `dynamic-type.test.ts` keeps the list of what a text-size threshold may change,
because a capped size is unconditional by rule, and the pre-flight failed on the first of
the four. Each was a reflow or a removal, the kind the test allows, so each joined its
list with its reason. **Rule:** before adding a rule to `index.css`, find the tests that
read it (`grep -rl --include='*.test.ts' 'index.css' src`) and run them.

## A timeout on a loaded machine is not a failing test *(added 2026-12-01)*

**Believed:** `session-modes.test.ts` had broken. **True:** at a load average of 25,
mostly macOS's own daemons, the file took 901 s and one test hit its 5 s timeout. Alone
it passed in about a second, and the whole suite then passed in 24 s. **Rule:** rerun a
timed-out file alone before reading anything into it, then rerun the suite once the load
drops. Never raise a timeout to make a loaded run pass.

## A local build and production differ in every file name *(added 2026-12-02)*

**Believed:** a local build of the deployed commit would reproduce production's chunk
names, so they could be compared by name. **True:** `vite.config.ts` builds at the base
`/lexi/` locally and at `/` on Vercel. The base is written into the entry's preload map,
so `eab98e1` built as `index-CS6rdaEX.js` locally and `index-DwPdu5WY.js` on production.
Every chunk that imports another got a new hash, while the gzipped sizes matched (270.4 KB
and 15.9 KB). **Rule:** to compare a build with production by name, build with `VERCEL=1 npx vite
build`. For `eab98e1` that reproduced every name production serves. Otherwise compare
sizes and the shell's `lexi-build` stamp, and never conclude from a file name that
production runs something else.

## A hook that fires on the page's *ready* fires after every reload *(added 2026-12-11)*

**Believed:** the Mac shell's debug hook, `LEXI_EVAL`, ran once, when the page first
connected. **True:** it ran on every `ready`, and a restore reloads the page, so a restore
passed to it restored, reloaded and restored again until the process was stopped. The data
was the same each time, so nothing was lost. **Rule:** anything keyed to a page's ready
signal runs again after every reload. A one-shot needs its own flag (`evaluated` in
`MainWindow.swift`).

## The budget could not read production's own page *(added 2026-12-11)*

**Believed:** the 2026-12-02 rule, build with `VERCEL=1` to match production's names,
also gave a build `scripts/budget.ts` could measure. **True:** at the base `/` the page
links `/assets/index-….js`, and the budget's pattern wanted at least one character before
`/assets/`, so it found no entry and no stylesheet. It said so and failed, which is how
it was caught, but it had only ever measured the `/lexi/` build. **Rule:** a check that
reads a built page is run against the build that ships. The pattern takes an empty
prefix now, and both bases pass.

## A web view gives the page none of the browser's dialogs *(added 2026-12-12)*

**Believed:** a page that works in Safari works in a `WKWebView`, because it is the same
engine. **True:** the browser's chrome is not the engine. A web view's `confirm()` answers
no and `alert()` shows nothing, `<input type="file">` opens no picker, and `<a download>`
saves nothing, until the host implements each one (`WKUIDelegate`, `WKDownloadDelegate`).
Lexi uses all four: Settings' confirmations and backup import, a failed backup's alert,
and the downloads (the calendar event, the noted words, the flagged cards, a share card). **Rule:** a native shell lists each browser service the page uses, and
implements it or replaces it with a bridge call, before the first run is believed
(`MainWindow.swift` implements the four).

## A widget builds, signs and still is not there *(added 2026-12-12)*

**Believed:** an app extension that compiles, signs and sits in `Contents/PlugIns` is a
widget the system offers. **True:** two steps were missing. The App Intents metadata
processor needs the linker's dependency info (`-Xlinker -dependency_info`), which
`swiftc` writes only when asked. And the installed widget was not in PlugInKit's list
until `pluginkit -a` registered it. **Rule:** `--install` registers the extension, and a
widget is checked in PlugInKit and the gallery, not by its build log.

## *Undecided* named the server's push, not the learner's reminder *(added 2026-12-12)*

**Believed:** native notifications in the Mac app were the owner's open decision, since
VISION says "push notifications are still undecided", and the app said it sent none.
**True:** the same section lets a wrapper add "a notification that fires with no
server", and the web already notifies at the learner's own time while it is open. What is
undecided is a server sending pushes. A reminder the learner set, scheduled on the device,
was never the open question. **Rule:** before routing a feature to the owner as
undecided, read the clause that names it, and the clause next to it.

## A ranking answers the question it was built for *(added 2026-12-12)*

**Believed:** the world brief's *words of the day* could reuse the text scanner's
ranking of the words a text unlocks (recurrence here × how common the word is), since
both pick words from a text to learn. **True:** the scanner asks *what should I learn to
read texts like this one*, and common words win it. The brief asks *what is this text
about*, and common words lose it. For the owner's beginner state in the Mac app the
first build offered *sein, werden, sie, haben* as the words of a news day; the `b1` seed
had shown *Ministerpräsident, Kabinett*, so the defect was invisible to the learner it
was tested on. **Rule:** when a ranking is reused, write down the new question it must
answer, and read the top of its list for the lowest-level learner it will meet before
believing it. (`lib/brief/words.ts` now ranks by keyness, content words only, outside
the commonest 200 forms; `words.test.ts` holds it.)

## An allow-list is checked in both directions *(added 2026-12-12)*

**Believed:** `csp.test.ts` kept the Content-Security-Policy honest. **True:** it checked
that `connect-src` allows every host the code fetches, and never that it allows nothing
else. When the news stories went, the five publisher hosts would have stayed open with
every test green. **Rule:** a list of permissions is tested both ways, *everything used
is allowed* and *everything allowed is used* (`allows no host the code does not fetch
from`).

## A frequency summed over a lemma's forms counts what the forms share *(added 2026-12-11)*

**Believed:** a lemma's frequency could be read by summing Leipzig counts over every
form Wiktionary lists for it. **True:** four things inflated the sums.

- The auxiliary (*haben*, *sein*) is listed among a verb's forms, so *aufblitzen*
  read about 3,900 per million.
- Wiktionary writes "-" for a missing comparative, and "-" is Leipzig rank 13.
- Homographs credit a rare lemma with a common word: *fasten* got *fast*, *trotzen*
  got *trotz*.
- A poem title filed as a name zeroed *Bürgschaft*.

**Rule:** count only letter forms. Never count a form that is another headword or one
a card already owns. Hand-check the top of every band before trusting it
(`scripts/corpus/path50k.ts`).

## A repository's licence is its code's, not its data's *(added 2026-12-11)*

**Believed:** the hermitdave subtitle list is MIT (ATTRIBUTIONS §1b, `config.ts`).
**True:** its README says "MIT License for code. CC-by-sa-4.0 for content." The list is
content. **Rule:** read a data source's licence where it names the data, not the badge
on the repository.

## A cap in a plan is modelled as the code applies it *(added 2026-12-11)*

**Believed:** the first draft of PATH-50K said "no scheduler can carry" 50,000 cards
"at Lexi's caps". It compared an *uncapped* review load with the cap numbers.

**True:**

- The caps are a preference. `store.ts` says so, and `FOCUS.tuning` hides them.
- What a cap does is throttle intake. Modelled as `buildBriefing` and
  `SESSION_CEILING` apply it, one default session a day reaches 7,591 cards in ten
  years, fewer than the corpus already holds.
- The owner asked the question that found it: "why can't we remove the cap?"

**Rule:** when a plan cites a limit, simulate the limit as the code applies it, then
say what lifting it costs. A limit compared with an unlimited load answers a question
nobody asked.

## A batch the gate passed can still fail --strict *(added 2026-12-11)*

**Believed:** a batch that passes `authoring:new` lands clean.

**True:** the gate writes a Singularetantum (*Anonymität*, *Knochenmark*, *Okzident*)
with a null plural, and `validate --strict` counts a null plural as a warning. Also,
`new-cards.ts` exits 1 whenever any candidate is rejected, even after a good write, so
an `&&` chain stops there without a word.

**Rule:** after `--write`, run `fetch-plurals.ts --all` and `fix-authored` before
validating. Run the landing order as its own command, not chained to the write.

## A background run reports its last command's exit *(added 2026-12-11)*

**Believed:** the notification "completed (exit code 0)" for `npm test > log; echo
"exit $?" >> log; tail log` meant the suite passed.

**True:** it reported `tail`'s exit. The log's own last line said `exit 1`: four tests
in two files had failed (*verhängen*'s conjugation, a US spelling). Batch 2 was
committed with "npm test passes" in its message, and was amended once the suite really
passed.

**Rule:** before a commit, read the runner's own summary line (`Test Files … passed`)
or run it in the foreground. Never trust a wrapper's exit code. (Same class as *A pipe
reports the last command's exit*.)

## A worktree that borrows `node_modules` runs the main checkout's dependencies *(added 2026-12-12)*

**Believed:** the suite passed at 23:57 and failed at 12:35, after a docs-only change,
so the change broke it.

**True:** this worktree's `node_modules` is a symlink into the main checkout. In
between, the main line (3a20f51) removed the tutor and `@anthropic-ai/sdk` with it, so
`tutor-server.test.ts`, still on this branch, could no longer load (`Failed to load url
@anthropic-ai/sdk`). Nothing in the diff touched it, and a merge onto the main line
deletes the file.

**Rule:** when a worktree's suite fails on an import, compare its `package.json` with
the main checkout's before blaming the diff. Report the file that could not load, not
just the pass count.

## An owner's step about a live system is read from it first *(added 2026-12-12)*

The world brief's BACKLOG item and the project memory told the owner to delete the tutor's
three variables from the Vercel project once the deploy was out. The step came from the
tutor's setup instructions, which said how to *set* them, not from the project. When the
owner said yes, `vercel env ls` found no variables in any environment: the tutor was never
set up on production. Nothing was harmed, but the to-do sent the owner after something
that was not there. **Rule:** before a doc gives the owner a step about a live system (a
variable, a key, a domain, a store record), read that system and write what it holds.

## A repair can already be inside the batch it repairs *(added 2026-12-12)*

Replaying `docs/path-50k`'s batches onto `main`, I told the owner that the branch's merge
notes skipped a step, the spelling repair `path50k-spelling-02.json`. Its dry run was refused:
"expect no longer matches the corpus (already fixed, or a stale batch)". The branch had
corrected the card batch itself after writing it, so the replayed cards already said
*criticise*. The notes were right and I was wrong. Nothing was harmed, because the
expect-guard is what refused it. **Rule:** before calling a replay step missing, dry-run it.
A refusal as already fixed means the batch it repairs was corrected too.

## Another session can merge the branch first *(added 2026-12-12)*

Asked to merge `docs/path-50k`, I replayed its batches onto my branch and committed the
merge (`9c64ca1`) without fetching. `origin/main` already held `640aa79`: the path's own
session had merged the same branch, the same way, and deployed it minutes earlier. Both
merges had the same corpus and code; only four docs differed. Mine was never pushed. It was
dropped, and my two docs commits were replayed onto `640aa79`. **Rule:** several sessions
share this repository and its refs. Run `git fetch origin` and read `origin/main` before
starting a merge, not only before a push.

## A skill outlives the feature it documents *(added 2026-12-12)*

**Believed:** the tutor's removal (3a20f51) swept every reference to it, because the
docs that record it (VISION, BACKLOG, CHANGELOG) were updated in the same pass.

**True:** the `lexi-deploy` skill still told every deploying session to check
`ANTHROPIC_API_KEY` and `TUTOR_ACCESS_CODE` for `api/tutor.ts`, which no longer exists.
`CONTRIBUTING.md` still said the exam room was removed, though it
returned as Prüfung on 2026-11-26. Instruction files are read as orders, not as history, so a stale
one sends a session to act on something that is gone. BOARD's routing table and ROLES
named `lib/ai.ts`, `api/tutor.ts` and `lib/news/` too, until 0707fbe.

**Rule:** when a feature goes, grep `CLAUDE.md`, `.claude/skills/`, `.claude/rules/` and
`CONTRIBUTING.md` for its files and its name in the same commit. They are the files a
session obeys without checking.

## The first transcription on a page can be a note's *(added 2026-12-12)*

The gate gave *das Lithium* the IPA /i/. `parseFacts` took the first `{{Lautschrift}}` in
the German section, and on that page it sits in an `{{Anmerkung}}` above the
pronunciation. It belongs to a historical note about the word's short *i*. The page's own
line reads "IPA: meist [ˈliːt͡si̯ʊm]". The pass count said nothing; reading every card in
the report caught it.

I then checked the corpus for IPAs far shorter than their words. Three shipped cards carry
another word's transcription:

- *umgehen mit* has /ˈzuːdl̩n/, which is *sudeln*'s;
- *seit Langem* has /lɛŋst/, which is *längst*'s;
- *Klimagerechtigkeit* has /ˌt͡suˈɡuːtə/, which is *zugute*'s.

**Rule:** a fact is the page's only where the page says it is about the word. Read the IPA
from the `{{IPA}}` line, and treat a transcription far shorter than its word as unread.

## A capital at the clause end passed for a particle *(added 2026-12-13)*

The matcher confirms a separable verb by finding its particle at the end of the
clause, and it compared lowercased tokens. Batch 10 added *standhalten*, and ownership
handed it *«Wir halten unser Wissen ständig auf dem neuesten Stand»*: the noun *Stand*
closed the clause, and lowercased it is *stand*. The stem side already refused a capital
inside a sentence (*an der Grenze* is not `grenzen an`). The particle side did not.
Across 28,600 examples, the fix changed those two tokens and nothing else.

**Rule:** lowercasing a German token throws away the one letter that says it is a noun.
Before comparing lowercased German, ask whether the capital was the evidence.

## A page with two entries of the same gender gave the first one's IPA *(added 2026-12-13)*

The gate gave *das Gros* ("the bulk") the IPA /ɡʁɔs/. The page has two neuter entries:
*Gros* /ɡʁɔs/, twelve dozen, comes first, and *Gros* /ɡʁoː/, the bulk, comes second.
Gender could not tell them apart, so the gate took the first. It flags two verbs on one
page and withholds their IPA, but it has no such check for nouns. `fetch-plurals` caught
it: it refused the plural because "homographs on one page disagree (Grosse vs Gros)".
**Rule:** when the plural lookup reports disagreeing homographs, the IPA came from the
same mixed page. State the IPA from the card's own entry.

## A widget the system lists is not a widget it shows *(added 2026-12-14)*

The Mac build of 2026-12-12 compiled the widget extension with `swiftc`, as Xcode
would, and took `pluginkit` listing `app.lexi.desktop.widget` as proof it worked. Its
build script said the widgets reached the gallery once `pluginkit -a` ran. They never
did: on 2026-12-14 the owner searched the gallery for *lexi* and found nothing, and the
system log shows `chronod` failing to read the extension's widgets every time it asked,
from 2026-12-12 on. The extension launched and quit about 45 ms later, before `chronod`
could reach it. The cause was the entry point. Xcode links an app extension with
`-e _NSExtensionMain`, which sets the extension up before Swift's `main` runs, and
Apple's own widgets start there. Ours started at the plain `main`.
**Rule:** a system service listing an extension says that it is installed, not that it
works. Prove a widget by the consumer's own record (`chronod`'s descriptor query in
`log show`) or by the gallery itself. When you rebuild by hand what Xcode builds, compare
the binary with one Xcode made (`otool -l`, `LC_MAIN`), not only the plist.

## A synonym was refused as a card and offered as a meaning *(added 2026-12-14)*

The meaning drill drops any candidate that is a synonym card of the answer, in both
directions. *springen* lists *eilen*, so *eilen* never stood beside it. But *sich
beeilen* carries the same gloss, "to hurry", lists no synonyms and is listed by none,
so "to hurry" still stood beside *springen* as a wrong answer, and a learner who knew
the pair was marked wrong. The sweep that guards it caught this only now and then,
because the distractors are drawn at random: CI failed one run in forty with nothing
changed.
**Rule:** what a distractor offers is its gloss, not its card. Exclude by the meaning
a synonym carries. And test a random draw's pool, not the draw, or the test is a
coin.

## Three borrowed IPAs were six, and the gate was not the cause *(added 2026-12-14)*

BACKLOG named three cards carrying another word's IPA and guessed the gate had put
them there. Bisecting `vocab.json` put all three in its first commit (2026-06-28),
months before the gate. Each came from a page whose *text* mentions the card's term:
*sudeln* defines "mit Flüssigkeiten umgehen", *längst* "seit langem", and a citation
on *zugute* is titled "die Suche nach der Klimagerechtigkeit", which is the mark of a
full-text search standing in for a title lookup. No script in the repo does that
today. Grouping the corpus by IPA found three more: *die PIN eingeben* has
*Eingabe*'s, and *silbern* and *golden* have *Silber*'s and *Gold*'s. The same
grouping found four pairs of duplicate cards, one of them misspelt (*Dynastíe*).
**Rule:** when a defect has a signature, sweep for the signature before repairing the
named cases. A number in a finding is what someone noticed, not what is there.

## A ruling that narrows a fact needs the source that narrows it *(added 2026-12-14)*

**Believed:** the 77 rulings in `plural-lookup-07.json` (2026-09-25) were facts. Each
cites its de.wiktionary page and gives a reason for the forms it drops: "Porträte is
rare", "Kölsch: the beer is counted", "Nikoläuse is jocular".
**True:** the citation was for the forms kept. For the forms dropped, 18 pages say
nothing at all, *Kölsch*'s page says no plural (`{{kPl.}}`) under both nouns, and
*Nikolaus*'s cites a source calling *Nikoläuse* the usual form. A dropped plural is
not harmless: `pluralVariants` builds near-misses such as *Porträte*, *Toaste* and
*Saisonen*, and only the card's own forms are kept out of the options, so the drill
offered a correct plural as the wrong answer. A first measure over `inflections.json`
said 2,778 cards; it counted *Berufen* and *Vaters*, cases that are not nominative
plurals, and was the check's bug.
**Rule:** a reason for leaving a form out is a fact as well, and it needs a source.
Where the page lists a form without comment, store it after the form taught.

## A preview server serves the checkout it was started in *(added 2026-12-21)*

The persona drive for the Heftskizzen opened `lexi-clean` on the simulator and found no
picture on any surface. That server's root is the main checkout, which has none; the
work was in a worktree. Building the worktree with `npx vite build --base ./ --outDir
art/heftskizze/probe.local/app` (ignored) put its production build under the served root,
and the server serves it as static files at
`/lexi/.claude/worktrees/<name>/art/heftskizze/probe.local/app/index.html`. A base of
`/lexi/@fs/…` loaded React twice; a base of `/lexi/.claude/…` was prefixed with `/lexi`
again and 404ed.

**Rule:** before driving a change, check that the page runs the code with the change in
it. To drive a worktree from a running server, build it with `--base ./` into an ignored
folder under that server's root, and build again after every edit.

## A voice's licence is also its base voice's *(added 2026-12-22)*

**Believed:** Piper with the Thorsten voice was the one admissible German voice.
`registry.ts` gave its weights as `CC0-1.0`, and LOCAL-AI.md's decision 1 said "the voice is
CC0 and the engine is open source".
**True:** CC0 is the licence of Thorsten Müller's recordings. The model card's last line reads
"Finetuned from U.S. English lessac voice", and that voice was trained on the Lessac
recordings of the Blizzard Challenge 2013, whose licence is for research and forbids
commercial use. `admissible()` refuses weights like that, and it passed these because it was
told the dataset's licence instead of the model's. Nothing had been rendered or shipped.
**Rule:** a model carries every licence in its training line. Read the card down to *finetuned
from*, follow that voice to its own data, and record the strictest licence found. "The dataset
is CC0" is a statement about the dataset.

## A numbered recording is another pronunciation, not another take *(added 2026-12-22)*

**Believed:** `De-Restaurant2.ogg` and `De-Restaurant3.ogg` are two takes of one word, so the
first one listed for the card will do. The A1 picker chose that way from the English
Wiktionary dump.
**True:** the speaker recorded each accepted pronunciation once. Take 2 ends in a nasal
vowel, as the card's IPA does, and take 3 says [ʁant]. *Orange* and *daneben* were wrong in
the same way, and nothing looked wrong: every file existed, named the right word and carried
an open licence. German Wiktionary lists the pronunciations on one line and the recordings on
the next, as a rule in the same order, or writes the pronunciation beside the recording.
**Rule:** match a recording to the card's own transcription, never to its word alone
(`scripts/corpus/voice/pages.ts`). When a new source sits beside an old field, compare the
two in both directions: the same check found cards whose IPA belonged to another word.

## A service's limit can be a ration, not a pace *(added 2026-12-22)*

**Believed:** Wikimedia's policy allows ten requests a minute from a client that names no
contact, so one recording every 6.7 seconds was inside it and a level would take over two
hours. The README said so before a level had been fetched.
**True:** it served ten or eleven recordings and then refused for ten minutes, at 7, 12 and
18 seconds apart alike. Going slower changed nothing until the pace fell under ten files in
ten minutes, which is most of a day for a level. With Lexi's repository named in the request,
the same service sent 886 files in twenty minutes and refused none (2026-12-25).
**Rule:** measure a service before writing down how long it takes. When two paces stop at the
same count, the limit is a count: pace the whole window, and stop knocking. Then read what the
service asks of a client. Saying who is asking can lift the limit, and whom to name is the
owner's to give.

## Two lists side by side are not a pairing until one is measured *(added 2026-12-25)*

**Believed:** German Wiktionary's recordings stand in the order of its pronunciations, so a
word's place on the page says which pronunciation its recording has. The picker was built on
that, and it moved *Orangensaft* to the file the page lists first.
**True:** nearly always. But the page has *Orangensaft*'s two recordings the wrong way round.
*Cent*, *erst*, *ledig* and *Training* each have one recording for several pronunciations, and
it does not say the card's. The sieve (`check.ts`) names four of the five as fitting another
pronunciation better. It misses *Cent*, whose first noise swells like an [s] where every [t͡s]
word starts at once.
**Rule:** a source that pairs two lists by position is making a claim. Test it on the thing
itself, on every row where the two could differ, before anything ships from it.

## A shuffle nobody measured *(added 2026-12-25)*

**Believed:** ordering a practice item's options by a small hash of its text would spread
the right answer over the places.
**True:** over the 66 sheets the hash put it in one place in most items, so a learner
pressing the same button would have passed. It looked random on the three items I read.
**Rule:** a shuffle is a claim about a distribution, so count it: `uebungen.test.ts` holds
the right answer's place to a spread across every sheet. Seed a real generator (mulberry32)
rather than taking a hash modulo the length.

## A filter that hides what the app itself taught *(added 2026-12-25)*

**Believed:** the level filter chose which new words a learner meets.
**True:** it also filtered what came back. A lesson above the filter graded its words, wrote
their schedules, and Heute never served them again. Nothing failed: the cards were simply
due for ever, in a list no screen shows. `studyLevel()` had the same shape: it read the
placement, so a learner who finished a level stayed in it.
**Rule:** when a scope decides what is *offered*, check separately what it does to work
already *done*. The test is one card graded outside the scope and a day passing.

## "Nothing is missing" from a list written by hand *(added 2026-12-25)*

**Believed:** *Download the words* put everything on the device, as its label said.
**True:** it fetched four lazy screens. The chapters, films and exam papers had since been
split into chunks of their own, and Settings, search and two feed slots were never listed.
The test beside it walked `public/data/` and could not see a chunk.
**Rule:** a claim of completeness needs a test that enumerates from the source.
`offline.test.ts` now reads every `import()` in `src/` and fails on one the pack does not
fetch.

## A class closed by one signature is closed only for that signature *(added 2026-12-25)*

**Believed:** the sweep of 2026-12-14 had found every borrowed IPA, and `ipa-shared.test.ts`
kept the class shut.
**True:** it finds an IPA that two *cards* share. *profitieren von + D* (*Themengebiet*'s),
*mintgrün* (*Wickelkleid*'s), *die Selbstfürsorge* (*Pflegeabhängigkeit*'s) and *das
Kulturerbe* (no German word's) had borrowed from words that are not cards, so they stayed on
main. A branch of 2026-11-21 had found and repaired all four by comparing each IPA with its
own card's spelling, and that commit was never merged. And a page that lent its IPA often lent
more: *die Klimagerechtigkeit* got its own IPA back and kept *zugute*'s definition and both
its examples.
**Rule:** before calling a class closed, write down what the check cannot see. When one field
came from the wrong page, read every other field on the card. And look through the unmerged
branches for the same finding before starting on it.

## A speaker's account is not one voice *(added 2026-12-25)*

**Believed:** a file under the main speaker's name is the main speaker's voice, so a level
sounds like one teacher. A1 went live on that. Every file named its word, carried its licence
and matched its card's IPA.
**True:** four of A1's clips are somebody else. German Wiktionary says so beside three of them
(*die Schule*, *das Auto*, *der Unterricht*): "kindliche Stimme", a child's voice, written where
other entries write a pronunciation. `pages.ts` looked there for IPA, found none and dropped the
note without a word. Nothing says it about the fourth, *die Hausaufgabe*; its pitch does.
**Rule:** an account uploads whoever is in the room. Read what a page writes beside a file, and
let a parser report what it cannot use instead of dropping it. Then measure the voice as well as
the word: `check.ts` lists the clips whose pitch is far from their speaker's own.

## A choice is wrong only against its own prompt *(added 2026-12-25)*

**Believed:** two readings of the 587 practice items had left no wrong option that is good
German.
**True:** a third, asking of every option "when would a German say this?", found more. *Ich
trinke lieber Tee und Kaffee* is a sentence, *Wir wissen nicht, was wir tun sollten* is
another, and *Der Plan ist eben teuer, aber nötig* is what people say. Written items took
the past and never said so, and sentences to put in order refused the second clause first.
**Rule:** read an item without its rule, because the learner does. For each wrong option look
for the situation that makes it right, then change the option or say the situation in the
prompt. For a sentence to order, try every piece in position 1.

## A check that CI does not run is a promise nobody keeps *(added 2026-12-26)*

**Believed:** `corpus:selftest` passes 39 of 39. BACKLOG says so, CONTRIBUTING asks every
contributor to run it, and its own first lines say "run it in CI".
**True:** on a clean clone it failed three of 39. Its one missing verb was *meinen*, and the
matcher has since learnt that *meinen* is also a form of *mein*, so the build rightly stopped
counting it as a gap. CI never ran the script, so a newcomer would have met the failure first.
The same clone has three more commands that stop at once: `corpus:audit` and `corpus:relevel`
read a `grammar.json` that is gone, and `corpus:onboarding` names a script that is.
**Rule:** a check a document asks for runs in `npm test` or CI, or the document does not ask for
it. When a file is deleted, run every `package.json` script that could read it.

## A public page outlives the feature it describes *(added 2026-12-26)*

**Believed:** the about page could not lie. Its build throws when a word, a compound or a
count on it is not in the shipped data.
**True:** it advertised *Stories, German news on the topics you choose* for two weeks after the
stories went (2026-12-12), and it said "checked by machine" without saying that a model wrote
many of the glosses and examples, which the legal page and every word page do say. The build
checks the German and the counts. Nothing checks a sentence about a feature. The install
screenshots had gone stale the same way: no drawings, no recordings, one practice paper a level.
**Rule:** when a feature goes or arrives, grep the public pages for it (`scripts/pages/about.ts`,
`index.html`, the manifest, `store/listing.json`, README) and run `npm run screens`. A claim
that the facts are checked stands beside the line that says what a model wrote.

## Two true sentences can make a false one *(added 2026-12-26)*

**Believed:** the first session was finished, because each part had been reviewed and tested.
**True:** the faults were between the parts. The recap said "Nothing is waiting tomorrow" three
lines above "These 10 words come back on their own". The placement test said Lexi "skips the
words you already know", and the queue it fed started at A1. The button said ten words, and the
counter's end moved away with each one.
**Rule:** when a screen makes a promise, follow it to the screen that keeps it, as the learner
who did best as well as the one who struggled. A perfect score was the case nobody had driven.

## A comment that says it is accessible is not a name *(added 2026-12-26)*

**Believed:** DESIGN §10 called `lang="de"` on every German string "enforced" by the linter. And
`index.css` hid the bottom bar's labels at the largest text sizes because the icons "keep … their
`aria-label`s, so nothing is lost to assistive tech".
**True:** the linter checks that a `lang` is a real language. It cannot know that a string is
German, and most of the exam room was untagged: reading texts, tasks and model answers, all read
out by an English voice. The tab buttons never had an `aria-label`. At those text sizes the five
doors of the app had no name at all, and the learners who meet that are the ones who use both.
**Rule:** when a doc or a comment says a machine enforces something, find the check and break it
once. And audit the states the CSS switches into (large text, 320 px, dark), not only the page as
it opens: the default screens passed the same audit.

## `load` does not wait for a script's own fetches *(added 2026-12-26)*

**Believed:** work hung on `load` runs after the first screen has what it needs. The comment beside
the inflection table said "after first paint and never before it".
**True:** `load` waits for what the page names, not for what a script fetches. It fired as soon as
the bundle had run, and the inflection table shared the connection with the cards the first word
was waiting for.
**Rule:** hang deferred work on the thing it must not delay (`afterFirstWord` in `main.tsx`), and
read the network timeline before believing a comment about order.

## Two halves tested against each other's mock leave the join untested *(added 2026-12-26)*

**Believed:** the write guard made losing a grade structurally impossible. The store's tests
passed on a mocked `lib/idb.ts`, and `lib/idb.ts` had tests of its own.
**True:** five losses sat where the two meet. The mock's connection never died, its boot
without IndexedDB was never followed by a good one, and its writes finished at once. The real
write reads first, so a page that was closing never reached the second half.
**Rule:** for anything that must not be lost, run one test through the real storage to a new
page load, and one in a real browser that leaves right after the action
(`store-durability.test.ts`, `scripts/e2e/journeys.ts`).

## A flaky test of a promise is a report *(added 2026-12-27)*

**Believed:** a journey that failed once and passed on the next run had met a busy machine.
**True:** *a grade given just before leaving is saved* was losing the grade, in the moment between
IndexedDB's read and its write.
**Rule:** when a test of something that must not be lost fails once, find the moment it failed in
and force it, before running it again for a pass.

## A stopped clock keeps every sound it is given *(added 2026-12-27)*

**Believed:** a tone started on a suspended AudioContext either plays when it resumes or is lost,
so `chime` could call `resume()` and schedule the tone in the same breath.
**True:** the context's clock stands still while it sleeps, so every tone is scheduled for the same
moment and kept. Four answers during a stuck `resume()` queued 20 oscillators that would all have
sounded together. The unit tests used a fake context that was always running.
**Rule:** schedule sound only on a running context, and drop what is late. Test the state the
platform leaves you in, not only the one you hope for.

## A test faster than a person meets the guard against fast taps *(added 2026-12-27)*

**Believed:** a red *a grade given just before leaving is saved* meant that a grade was lost.
**True:** the grade was never given. A card ignores a grade in its first 280 ms on screen, on
purpose, and the browser test sometimes pressed sooner. Which journey failed changed from run to run.
**Rule:** when a browser test fails now and then, first check that its press did anything. Drive
the app at a person's pace, or read the guard that refused the press.

## Two green branches can be red together *(added 2026-12-27)*

**Believed:** three pull requests with passing checks and one line of conflict could be merged one
after another.
**True:** one had added a test that every file the app loads on demand is in the offline download,
and another had added two such files. Each branch passed alone, and git saw no conflict between
them. Merged one by one, `main` would have failed after the second, and Vercel deploys a failing
`main` all the same.
**Rule:** join the branches on one branch, run all of CI there, and merge that once.

## A sweep that grows with the square of the corpus *(added 2026-12-27)*

**Believed:** a limit of 60 seconds was plenty for a test that sweeps the corpus.
**True:** *cannot be beaten by the shape of the options* builds a question for every third card,
and each question asked every card for its synonyms. Both sides grow with the corpus, so the time
grows with its square. On a slow CI runner it passed the limit. The learner's phone did the same
scan for each meaning question. An index of the synonyms removed most of the time.
**Rule:** when a corpus test comes near its limit, profile it before raising the limit or taking a
smaller sample. A lookup that scans every card belongs in an index (`lexicon`, `drills.tsx`).

## A check that a word is known never asks whether it is the word *(added 2026-12-27)*

**Believed:** the story's German was sound, because every chapter passes its level check and had
been read through once for continuity.
**True:** a waiter asked *Zusammen oder separat?*, which is a card at A1 and what no waiter says;
he says *getrennt*, a card at A2. Leyla wore *ein Tuch* and Frau Petzold had *eine Entzündung der
Lunge*, because *Kopftuch* and *Lungenentzündung* are no cards. The check had pushed each line
towards a word it knew, and it passed the result.
**Rule:** write the line a German would say, then look at the level check. When the right word is
above the level or not a card, use it: the check has an allowance for that. If a line needs a wrong word
to pass, change the scene.

# Lexi — what we are building, and what we refuse

**The anchor document.** Every other doc in this folder is downstream of this one. When
two docs disagree, this one decides; when this one is wrong, change it here first and
let the others follow.

## Contents

- [What holds today](#what-holds-today)
- [The goal, in one sentence](#the-goal-in-one-sentence)
- [The 2026-09-05 refocus, and the ruling that did the cutting](#the-2026-09-05-refocus-and-the-ruling-that-did-the-cutting)
- [The six commitments](#the-six-commitments)
- [The multilingual arc](#the-multilingual-arc)
- [What Lexi refuses](#what-lexi-refuses)
- [Two layers, and they never wear the same chrome](#two-layers-and-they-never-wear-the-same-chrome-2026-09-05)
- [The gesture grammar](#the-gesture-grammar-2026-09-06)
- [Settled decisions](#settled-decisions)
- [Six questions, ruled](#six-questions-ruled-2026-09-09)
- [Open decisions — the honest list](#open-decisions--the-honest-list)
- [How the docs serve this](#how-the-docs-serve-this)
- [Superseded decisions](#superseded-decisions)

## What holds today

*A map, not a ruling. Each line names the section that rules it, and the section wins if
the two ever differ.*

- **Lexi teaches German words.** A drill tests a property of the word, never a rule of the
  language. A film may explain a rule, a unit's practice sheet tries it out, and neither
  grades a card.
  ([The vocabulary ruling](#the-2026-09-05-refocus-and-the-ruling-that-did-the-cutting);
  refusal *Drilling grammar*; *The course returns, as films*; *Practice sheets*.)
- **The front door is a feed, and there is no home screen.** One word per screen, nothing
  in it grades, and the bookmark is the instruction.
  ([There is no home screen](#there-is-no-home-screen-and-the-front-door-is-a-feed);
  refusals *A home screen* and *Grading the feed*.)
- **Only a deliberate answer writes FSRS.** Films, chapters, the practice sheet, the
  writing task, a unit's test, the library, Prüfung, Jetzt, Wortbau and the daily brief never do. In the course, only the
  lessons do. (*The course becomes a place to stay*; *The exam room returns*.)
- **Exams guide the progression and are never the goal.** No exam date ranks work, and
  Lexi does not answer *am I ready*. (*The exams guide the progression*; Track E #10.)
- **The course** is 66 units from A1 to C2, each with a film, a practice sheet, a chapter,
  lessons, a writing task and a test, and every card has one home unit. C1 is one line through
  Kern, Beruf and Hochschule. (*The course becomes a place to stay*.)
- **The plan** is a learner's own level and date, and what each day has to hold to meet
  every word on the way. It changes the pace and never the order. (*The plan*.)
- **The library** is 18 public-domain German books, read a page at a time, with every word
  one tap from its card or entry. (*The reading room returns as a library*.)
- **Prüfung** holds tests generated from the cards and papers in the telc/Goethe format,
  sat without Hören. (*The exam room returns, and Lexi is silent*.)
- **A person can say a word, and no model speaks.** A press plays a volunteer's own
  recording where an open one exists, at A1 and A2 so far. Sentences, Hören and the papers'
  listening parts stay silent until an open-source German voice exists. Two synthesized
  tones mark a checked answer. In one place the recording is the question: the ear trainer,
  which writes nothing. (*A human voice for single words*; *A drill that starts from the
  sound*; refusal *A closed voice*; *Two tones*.)
- **A card and a dictionary entry never wear the same chrome.** The corpus grows toward
  about 30,000 verified cards, and the lexicon answers the rest.
  ([Two layers](#two-layers-and-they-never-wear-the-same-chrome-2026-09-05).)
- **One horizontal axis, with the word at the centre.**
  ([The gesture grammar](#the-gesture-grammar-2026-09-06).)
- **Nothing runs off the device.** No server, no LLM code. A model returns only as an
  open one on the learner's device, and switching one on is a Reserved matter.
  (*Built for open models*; *Die Welt heute*; open decision 1.)
- **The daily brief** is German Wikipedia's news box, read in the German its editors
  wrote, never machine-translated. (*Die Welt heute*.)
- **The feed's two other slots:** Jetzt tells the time as a German says it, with
  regional German beside the standard, and Wortbau builds a compound from hand-picked
  rows. (*The feed knows what time it is*; *Regional German beside the standard*;
  *Wortbau*.)
- **A card says what its word has to do with English**, and that line is shown, never
  drilled. (*The transfer line*.)
- **The web is the product.** A native shell wraps it and never forks it. (*The web is
  the product*.)
- **The look is das Heft**, the German school exercise book. (Commitment 1.)
- **A learner's work is the only copy.** No schedule is deleted because a feature moved,
  and the corpus is never hand-edited. (Commitment 2.)
- **Still open:** accounts, learner-added words, a published frequency ranking, Trails,
  and billing. ([Open decisions](#open-decisions--the-honest-list).)

---

## The goal, in one sentence

**A beautiful, bulletproof, effective, open-source, pedagogically sound app that makes
an English speaker know more German words — built so that a second language pair is an
implementation, not a rewrite.**

That sentence has one clause it did not have before 2026-09-05: **more German words.**
It is the clause that decides everything else.

---

## The 2026-09-05 refocus, and the ruling that did the cutting

Lexi had become five destinations and, behind them, a 140-point grammar syllabus with
its own exercise bank, twelve Goethe/telc certificate papers with a five-surface exam
room, a 3D brain observatory, a typing race, a worksheet printer, a Redemittel bank and
a reading room with its own i+1 sentence feed. Every one of those was well built, and
several were genuinely ahead of what the big consumer apps do.

They were also *seven different products sharing a scheduler*, and they competed with
each other for the twenty minutes a day anyone actually has. So:

> ### The vocabulary ruling
>
> **A drill earns its place if it tests a property of the word. It goes if it tests a
> rule of the language.**

That line is not a compromise, and it is not "grammar is unimportant". In German a noun
without its gender and its plural is a *half-learned word* — `der Tisch → die Tische` is
vocabulary. Kasus, word order, the Perfekt and the Konjunktiv II are the language's
rules, and teaching them well is a different product with a different shape.

| | Kept | Cut |
|---|---|---|
| **Drills** | gender · plural · recall (English→German, typed) | conj · cloze · word order · transform · Kasus · separable · reflexive · dictation |
| **Rooms** | the feed · Themen · Üben · Fortschritt | the grammar syllabus · the exam room · the observatory · the typing race · the worksheet printer · the reading list |
| **Data** | `cards.json` · `detail.json` · `sectors.json` · `freq.json` · `provenance.json` · `audio.json` | `grammar.json` (2.3 MB) · `brain-mesh.bin` (934 KB) · the 110 `kind: 'grammar'` cards, filtered at load |

> **Widened 2026-09-06, and the ruling is what widened it.** Most words offered a
> *single* exercise, because the three kept above are noun facts and a verb has none
> of them until it is known. Six more now sit behind the graduation cap — `reverse`,
> `cloze`, `usage`, `conjugate`, `degree`, `synonym` — and every one passes the same
> test: it asks about **this word**. Adjective declension and Kasus stay retired
> because they are identical for every word, so drilling them teaches German grammar
> rather than this vocabulary. Conjugation is the boundary case and lands *inside*:
> which verb is strong is a fact about the verb and nothing else.
>
> The split matters. `practiceModes` is that bank, reached only when a learner asks
> for it; `eligibleModes` — what the scheduler weaves into a session unasked — is
> still the original three, because `reverse` and `cloze` apply to every card and
> merging the two turned a forty-item day into mostly drills.

*Two cells of that table were reversed on 2026-11-26: the exam room is a room again
(Settled decisions, *The exam room returns, and Lexi is silent*), and `audio.json` stopped
shipping with every voice in the app.*

*Diktat — hear a sentence, type it — went the same day, on the same rule pointed one
notch finer: it was the only drill whose unit was a **sentence** rather than a word, and
the only one that failed silently when a device's speech synthesis was unavailable. Its
machinery is still in `drills.tsx` (`dictatable`, `TypeItem`), so bringing it back is one
item component and one line in three lists.*

**What it bought, measured this session** — `npm run build`, `npm test`, and
`git diff --stat HEAD -- src/` — the bundle went **863 KB → 714 KB** (261 → 212 KB
gzipped), the `three` dependency and its 487 KB chunk went, 440 KB of certificate papers
went, and **3.2 MB** of data files stopped shipping. `src/` went **41,960 → 21,062
lines** across 183 → 115 files. The suite went 1,052 → 600 tests, and every removed test
covered a removed feature.

### There is no home screen, and the front door is a feed

*Added the same day, from the reference apps — Monkey Taps' **Vocabulary** and the
Goethe-Institut's **Vokabeltrainer**.*

Lexi had a daily briefing called **Heute**: a greeting, the date, a streak, a placement
nudge, a level strip, a goal line, a backlog burn-down, a queued count, three
short-session budgets, a preview of the scheduler's reasoning, and a Start button. Every
one of those was true. Together they were a page whose entire job was **to get you to a
card**. A page whose job is to get you somewhere is a page you delete by going there.

But the thing it went to is not a card. **It is a feed** (`views/Feed.tsx`): one German
word per screen, scrolled, with the pronunciation, the meaning and an example all
present. The flip card is the right shape for a *test* and the wrong shape for a *front
door*, because it demands a verdict from somebody who has not yet decided to study. You
opened Lexi and it asked you a question.

A feed asks nothing. And meeting a hundred German words on a bus is worth something on
its own — it is the thing a person will actually do on the days they will not sit a
session.

**The feed does not grade, and that is the whole design.** Scrolling produces no evidence
about what somebody knows. A feed that quietly marked words *seen* would corrupt the
schedule with the strongest possible signal, inferred from the weakest possible event —
a thumb moving. Nothing in the feed writes an FSRS card.

What it *can* honestly record is what the learner deliberately did: they stopped on a
word and pressed something. **Bookmark is the instruction** — *teach me this one* — and
`buildBriefing` serves saved words at the front of the next session. That is the loop:

> **browse freely → save what catches you → Üben teaches you what you chose.**

Two lists, kept apart because they mean different things. *Saved* steers the scheduler.
*Favourite* is a keepsake and changes nothing about what you are taught — a list you
curate for pleasure stops being pleasant the moment it starts assigning you homework.

**The order is not random.** The reference app shuffles a word list. Lexi has a
scheduler, so the feed is ordered by it: due first, then unseen words from your thinnest
topics, then the rest of the level-filtered lexicon by frequency. Scrolling with your
eyes shut still meets the right words in roughly the right order — the one thing a feed
can inherit from a scheduler, and something no content budget can buy.

This also retired the *two rooms* rule — the session as a full-bleed room with no
navigation. That rule was right about density and wrong about navigation: **a room the
app can drop you into cannot be a room you have to know how to leave.**

### What this is not a licence for

- **Not "vocabulary apps are simple".** The four remaining drills are the *hard* half of
  knowing a word, and `recall` — the only one that asks the learner to produce German —
  is the one the app was weakest on. It got promoted, not removed.
- **Not "delete anything with a low tap count".** Every cut above is the same argument
  applied consistently, and the argument is about *what the app is for*, never about
  usage. Nothing here was measured by engagement, because there is no telemetry and
  there is not going to be.
- **Not irreversible.** The corpus still carries the grammar cards; they are filtered at
  load in one line in `data/index.ts`. Every learner's `gex:*` and `gram:*` FSRS
  schedules are left exactly where they are (`store.ts`) — inert, correct, and there if
  the syllabus ever comes back. Git history holds the code.

---

## The six commitments

### 1. Beautiful

Not "styled". The app draws on the German design tradition it teaches — Otl Aicher and
HfG Ulm, cartography, the printed lexicon — because form matching subject is the
difference between a tool that looks competent and one that feels like its subject.
The identity is **das Heft** — the German school exercise book: a paper ground, Königsblau
ink, a yellow highlighter for the one thing that matters on a screen, the three article
highlighters drawn under *der*, *die* and *das*, red pen for corrections, squared paper
for the exam room and a rubber stamp for a result *(2026-11-26; was the card box, which
was the Atlas)*. [DESIGN.md](DESIGN.md) is the system of record.

**Forbids:** a visual language that could belong to any dashboard. Motion that has a
library instead of a director. Restraint used as a synonym for absence.

**Measured by:** one type ramp, zero hardcoded palette values, one documented motion
scale — all currently enforced and testable.

### 2. Bulletproof

A local-first app holds the only copy of something a learner spent a year building.
Losing it is not a bug, it is a betrayal. So correctness is a first-class feature: a
corpus that is never hand-edited, id migrations that carry FSRS schedules through every
rename, entrance animations that can never gate content, and a typo-tolerance that
refuses to forgive a *real German word*.

**Forbids:** a schedule that can be silently re-pointed, or deleted because a feature
moved. A number on screen that nothing verifies. Any change to `public/data/*.json` that
did not go through a script.

**Measured by:** `npm test`, `npm run typecheck`, `npm run corpus:validate` — all green
before anything merges. Every retired card id has an `ID_MAP` entry. **The boot cannot
hang**: the lexicon fetch and the progress hydrate are both budgeted, so a storage layer
that never answers yields the app or an error, never a splash forever.

**And it is driven, not only tested.** `src/lib/devseed.ts` (development only, absent
from the production bundle) constructs ten learner states — cold visitor to C1 — so the
surfaces that only exist after a thousand grades can be *looked at* on a real phone. Six
defects came out of the first hour of doing that, none of them findable from a desktop
browser. See LESSONS.

### 3. Effective

The app exists to make people know German, not to make people open the app. Every
retention mechanism is judged against that: the streak is allowed because it is honest,
push notifications are still undecided, and leagues are refused outright.

**Forbids:** engagement machinery that works by manufacturing anxiety. Any number that
flatters. Any claim of competence the evidence does not support — this is why
`candos.ts` shows what a level *is* and never says "you can".

**Measured by:** the honest ones. *Recognised* is ratcheted and cannot be manufactured
by narrowing a filter, and it is now shown beside *recalled*, because a word you can
only recognise is half a word and the app should say so.

### 4. Open-source

**The code is MIT** ([LICENSE](../LICENSE)). The corpus is built from open data with
every source, licence and obligation recorded in [ATTRIBUTIONS.md](../ATTRIBUTIONS.md).
A school can inspect it, a learner can fork it, and nobody can be rug-pulled.

**Forbids:** a dependency that cannot be shipped under MIT. Bundling someone else's
content without checking its terms — the Tatoeba audio allow-list is the standard.

### 5. Pedagogically sound

The app teaches the way the evidence says people learn, and says out loud where it
doesn't. Spaced retrieval, interleaved formats, a first sight that teaches before it
tests, and a scheduler that shows its reasoning on every card.

**Forbids:** a drill that marks correct German wrong. Generated content that was not
verified — facts are looked up, never written. Fake scoring of anything a machine cannot
mark. **A caption that misdescribes the exercise underneath it** (the drill why-line is
per-mode for exactly this reason).

**Measured by:** [PEDAGOGY.md](PEDAGOGY.md), the standing critique. Its old headline —
*"the app measures the receptive half of what it has already built the machinery to
measure"* — is the thing this refocus acted on: production is now a quarter of the
drills instead of one of eleven.

### 6. English → German, expandable to other pairs

**Gloss language is English, and this is a scope, not an oversight** — the corpus is
English-glossed to the last card, so a learner whose English is itself a second language
pays a translation tax on every item, and they should learn that in the first ten
seconds rather than in week three. The German definition layer (`defDe`, shown from B2)
is the deliberate exception, gated on the *learner's* level rather than the card's.

---

## The multilingual arc

"Eventually French and Spanish" is today **a hope, not an architecture.** The
German-specific logic is real and load-bearing: the function-word list, umlaut folding,
the conjugation engine, adjective de-inflection, plural derivation, and the proper-noun
heuristic — which only works *because* German capitalises every noun, and which would
need inverting for French or Spanish.

**The refocus made this materially easier and it was not the reason for it.** The
language-specific surface is now smaller: `lib/matcher.ts`, `lib/conjugate.ts`,
`lib/surface.ts`, the four drills in `views/drills.tsx`, and the corpus pipeline. The
whole authored-grammar wing — 140 points of German syntax with no analogue in another
pair — is gone.

**The rule: do not do this speculatively.** Build the per-language interface when a
second pair is actually being built, because an interface designed against one
implementation is a guess. What *is* worth doing now is refusing to add new German
assumptions outside those files.

---

## What Lexi refuses

Each has been argued and declined on the record — reopening one means writing down what
changed.

| Refusal | Why |
|---|---|
| **Drilling grammar** | *Narrowed 2026-11-19 — it was "Teaching grammar".* The drills still test properties of words and nothing else; the vocabulary ruling above governs every exercise and the scheduler. What changed is that grammar may now be **explained** — in the course's films, which never grade. See Settled decisions, *The course returns, as films*. A rule drill (Kasus, word order, tense transforms) is still refused, for the reason the ruling gives. *Narrowed again 2026-12-25, under the owner's delegation of that day:* a unit's **practice sheet** lets the learner try the unit's idea on eight to ten written items, once, inside the unit. It is not a drill: it has no schedule, no queue, no streak and no FSRS row, and Heute never serves it. See Settled decisions, *Practice sheets*. |
| **AI conversation tutor** | Commoditizing category, needs a backend and keys, breaks the privacy-by-architecture story, six better-funded competitors already there. **Reopened 2026-09-09 against the GPT-6 Astra release and unchanged** — frontier inference got 2.5× *more* expensive, so the wrapper tutors move further from the frontier, not closer. Corrected while checking: this row said `lib/ai.ts` survives for build-time enrichment. **It does not exist. Lexi ships no LLM code**; the generator is a Claude session and the repo commits only the prompt, the batch and `verify.ts`. See BACKLOG's parked entry. **Narrowed 2026-09-24, at the owner's direction:** a *chatbot* is still refused; an optional, bring-your-own-key tutor that explains a sentence the learner is reading and corrects what they wrote back is built — see Settled decisions for what changed. **Closed again 2026-12-12, at the owner's direction:** the tutor went with the news stories it served. Lexi again ships no LLM code and runs no server code; a model returns only as an open one on the learner's device (`lib/engines/`, [LOCAL-AI.md](LOCAL-AI.md)). See Settled decisions, *Die Welt heute*. |
| **Competing on content volume** | Duolingo shipped 20,500 units in a quarter. You lose. Do not enter. *Squared 2026-12-12 with the 30,000-card path (Two layers):* that path is verified words in frequency order, which a learner reaches only with the time they choose to give. It is not units shipped. |
| **Leagues, streak-shaming, social pressure** | Four of six teachers and three of six learners in [PEDAGOGY.md](PEDAGOGY.md) named the absence as the reason they would recommend it. |
| **Machine-marked writing and speaking** | A drill that marks correct German wrong is worse than no drill. *Still refused as marking (2026-09-24):* the optional tutor's feedback on a write-back carried no score, no grade, and never touched FSRS or any number. Since 2026-12-12 there is no tutor: what a learner writes goes to their journal and is read back against the Redemittel. |
| **Speech-recognition pronunciation scoring** | Consumer ASR marks accented-but-correct German wrong, punishing exactly the learner who most needs encouragement. Minimal-pair *listening* is the honest version. |
| **A teacher dashboard** | Needs accounts, which every teacher persona named as the thing they would lose. |
| **Saying "you can now …" from a word count** | It would be the most dishonest sentence in the app. |
| **A home screen** | *New, 2026-09-05.* A briefing whose job is to reach a word is a word you have not shown yet. The app opens on the feed. |
| **A closed voice** | *New, 2026-11-26, at the owner's direction.* Lexi speaks with an open model or not at all. Every voice it had — the device's speech synthesis, a hosted neural voice, pre-rendered clips — came from a model nobody can inspect, reproduce or ship under the corpus's terms, and recognition the same. Until an open-source German voice exists that can be pinned and shipped, Lexi is **silent**: no pronunciation audio, no Hören, no listening parts in the exam room. IPA stays; it is text. *Narrowed 2026-11-30, at the owner's direction:* two synthesized tones mark a checked answer. They say no German and come from no model, so they are not a voice (Settled decisions, *Two tones*). *Narrowed 2026-12-22, at the owner's direction:* a person's own recording of a single word, under an open licence, may be played when the learner presses for it. A person is not a model, and the file can be inspected and shipped under the corpus's terms (Settled decisions, *A human voice for single words*). Whatever a model would have to say stays silent. |
| **Grading the feed** | *New, 2026-09-05.* Scrolling is not evidence. A feed that marked words *seen* would feed the scheduler its strongest signal from the app's weakest event. Bookmark is deliberate; a thumb is not. |

---

## Two layers, and they never wear the same chrome *(2026-09-05)*

Lexi **teaches** 6,700 cards and **answers** 93,046 dictionary headwords. The first
number is the product; the second is a service the product can afford to offer
because the data was already on disk.

They are different kinds of claim and the UI must keep them apart. A card is
machine-verified by `authoring:new` — gender, plural, part of speech and IPA looked
up and a disagreement a hard reject — and can be studied, drilled and scheduled. An
entry is an unverified Wiktionary gloss with one action: *note this word*, which
feeds the authoring queue.

**The moment an unverified gloss can be drilled, the thing that makes the corpus
worth trusting is gone.** Separate section, separate surface, different words on
screen. See `docs/DICTIONARY.md` for the measurement that decided the split: 11.7%
of dictionary nouns are compounds the matcher already decomposes, and 79.2% are
things a dictionary should hold and a trainer should never teach.

**Refused, on the record:** growing the corpus toward Duden's 148,000 headwords.
Nobody can review 148,000 cards — at 30 new a day that is 13.5 years — and the gate
that makes the corpus trustworthy does not survive being run that many times. The
corpus stops around 12,000; the lexicon answers the rest.

*Amended 2026-12-12, at the owner's direction* ("expand our graded cards to what an
incredibly well-read articulate and impressive adult can recognize and produce"): the
corpus grows past 12,000 toward **about 30,000 cards**. At that size a learner
recognises about 50,000 of the dictionary's words once compounds of two cards are
counted, the top of the measured range for educated native speakers
(`docs/PATH-50K.md`). Past about 30,000 a card adds little but itself: the words left
are rare in running text, or can be worked out from cards the learner already has. So
the refusal of 148,000 stands, on two grounds now: nobody could review it, and almost
nothing past 30,000 earns a card. Every card still passes the gate, and every batch is
read before it lands. The core (A1–C2) is produced; the cards past it are recognised,
on one clock, unless the learner promotes them. The lexicon answers the rest.

---

## The gesture grammar *(2026-09-06)*

Horizontal is **one axis with the word at the centre**:

    [ the entry ]        [ THE WORD ]        [ practice ]
                          the feed

You drag toward what you want, and the opposite drag always returns, because the
word never moved. Layers slide *inside* the shell, under the bars — the chrome
never disappears.

**Refused:** extending the strip to the tabs. Nesting a second horizontal axis
inside the word-level one is how a gesture grammar stops being learnable. Tabs stay
taps.

**Refused:** letting the feed grade. Unchanged and load-bearing. What the feed may
record is an *exposure* — a dwell, counted, never an FSRS write — used only to rank
which fresh word is introduced next.

---

## Settled decisions

Recorded so they are not re-litigated by drift. Date is when the call was made.

- **English-base** *(2026-07-27)* — stated in the README and the first-run hero.
- **The Atlas identity** *(2026-07-28)* — replaced by the card box, then by das Heft (commitment 1). Under [Superseded decisions](#superseded-decisions).
- **The card box** *(2026-10-11)* — replaced by das Heft on 2026-11-26 (commitment 1). Under [Superseded decisions](#superseded-decisions).
- **Consumer before schools** *(2026-07-27)* — superseded 2026-09-05. Under [Superseded decisions](#superseded-decisions).
- **Authoring is machine-gated, not human-gated** *(2026-08-11)* — `authoring:new`
  refuses to write a card it cannot verify against de.wiktionary, and every example must
  contain a real inflection proved by the app's own matcher.
- **Code is MIT** *(2026-08-13)*.
- **The vocabulary ruling, the feed, and the missing home screen** *(2026-09-05)* — above.
- **Track E's six** *(2026-09-09)* — below: ordered not composed, no explanation on a
  wrong answer, distractors unchanged, typed production only, dwell named to the
  learner, and *am I ready* answered by saying plainly that it is not.
- **Stories join the feed** *(2026-09-24)* — superseded 2026-12-12 by *Die Welt heute*, below. Under [Superseded decisions](#superseded-decisions).
- **An optional tutor, bring-your-own-key** *(2026-09-24)* — superseded 2026-12-12 by *Die Welt heute*, below. Under [Superseded decisions](#superseded-decisions).
- **The tutor moves behind Lexi's server** *(2026-10-04)* — superseded 2026-12-12 by *Die Welt heute*, below. Under [Superseded decisions](#superseded-decisions).
- **Focus: one thing, done well** *(2026-10-02, at the owner's direction)*. "Simplify
  Lexi to focus on expanding vocabulary — hide all grammar-related config — and excel
  at one thing before expanding to others." Four flags in `src/lib/focus.ts`, all off:
  - `grammar` hides the drills that test a rule of the language rather than a fact of
    the word (verb forms, comparison), the session's drill toggles, and the case a
    verb's preposition governs (`warten auf` stays; `+ Akkusativ` goes).
    **Gender and plural stay** — in German they are part of knowing a noun.
  - `speaking` hides *Sag es*; `writing` hides story write-back (the tutor's
    *explain* stays, because it helps a reader with the words they are saving);
    `tuning` hides daily pace and review intensity. *(2026-12-12: the write-back and
    the tutor went with the stories, so `writing` hides nothing today; the flag stays
    pinned, as the record of what this ruling chose.)*

  **Hidden means the defaults apply and nothing stored is touched**: every visible
  drill is on, pace is *steady*, retention is 90%, and the stored mutes, pace and
  target wait in localStorage for the day a flag is flipped back. No FSRS row is
  deleted — the hidden drills' `gym:*` schedules stay inert, like `gex:*` and
  `gram:*`. `src/focus.test.ts` pins the flags, so walking this back is a decision,
  not a drift. The refocus of 2026-09-05 narrowed what Lexi *teaches*; this narrows
  what a learner is *asked to configure and practise*.
- **Exam vocabulary is measured; exam prep stays refused** *(2026-11-10, the owner's
  choice between the two)*. Asked what a candidate needs to pass Goethe or telc, Lexi
  answers the half that is vocabulary. `npm run corpus:examcov` holds the corpus to
  Goethe's A1, A2 and B1 Wortlisten, and a card is filed at the level the exam names
  the word at. Above B1 neither body publishes a list, and Lexi says so rather than
  inventing one. **Unchanged:** no exam room, no papers, no *am I ready* (Track E #10).
  *Amended 2026-11-26:* the room and the papers are back, and *am I ready* is still not
  answered — see *The exam room returns, and Lexi is silent*.
  The lists are fetched, never shipped; whether a card may be *labelled* as on an exam
  list in the app is the same question as open decision 2b and is not decided.
- **The exams guide the progression; nobody's exam is the goal** *(2026-11-21, the
  owner)*. The CEFR levels and the certificate lists set what a level holds and the
  order a learner meets it in. They do not decide what is built next. Lexi is for
  anyone learning the language, whether or not they will ever sit a paper, and in
  whichever language pair comes next. So work is ranked by what serves learners at a
  level, never by one learner's exam date, the owner's included.
- **A tenth drill — the preposition a word takes** *(2026-11-13)*. *warten auf*,
  *sich kümmern um*, *stolz auf*. It passes the vocabulary ruling the way conjugation
  does — nothing about *warten* predicts *auf* — and it is the word property the
  certificate papers test hardest. **What it may never do:** print or ask the *case*
  (that is the half Focus hides), offer as a wrong answer a preposition the corpus
  attests for the same word, or take a fact from a sentence by itself. Where a card's
  headword does not name its preposition, the fact comes from `src/data/government.ts`
  — ruled by hand, and refused by a test unless that card's own examples already show
  it. `eligibleModes` is still the original three: this drill is asked for, or comes
  back on the schedule of a learner who has met it.
- **Hören — German in the background** *(2026-10-02)* — retired 2026-11-26 with every voice (refusal *A closed voice*). Under [Superseded decisions](#superseded-decisions).
- **The course returns, as films** *(2026-11-19, at the owner's direction: "you are free
  to override VISION … while remaining true to pedagogic first principles")*. A course of
  **52 units**, A1 → C2 — eight a level, twelve at C1 — under Themen until 2026-11-27
  *(66 units since 2026-11-28, each with a film and a chapter; see* The course becomes a
  place to stay*, below)*
  and in Üben since (`#/kurs/<level>`, `data/course.ts`, [COURSE.md](COURSE.md); see *The
  course moves into Üben*, below). Each unit is a
  situation (*Beim Arzt*, *Besprechung und Protokoll*) and its words; **29** of them have
  a **film**: a learner-paced, animated explainer of one idea about German — the article,
  the plural, the verb in position 2, *weil* sending the verb to the end, *-ung* being
  *die*, the passive, *Funktionsverbgefüge*, modal particles.

  *Why reverse a refusal that was argued.* The 2026-09-05 ruling was right about
  **drills**: a drill that tests a rule tests the same thing on every card, and it
  crowded the words out. It was wrong to treat that as a reason never to **explain**.
  Lexi taught 11,220 cards and never once said why *die Verantwortung* is *die*, why the
  verb fled to the end after *weil*, or that *müssen nicht* is not "must not" — it left
  every learner to induce the patterns from thousands of flips, which is the slowest
  route there is. Explicit instruction of a high-yield pattern, followed by spaced
  practice of the items, beats either alone; noticing is the precondition of acquiring
  (Schmidt); a short, segmented, learner-paced explanation beats a continuous one
  (Mayer's segmenting principle); and asking for a guess before the answer turns
  watching into thinking. The films are that explanation, sized so they cannot crowd
  out the words: about two minutes, then *Learn the words*.

  *What it keeps, and the tests that hold it.* **A film never grades** — a guess is a
  prediction, and `films.test.ts` asserts the player imports nothing from the store but
  the seen-mark. **Every fact comes from the corpus**: a film names cards and the player
  looks up their article, plural, examples and gloss; an ending's gender is *counted*
  over the corpus as the beat plays, exceptions listed (*-ung*: 841 of 847 *die*); a
  pattern the corpus stops keeping fails the suite. Only the explanation and a few
  short grammar sentences are written by hand. **Nothing is locked**; the marked unit is
  a suggestion. **A unit's session is an ordinary Üben session** over cards the learner
  chose by pressing *Learn the words*.

  *What it narrows.* Track E #5 ("nothing picks a card") — the course picks a unit's
  cards, by sector and frequency, never twice across units; the **day's queue** still
  picks none, and the first session is unchanged. Trails (open decision 3c) is the
  other half of this and stays unbuilt: no stamps, ranks or mascot.

  *C1 is one line, not a choice* (the owner's ruling, same day). Language schools split
  C1 into *Beruf* and *Hochschule*; Lexi does not make the learner pick. The shared core
  comes first, then the meeting room and the seminar in turn, and **bridge units** teach
  one skill in both settings (arguing, describing a chart). A first version had a
  Beides/Beruf/Hochschule switch; it was removed before it shipped — a C1 exam and a C1
  life both mix the registers, and a switch invited learners to skip half of the
  German they will meet. The test holds the balance (four units each, six since
  2026-11-28) and the alternation.
- **The web is the product, and a native shell only wraps it** *(2026-11-21; makes
  STORES.md's "web first" a ruling)*. **What it settles.** Lexi is a website before it
  is anything else: one origin, one build, one codebase, and a URL is how a learner
  arrives, installs and comes back. A store copy (a Play TWA, an iOS Capacitor app,
  STORES.md) is that same build in a wrapper, never a fork. A wrapper may add only what
  the web cannot do for a local-first app: storage that Safari does not evict, a
  notification that fires with no server, and the OS's own surfaces (widgets, the
  Türsteher's gate; lock-screen audio went with Hören on 2026-11-26). Each of those is a **door** into the same
  app. Anything a door grades goes through the same drills and the same FSRS store as
  the web, so a word answered on a widget is the word Üben schedules.

  *Why.* The promise is more German words, and the platform is not what holds it back.
  The next reframe waits on five learners who are not the owner, and a link is the
  quickest way to reach them. Every surface that exists only in a shell splits the
  testing (the simulator already cannot answer the locked-phone questions) and turns
  STORES.md's order around. Commitment 4 points the same way: open source is most real
  when anyone can open the thing with a link and read the corpus without installing
  anything.

  *What it costs, said plainly.* Until a shell exists, Hören may stop when the phone
  locks, no reminder fires with the app closed, and a learner who never adds Lexi to the
  home screen can lose their progress to Safari's storage eviction.

  *What it obliges, in order.* These are the three places where the web falls short of
  commitments 2 and 3: **(1) the name and domain**, because on the web the address is
  the account; **(2) storage durability proven on a real iPhone**, with the install step
  offered wherever it protects progress; **(3) a website that search can read.** Today
  every route is a `#/…` fragment, which a crawler ignores, so none of the 11,220
  verified cards can be found from a search box. A static page per headword fixes that
  ([PAGES.md](PAGES.md)).

  *Forbids:* logic that lives only in a shell. A store build whose data or drills differ
  from the web's in anything except what STORES.md switches off and records. A
  published URL that later 404s (the rule `route.ts` already keeps for retired hashes).

  *Leaves open:* push notifications (commitment 3, still undecided), accounts (open
  decision 1), and **when** a shell is built. STORES.md's conditions still decide that;
  this ruling decides only that the shell wraps.

- **The transfer line: a card says what its word has to do with English** *(2026-11-21,
  at the owner's direction to build LEARNING-WEB.md's proposals)*. **What it settles.**
  An English speaker arrives owning part of German, and Lexi taught *Wasser* as if
  *water* were a coincidence. Now a card's reveal can carry one line, **English**:
  *Borrowed from English*, or *Related to English water*, and a second line when the
  spelling follows a counted pattern: *German ss, ß is often English t: essen · eat,
  groß · great, heiß · hot*. It is a **property of the word**, so the 2026-09-05
  ruling admits it; it is shown, never drilled, so nothing grades on it.

  *How it is gated*, because the source is noisy (LEARNING-WEB §1, LESSONS
  *der Tag*): `npm run corpus:transfer -- --write` ships only what English
  Wiktionary's etymology **states**: a borrowing, or a named English cognate. It
  ships nothing the script infers (an ancestor spelled like the gloss, a lookalike).
  A cognate the gloss does not show ships only when the English word is everyday
  English (50+ uses in Tatoeba's English), when the prose neither denies nor hedges
  it, and when the two words look alike once the named patterns are allowed. A
  pattern is named only when it holds over 12 shipped pairs, and its examples are
  shipped pairs. Measured at the first write: **897 cards** carry a line (21.7% of
  A1, 2.5% of C1), and **10 patterns** are named.

  *Where it shows:* the reveal in Üben and the word's entry (and its word page).
  **Never on a front**, where *related to English house* is the answer.

  *Forbids:* an English link written by a model or by hand into the data file, since
  a wrong one is refused in the script (`REFUSE`, with its reason) and never added;
  a link on a card's front; a drill that tests it (a sound shift is a rule of the
  language); and a line beside a curated false friend, whose note already speaks
  about the English word.

  *Leaves open:* whether it **helps**. The research is mixed (explicit teaching of
  the shifts beat incidental exposure in one study; another found little extra gain),
  so the claim waits for learners. Also open are compounds whose parts carry the
  line (*Hausnummer*: 170 nouns have both parts visible), and the Latinate half that
  rises toward C2.

- **The exam room returns, and Lexi is silent** *(2026-11-26, at the owner's direction:
  "Create testing space for Lexi, with telc/goethe styled practice quizzes and exams for
  A1–C2. Remove all voice and audio modules until an open-source audio and voice model
  exists.")*. **What it settles.** A fifth door, **Prüfung** (`#/exam`, `views/Exam.tsx`, a
  lazy chunk): at every level, four short tests generated from the cards (meaning both
  ways, der/die/das, a word in its own example sentence) and one full paper in the
  published format — Goethe A1, A2, B2, C1 and C2, telc B1 — sat in *Übungsmodus*
  (check each Teil as you go) or *Prüfungsmodus* (timed per block, nothing marked until
  you hand in), with the letter and the oral self-assessed on the examiners' grids.
  The six papers are the ones retired on 2026-09-05, restored from git with their tests.

  *Why reverse a refusal that was argued.* The 2026-09-05 cut was right that a room
  competes for the same twenty minutes, and it was right about what a session is. It
  was wrong that a learner at a level has no business seeing what that level looks
  like on paper — the formats, the timing, the 60% line both boards pass at. That is
  information, and a vocabulary app that teaches to B1 can show it honestly. What made
  the old room dishonest was never the papers; it was the **readiness read**, a
  percentage that pretended to predict a result. It stays gone.

  *The rules it keeps.* **Nothing here writes an FSRS card**: a quiz reports, a paper
  scores, and a word missed in either reaches Üben only when the learner presses
  *üben* or *merken*. **No exam date ranks anything** (2026-11-21). **Lexi still does
  not answer *am I ready*** (Track E #10): a result is points on a paper written for
  Lexi, against that paper's own scheme. **No board's material is reproduced**: the
  structure, item counts, timing and mark schemes follow what telc and the
  Goethe-Institut publish, every text is written for Lexi, and the room says Lexi is
  affiliated with neither. Sittings and quiz bests ride the backup (`lexi.exam.v1`,
  `lexi.quiz.v1`), because a letter the learner wrote is theirs.

  *Lexi is silent.* Every voice left the app the same day (the refusal *A closed
  voice*): pronunciation audio, Hören, *Practise aloud*, *Sag es*, the listen bar,
  the ASR probe and the clip pipeline. So the papers are sat **without Hören**: the
  runner sets no listening part, the cover says what is left out, and the result is
  scored against what was sat, with every maximum and pass line scaled to it. Measured
  by script this session: telc B1 is sat as 40 of its 60 items, out of 225 of 300, in
  about 120 of 150 minutes; Goethe A1 as 15 of 30 items, out of 75 of 100. A listening
  part read as a transcript would be a reading test wearing Hören's name, so there is
  none. No FSRS row and no setting is deleted: `lexi.hdvoice.v1` and `lexi.sound.v1`
  still ride the backup, inert, for the day a voice returns.

  *Forbids:* a readiness percentage, an exam-date countdown, a paper text copied from
  a Modellsatz, a listening part without an open voice, and any path from a test to a
  schedule that is not a press. *Leaves open:* more than one paper a level, and which
  open German voice to wait for (BACKLOG).
- **The feed knows what time it is** *(2026-11-27, at the owner's direction: make Lexi
  unforgettable "from the moment the app opens to the second the user has to switch
  out"; the same day the owner ruled that VISION gives way to a change that can justify
  itself, and this is the justification)*. **What it settles.** A slot in the feed,
  **Jetzt** (`components/JetztSlot.tsx`, `data/jetzt.ts`), placed once per part of the
  day, after the word the learner resumes on. It shows the time as a German says it
  (*Es ist kurz nach halb acht*) and the formal reading a timetable uses. It shows the
  day as one compound that takes its last part's article (*der Freitagnachmittag*,
  and at night *die Donnerstagnacht*), and today's date with its spoken ordinal. While
  the clock says *halb*, a margin note names the trap in place of the date. It ends with
  six words for this hour and season, each a card (four on a screen under 700pt). The
  welcome greets by the clock (*Guten Morgen*, *Guten Tag*, *Guten Abend*, and after
  midnight *Noch wach?*), and its one chip is the greeting's own card.

  *Why.* Every slot in the feed taught German as a subject: a word, then the next.
  Nothing in it was about the learner's day, and the day is where a language gets
  used. Telling the time is the first thing a course teaches and the thing a learner
  hears most. *Halb acht* read as 8:30 is the commonest misreading of a German clock.
  A compound taking its last part's article is a rule the course spends a film on.
  Jetzt puts all three on the minute the learner is in, so the input is comprehensible
  because the learner already knows what it means: it is their own clock
  (commitments 3 and 5). It is also German they can use the moment they close the app.

  *The rules it keeps.* **It never grades and records nothing.** It has no
  `data-word`, so the dwell observer cannot see it and no exposure is counted. Its one
  action, *save these*, presses the bookmark once for each word: the instruction a
  learner gives a word slot, given once. **Nothing leaves the device.** The clock and
  the time zone are the device's own, the time zone is read for the hemisphere's
  season and nothing else, and nothing is fetched. **Every word is a card, and the
  German is tested.** `data/jetzt.test.ts` says every minute of the day, the number
  and ordinal words, the compounds and both hemispheres' seasons, and checks every term
  the slot can name against `cards.json`. The picks hold for the whole part of the day,
  so nothing moves under a reading eye when the minute turns.

  *Forbids:* a notification or nudge timed to the learner's day; storing when somebody
  opens the app, or reading it as anything about them; a word of the day fetched from
  anywhere; a Jetzt word that is not a card; and any write from the slot other than the
  bookmark. *Leaves open:* regional German (*Grüß Gott*, *Moin*, *Servus*, *viertel
  drei* for 2:15 in the south and east, *Jänner* in Austria), which needs a region
  setting the app does not have (BACKLOG).
- **The course moves into Üben** *(2026-11-27, at the owner's direction: "Verify that
  the Kurs lives in the right place instead of within Uben as part of their structured
  learning/practice")*. **What it settles.** The course is the second half of Üben, at
  `#/kurs/<level>` (`views/Kurs.tsx`, `components/UebenSwitch.tsx`). *Heute* is the
  session the scheduler builds, and *Kurs* is the path a learner walks on purpose. A
  switch, *Heute | Kurs*, moves between them. It replaces the history entry instead of
  pushing one, so changing halves is a tab, not a step. Üben's empty state and the
  session recap show the next unit, Fortschritt's level card opens the learner's level,
  and the tab bar lights Üben inside the course. Themen is for browsing again: decks,
  the word map and the scanner. `#/words/kurs/<level>`, the address from 2026-11-19,
  still lands.

  *Why.* Each door answers one question (DESIGN §8a). Themen's is *what words are
  there?*, and it asks nothing of the learner. A unit asks for work: a film, then *Learn
  the words*, which was always an Üben session. Under Themen, a unit started in one door
  and finished in another. A learner who finished the day's reviews and asked *what
  next?* was standing in Üben, one door away from the answer. The 2026-11-19 placement
  argued that a unit is a theme with a direction. The direction is what makes it study,
  and study is Üben's question. *Heute* stays first, because the scheduler's day is still
  the core of the loop, and a unit is chosen, never due.

  *The rules it keeps.* The films never grade, and only the unit's session writes FSRS,
  as before. No storage key moved and no learner row was touched. Old links land,
  because a link in somebody's notes is a promise. The switch is a control, not a swipe:
  a second horizontal axis inside Üben would break the gesture grammar.

  *Forbids:* a swipe between *Heute* and *Kurs*; a unit that falls due, nags or counts
  down; ranking units by an exam date; a sixth door for the course. *Leaves open:* when a
  new learner first meets the course. The switch is hidden during the first-run session
  and appears after it.
- **Wortbau: the feed builds a word** *(2026-11-27, at the owner's direction: make
  learning "unforgettable, dynamic, incredible, fascinating, addictive in the most
  positive way that learning can be")*. **What it settles.** A feed slot, **Wortbau**
  (`components/WortbauSlot.tsx`, `data/wortbau.ts`), at position 8 and every 12 after.
  It shows two cards and their senses as an equation with a blank (*die Hand* + *der
  Schuh*, *hand + shoe = ___*), with one button, *Put them together*. The halves join,
  the first part's article fades, the last part's article moves to the front, and the
  blank fills: *der Handschuh*, *glove*. One line says what the join did (a linking
  *en*, a plural, a dropped *e*, a verb's stem) and that the last part picks the article.
  Chips offer a related compound next, one that shares a part (*More with Zeug*).

  *Why.* German builds words out of words, and English hides the seams. Seeing
  *Handschuh* as *hand + shoe* gives an arbitrary string a reason, and memory keeps
  reasons. The guess comes first because an attempt before the answer, even a wrong one,
  makes the answer stick (Kornell, Hays & Bjork 2009). The films hold the learner on a
  guess for the same reason. The first learner's own chats asked for exactly this
  (BACKLOG, 2026-11-14, item 4). It stays inside the ruling: it shows a property of
  words, how they are made and which article they take, and it tests nothing. Track E #6
  refused composition for prefix verbs; this settles noun compounds whose parts are both
  cards.

  *Why it is hand-picked.* An automatic splitter was measured first: of 60 readings
  sampled from the 1,105 it produced, about one in six was wrong (*Angelpunkt* as
  fishing rod + dot, *Netzwerk* as net + plant). A wrong equation teaches a wrong word,
  in the form a learner is most likely to remember. So the 71 rows are chosen, and
  `data/wortbau.test.ts` holds each one to the shipped cards: the segments spell the
  word, each part is a form of its card, each sense is one of that card's own senses,
  and the head is a noun with the whole's gender. A row whose card is gone is dropped,
  not shown wrong.

  *The rules it keeps.* **It never grades and records nothing.** It has no `data-word`,
  so the dwell observer cannot see it. The guess is made in the learner's head; it is
  never typed or stored. Its one write is the bookmark, *Save for Üben*, and the test
  limits its store imports to four. Its order reads status for two things only: to skip
  a compound the learner knows, and to put first the ones whose halves they have met.
  The order changes once a day. Under reduced motion the parts join without travelling.

  *Forbids:* a typed or scored guess; a row from the splitter that no test holds; a
  sense that is not on the part's own card; prefix verbs (Track E #6 stands).
  *Leaves open:* everyday compounds whose parts are cards but whose whole is not yet one
  (*Kinderwagen*, *Mülleimer*, *Schneemann*). Each goes through the authoring gate
  first (BACKLOG).
- **Built for open models, with none switched on** *(2026-11-27, at the owner's
  direction: "make sure Lexi is built to grow into that open-source and local-run
  future")*. **What it settles.** A seam, `src/lib/engines/`, with three contracts: a
  voice (text → audio), ears (audio → transcript) and a tutor (text → text). *(Two since
  2026-12-12: the tutor contract went with the tutor.)* None of
  them takes a card, a schedule or a grade. `admissible()` turns the licence rules into
  a function, and a registry lists every engine looked at, each with its verdict. A
  probe reads what the device could run (WebGPU, WebAssembly, free storage) without a
  prompt, a download or a request, and Settings shows the result
  (`components/OnThisDevice.tsx`). Nothing is installed. [LOCAL-AI.md](LOCAL-AI.md)
  has the detail.

  *Why.* Lexi went silent the day before, to wait for an open voice (refusal *A closed
  voice*). Open German voices, recognisers and small instruction models are arriving,
  and they run in a browser tab. When one is good enough, adding it should be an
  implementation, not a rewrite. The licence question should already be answered in
  code, not argued again in a hurry.

  *The rules it keeps.* Open weights or nothing: weights that forbid commercial use or
  derivatives, or restrict how they are used, are refused, because an MIT app cannot
  pass them on. The runtime has a permissive licence, and no GPL code goes in the bundle
  or its downloads; a GPL program may render clips on a maintainer's machine. Nothing
  runs in the cloud. An engine never writes FSRS: ears produce a transcript, and a drill
  grades it. No model downloads before the learner asks, and no microphone opens
  without a tap. A test keeps the device's own speech synthesis and recognition out.

  *Forbids:* switching an engine on without the owner's yes, since each is a Reserved
  matter; a download from a host that the CSP and the legal page do not name; a cloud
  engine; non-commercial or use-restricted weights. *Leaves open:* the three decisions
  in LOCAL-AI.md: clips rendered by Piper in the CC0 Thorsten voice *(struck 2026-12-22:
  that voice's base model is licensed for research only)*, Whisper on the
  device, and a learner's own local model server as the tutor (the third closed
  2026-12-12, with the tutor).
- **The course becomes a place to stay** *(2026-11-28, at the owner's direction: "develop
  a Kurs into something a user can truely sit with for 3hrs a day and work on their
  german … every card that exist should be tied back to a story, example, or what you
  deem approipiate to build as a lesson for that level")*. **What it settles.** The
  course teaches every card. Each of the 11,582 cards has one home unit at its own
  level. Until now a unit taught about 24, and the course reached 1,220 cards. There
  are 66 units, ten a level from A1 to B2, eighteen at C1 and eight at C2, and each has a
  film (68 films with the two preludes). A unit has five parts, one for each of Nation's
  four strands and one to check: the **film** (language-focused); a **chapter** of one
  serial, written at the unit's level and in its situation (meaning-focused input); the
  **lessons**, every card of the unit, twelve at a time (language-focused, then spaced);
  a **writing task** with phrases to build it from (meaning-focused output); and a
  **test** of fifteen questions (fluency, and a check). The unit page has one yellow
  button, the next part for this learner, so a three-hour sitting only has to keep
  pressing it. By the app's own estimate the first pass through the course takes about
  85 hours. [COURSE.md](COURSE.md) has the detail.

  *Why.* A course a learner stays in for hours needs more than one kind of work. Nation
  (2013) asks for roughly equal time on four strands, and Lexi had one, the scheduler's
  flips. A word met again in a text the learner wants to read is met in context, which
  is how a word's range is learned and not only its gloss. A text can be read without
  help when 95–98% of its words are known (Hu & Nation 2000), so each chapter is built
  from what the course has taught by then. There is one serial, Maya Collins from
  Manchester, from *Hallo, ich bin Maya* at A1 to her citizenship at C2: a reader who
  wants to know what happens next comes back, and an English speaker who moved to
  Germany is the learner's own position. A course that reached a tenth of the cards was
  a sampler.

  *C1's three routes.* Each route has six units, always in turn: the Kern (general C1, as
  the Goethe-Zertifikat C1 tests it), Beruf (telc Deutsch C1 Beruf) and Hochschule (telc
  C1 Hochschule, DSH, TestDaF). The work route was the vague one: COURSE.md named the
  university's exams and not its own, and it had no projects and no contracts. It now
  covers what a business-German course covers: meetings and minutes, letters and
  complaints, negotiation, projects and the office's English, business ethics,
  contracts and liability. It stays one line. Maya runs the Leipzig office and studies
  part-time, so the two routes are two halves of one week. The 2026-11-19 ruling against
  a switch stands.

  *The rules it keeps.* Only the lessons write FSRS. The film, the chapter, the writing
  and the test never do: reading is not recall, a text a learner wrote is not scored,
  and the test keeps its best run in the quiz store (`lexi.quiz.v1`), as Prüfung's
  quizzes do. Nothing is locked. `stories.test.ts` holds every chapter to its level (90%
  of its words at or below it, 75% already taught, at most six from above it and three
  outside the corpus), to a length that fits a sitting, and to eight or more cards it
  teaches, reading it with the reader's own matcher. No chapter is in the first
  download: the course is drawn from a generated index (`data/course-index.ts`), and
  the chapters load a level at a time, so the Kurs chunk stays in its budget. The serial is
  written for Lexi; no course book's text is copied.

  *Forbids:* a unit that locks, nags or counts down; a chapter, a writing task or a test
  that writes FSRS; a chapter shipped while its check fails; a C1 switch; a card taught
  in two units. *Leaves open:* the chapters' German has passed every script, and no
  German reader has read it yet. That is the Head of German's seat (BOARD.md); whether
  the read comes before the course ships is the owner's call (BACKLOG).

- **Two tones** *(2026-11-30, at the owner's direction: a success and an error sound
  that are Lexi's own)*. When an answer is checked (a drill, a quiz in Prüfung or a
  unit's test, a film's guess), a right one sounds a nib's tick and a small bell, and a
  wrong one two soft falling notes. `lib/sound.ts` synthesizes both from oscillators at
  the moment of checking: nothing is fetched or decoded, no sample ships, and no
  AudioContext exists until the first card is turned or answer checked. They peak at
  about −6 dBFS and last about three quarters of a second and a third of one. They are on by default and off with one
  switch (Settings, *Sounds*; `lexi.chime.v1`). On an iPhone the audio session is
  `ambient`, so the silent switch silences them and the learner's music keeps playing.

  *Why they are not a voice.* The refusal *A closed voice* is about speech: German
  said by a model nobody can inspect or ship under the corpus's terms. A tone says no
  German and comes from no model; it is a few lines of arithmetic in the repo. The
  refusal stands, and `lexi.sound.v1` stays reserved for the open voice it waits for.

  *Why sound at all.* The owner asked for it as a learner. A tone arrives with the
  answer, before the colour is read, and costs nothing to ignore. Each tone is Lexi's
  own, made from the Heft's materials (a pen on paper, a small bell), and copies no
  other app's sounds.

  *Extended 2026-12-27, at the owner's direction* ("getting a right answer in uben should
  include some sort of success sound"). Most of Üben is flashcards, and a self-grade was
  silent, so a session was too. *Knew it* now rings the bell. *Got it*, on a card met for
  the first time, makes only the nib's tick: the meaning was on the card, so nothing was
  recalled and the bell would flatter. *Didn't know* and *Still learning* stay silent,
  because saying so honestly is not an error.

  *Forbids:* a tone where nothing was answered (the feed, a save, a page
  turn, a film beat that asks nothing); a recorded sample; a fanfare, a streak sound,
  or a tone that grows with a run of right answers, which is the game layer refused
  above; a tone while the page is hidden.

- **Regional German beside the standard** *(2026-11-30, BACKLOG's Jetzt item 4)*. Jetzt
  tells the time in the standard first, always. A learner who says in Settings where
  they hear German (northern, eastern or southern Germany, or Austria) also gets what
  is said there, beside it: *viertel drei* and *dreiviertel drei* for 2:15 and 2:45 in
  the east, the south and Austria; *Jänner* in Austria; and the region's hello, *Moin*
  in the north, *Grüß Gott* and *Servus* in the south and Austria, as cards to save.
  The four are cards (*moin*, *Grüß Gott*, *servus*, *der Jänner*) and went through
  the gate like any other.

  *Why.* A learner in Munich hears *viertel drei* in their first week, and a clock
  taught only as *Viertel nach zwei* is one they cannot read there. A regional form is
  a second reading of the same clock, not a correction of the first: the standard is
  understood everywhere, and a learner who moves keeps it.

  *Forbids:* a regional form shown instead of the standard; a region guessed from the
  device's language or location (the learner says, and nothing leaves the device);
  Switzerland until its forms are researched, because they are not the south's.
  *Leaves open:* Switzerland (BACKLOG).
- **Die Welt heute: a daily world brief replaces the stories and the tutor**
  *(2026-12-12, at the owner's direction: "remove the news module and the tutor,
  instead replace it with a daily world brief using an open and trusted news sources
  that translated into a german and teach a the user about an important topic")*.
  **What it settles.** Once a day the feed can carry German Wikipedia's *In den
  Nachrichten*, the box of the day's news its editors keep on the main page, fetched by
  the learner's browser from the Wikimedia REST feed (`lib/brief/`). Each story links
  its articles, and their openings are the background; Wikidata gives each topic its
  English name, and English Wikipedia's own opening comes on request, labelled as not
  a translation. The first story is *das Thema des Tages*, and its background is open
  from the start, so each day teaches one important topic. Above the stories, *die
  Wörter von heute*: up to six cards the learner has not studied, ranked by keyness
  (how much more often a word occurs here than in German at large), to save before
  reading. The reader is the stories' reader: a coverage meter, any word tapped to a
  card or an entry, provenance on save, the reading log, the last fourteen editions
  kept on the device. Themen has a door to it on any day.

  *Why this source.* The owner asked for open, trusted news in German. A machine
  translation of English news would have put an unverified model between the learner
  and the German, which is the objection that silenced Lexi (refusal *A closed
  voice*). Wikipedia's news box is written in German by people, edited in the open with
  its sources cited, under CC BY-SA 4.0; Wikidata is CC0. So the German is original,
  the licence is open, and nothing is translated: the English beside it is a label and
  a separately written article. The publishers' stories were none of that: their text
  belonged to the publisher, read privately under each one's terms, kept out of every
  store build (Guideline 5.2.2), and five hosts in the Content-Security-Policy.

  *Why the tutor went with them.* Its two jobs were about the stories: explain a
  sentence, correct a write-back. It was also Lexi's only server code, its only model
  and its only cost that grew with use. The brief needs none of that: the words are
  cards, and the background is the encyclopedia. Lexi again ships no LLM code and runs
  no server. A model may come back only as an open one on the learner's device
  (`lib/engines/`, [LOCAL-AI.md](LOCAL-AI.md)).

  *The rules it keeps.* The feed never grades: the slot carries no `data-word`, nothing
  in the brief writes FSRS, and a saved word is a bookmark with the story as its reason.
  Nothing is fetched until the learner first opens a brief; one switch turns it off
  (`lexi.brief.v1`); a request carries no cookie, no referrer and nothing about the
  learner. The feed offers the slot only past `BRIEF_KNOWN_FLOOR` known words, because
  encyclopedic German is hard; the Themen door is for anyone who wants to try sooner.
  The attribution (the licence, the authors through each article's history, the
  changes: formatting removed, a long opening cut at a sentence) is in the brief and on
  the legal page. A learner's chosen news topics (`lexi.news.topics.v1`) and journal
  entries with the tutor's corrections stay on the device and in backups, inert.

  *Forbids:* machine-translating the German; a source that is not openly licensed; a
  server or relay to reach one; a model-written summary of the news; grading or
  quizzing the learner on the brief. *Leaves open:* the same brief for a second
  language pair, which depends on that Wikipedia's feed carrying a news box; topics a
  learner could follow across days. *Measured (2026-12-12, `npm run corpus:news --
  --live`):* that day's edition, three stories and sixteen texts. A learner who knows
  every card to B1 knows 63.0% of its words on average, and to C2 79.3% (names
  counted, as the script always has; the app leaves out the ones de.wiktionary
  confirms).
- **A human voice for single words** *(2026-12-22, at the owner's direction: "Give it a
  voice")*. **What it settles.** A card may carry one recording of a person saying its
  word, and a press plays it: under the word in the feed, in the entry, and on the card's
  back in Üben. The recordings were made by volunteers for Wiktionary and are kept on
  Wikimedia Commons, each under CC0, CC BY, CC BY-SA or in the public domain. Lexi ships
  trimmed and levelled copies from its own host. It credits every speaker by name, licence
  and link, under *Where this came from* and in the folder beside the clips. A1 came
  first, with 1,204 of its 1,257 word cards, and A2 followed *(2026-12-25, at the owner's
  direction: "Do A2 next")* with 1,705 of its 1,779. A card without a recording shows its
  IPA, as before.

  *Why the refusal gives way here.* *A closed voice* is about who speaks: a model nobody
  can inspect, reproduce or ship under the corpus's terms. Someone who recorded a word and
  licensed the file is none of those things. The original is public, its licence is one the
  corpus can carry, and anyone can rebuild the clip from it (`scripts/corpus/voice/`). The
  refusal waited for a model that can say anything. Single words never needed one: of the
  13,497 word cards, 12,813 have a recording listed on Wiktionary.

  *Why it helps every learner.* IPA is a notation a learner has to be taught first, and a
  word met only in print is not yet a word they would catch in speech. German spelling also
  hides what an English speaker gets wrong: *z*, *ch*, the hardened last consonant, a long
  vowel against a short one. The sound sits beside the spelling and the meaning, and nobody
  is sorted into a visual or an audio learner to get it.

  *The rules it keeps.* Lexi plays a word only when it is pressed. A play is not evidence: it
  writes no FSRS, no exposure and no bookmark, because hearing a word is not recalling it.
  The recording says the bare word, so the button is named after what is heard, and the
  article stays on the page. The closed voices stay out, and a test holds that
  (`engines.test.ts`). The papers are still sat without Hören: a listening part is speech at
  length, and no word list can say it.

  *Forbids:* a synthetic clip among the recordings, or one passed off as a person; a
  recording whose licence is not on the allow-list or whose speaker is not credited; a word
  that plays by itself; a play that writes anything; the button on a card's front, in a
  drill or in a test. *Leaves open:* B1 to C2, through the same scripts; a drill that
  starts from the sound *(ruled 2026-12-26, below)*; and sentences, which need a model
  ([LOCAL-AI.md](LOCAL-AI.md), decision 1).
- **A drill that starts from the sound** *(2026-12-26, on the owner's yes to PR 14)*. **What it settles.** *Genau hinhören*, in Themen (`#/words/hoeren`), puts
  two words side by side that differ by one sound (*Miete · Mitte*, *Tür · Tier*, *schön ·
  schon*), each said by a person. The learner compares them, says them aloud, and then hears
  one and says which it was. *A human voice* kept the button out of every drill and test and
  left this to a ruling of its own.

  *Why.* A learner who cannot hear *ü* beside *i* stores two words as one, and no amount of
  reading shows them. The refusal *Speech-recognition pronunciation scoring* already names
  minimal-pair listening as the honest version of what it refuses, and PEDAGOGY asked for it.
  It tests a property of the word: which vowel *Miete* has is a fact about *Miete*.

  *The rules it keeps.* **It writes nothing**: which of two words was heard does not say
  whether either is known. No schedule, no exposure, no score. A word plays only on a press.
  Both words of a pair have the same speaker, so the voice never gives the answer away, and
  the IPA of the two differs in one sound, which a test holds (`lautpaare.test.ts`). Speaking
  is asked for and never judged: no microphone opens.

  *Forbids:* the button on a card's front or in any other drill or test; a listening result
  that reaches FSRS or a progress number; a pair the clips cannot tell apart
  (`npm run corpus:voice:pairs`). *Leaves open:* recording yourself beside the speaker, on the
  device; more pairs, as levels are recorded.

- **The plan** *(2026-12-25, under the owner's delegation: "you are now 100% responsible for
  Lexi … make all of the changes that you believe will help")*. The brief was an English
  speaker from nothing to C2 in a year. The default day could not do it: a year of it meets
  1,975 cards (`scripts/corpus/path50k-load.ts`), the pace was hidden, and nothing in the
  app said so. A learner now names a level and a date in Üben's third part (`#/plan`), and
  Lexi says what a day costs **before** they agree: from zero, every card to C2 in a year of
  six-day weeks is 45 new words a study day, from an hour and a half in the first month to
  two and three quarter hours by the last. The review cost comes from the scheduler
  (`scripts/corpus/plan-load.ts`), not from a guess, and the chart shows the last month as
  plainly as the first.

  *What it changes:* the new words a day and the cap on reviews, and which levels Heute
  brings back. *What it does not:* the order (still ordered, not composed), any interval,
  any card. Dropping it leaves every schedule as it was. It closes the **Open pace** the
  owner approved on 2026-12-12, with a reason for the number in place of a setting.

  *Squared with* Exams guide the progression *and* am I ready: the date is the learner's
  own, ranks nothing, and the goal is **words met**. The page says that a level is for a
  teacher or an examiner to say. It names the class hours the Goethe-Institut publishes
  beside its own total, so nobody mistakes a word count for a course. *Squared with*
  Focus: pace and retention stay hidden; the plan asks what a learner knows (how far, by
  when, how many days) and derives the setting.

  *What a day holds beyond Lexi:* listening and speaking are on the timetable, because no
  one reaches C2 on words, and Lexi speaks no sentence. It names free sources to listen to and gives
  one line to say aloud; both are ticked by the learner and never judged.

  *Forbids:* a countdown, a warning for a missed day, a plan that ranks words, a claim that
  meeting the words is the level.

- **Levels move up** *(2026-12-25)*. `studyLevel()` was the placement for good: a learner
  placed at A1 who finished A1 went on being an A1 learner, and the words of a lesson above
  the level filter were graded once and then never came back in Heute. The level now moves
  on when 95 of every hundred of its words are met, a level's words join Heute the day a lesson teaches
  one, and the recap says so with a stamp.

- **The reading room returns as a library** *(2026-12-25, same delegation)*. The refocus of
  2026-09-05 cut a reading room with generated sentences; the refusal was of text made to
  drill. What a learner past B1 lacks is running German: all 66 chapters are 17,412 words,
  and the library adds 439,806 in 18 books. Each is by an author who died in 1955 or earlier,
  from Project Gutenberg, out of copyright in the EU and the US, with its transcriber's
  notes cut and its text otherwise as printed (ATTRIBUTIONS, source 7). The shelf is ordered
  by a measurement, the share of a book's words that are cards at a level, and every word
  opens its card or its entry as in the rest of the app. Finished pages count as words read
  in the plan; nothing in a book is graded.

  *Forbids:* a text that is not in the public domain or openly licensed; simplifying or
  machine-translating one; questions on it.

- **Practice sheets** *(2026-12-25, same delegation)*. **This overrides part of the refusal
  *Drilling grammar*, on pedagogic grounds.** Lexi explained a rule in a film and the
  learner's next contact with it was a real sentence. A person who has only read about the
  Perfekt cannot form it, and Nation's language-focused strand, on which the course is
  built, is practice as well as explanation. So each unit has one sheet of eight to ten
  items on its own idea: choose, write or order, the reason under every answer, and the
  wrong ones done again until they are right.

  *Why it is not what was refused.* The ruling of 2026-09-05 refused rule drills in the
  scheduler: a queue of items generated from rules, with intervals that assume a rule is a
  thing one remembers, crowding out words. A sheet is written by hand, belongs to one unit,
  is done when the learner opens it, and keeps only the best first pass in `lexi.kurs.v1`.

  *Forbids:* an FSRS row for a sheet or a rule; a sheet in Heute; a generated sheet; a sheet
  item whose words are above its level or whose answer the matcher would call wrong
  (`src/uebungen.test.ts`).

---

## Six questions, ruled *(2026-09-09)*

Round 4's Track E. Each arrived as a question with an assertion inside it, and each
premise was measured before it was argued — **three of the six were already false**.
The rulings and the properties they produce are pinned in `src/rulings.test.ts`, so a
decision that gets walked back by accident fails a test rather than quietly reverting.

The rule that decided four of the six is the one already on the record above: *a drill
earns its place if it tests a property of the word; it goes if it tests a rule of the
language.* Two are not about drills, and are decided by commitment 3 — say what is
true, and say what you do not know.

### 5. The first session is **ordered, not composed** — and the ordering had to be made to exist

**Ruled: no hand-composed opening. The ranking is repaired instead, and the session is
given one structural guarantee that names no card.**

The filed claim, *"it is twenty verbs"*, was stale — the frequency sort had landed. What
straight rank actually produced was `sie · auf · sein · aus · auch · stehen · so · sollen
· sagen · er`, and **no noun until position 22**: correct German, correctly ordered, and
two of the scheduler's three drills dead on the day the app most needs to show what it
is. Frequency rank and drillability are different properties.

A hand-picked first ten would bring back the syllabus deleted on 2026-09-05, so nothing
picks a card. *(Narrowed 2026-11-19: the course's units pick their cards — see Settled
decisions — but only for a session the learner opens from a unit. The day's queue and
this first session still pick none.)* `firstRunIds` states a property the *session* must have — **it must be able
to ask every question this app asks** — and fills it from the same frequency list:
`das Ende` (25), `die Arbeit` (69), `der Tag` (98) are chosen because they are 25th, 69th
and 98th. A third of the opening, and only the opening: from session two the
weakest-sector loop spreads fresh picks on its own. One tiebreak rides along, on the same
grounds — a gender the session does not have yet beats one it does, because straight rank
reserved three `das` nouns and a first gender drill whose answer is always *das* teaches
*das*.

**And the ordering signal was missing where it mattered most.** `freq.json` was projected
from `provenance.json`, which carries a rank only for cards *discovered through* a
frequency list — a rank for the cards that needed one least. It covered **87 of 1,170 A1
cards**, and not one of `sein`, `haben`, `werden`, `gehen`, `Zeit`, `Kind`, `nicht`,
`ich`, `gut`. Unranked sorts last, so `grillen` was introduced 70th and `sein` 118th:
the Round 4 persona complaint, surviving the fix written for it.

`npm run corpus:freq` now projects the **Kernwortschatz** reference that
`corpus:kernwortschatz` has measured against all along — **80.0% of the corpus and 86.3%
of A1**, `sein` at 4, `grillen` at 8,451. `gesamt` is the ordering rank; a blend of the
four registers would invent a fifth ranking nobody validated. The 171 cards the reference
does not know (`der Berliner`, `der Wiener`, `die Bundespolizei` — demonyms and newswire)
keep their old rank *behind* it rather than merged into it.

This is the first thing from that reference to **ship**, so [ATTRIBUTIONS.md](../ATTRIBUTIONS.md) §6
changes from *"what ships: nothing"*. The obligation is already met — CC BY-SA 4.0 into a
corpus that is already CC BY-SA 4.0 — and it is named out loud because open decision 2a
says a ranking is somebody's work even when it is closer to fact than to expression.

### 6. A wrong answer is **not** explained

**Ruled: no.** `anbieten` really is `an-` + `bieten`, and the population is real: **434 of
1,174 verb cards** decompose onto another card the corpus already carries. It splits
almost exactly in half, and the halves are not the same feature — **216 separable**
(`anrufen` = an- + `rufen`; `aufstehen` = auf- + `stehen`) against **167 inseparable**,
where the same rule says something false: `bekommen` "to get" is not be- + `kommen` "to
come", `erzählen` "to tell" is not er- + `zählen` "to count". A check on the orthography
cannot tell them apart, and the false half contains the most famous false friend in the
language.

Three reasons, any one of which is sufficient: it is a rule of the language, which the
vocabulary ruling excludes; generating the explanation would break commitment 5; and it
would be wrong often enough to be worse than silence. `syn` and `ant` already carry the
word relations the corpus can actually vouch for.

*What is not refused, and is not built:* linking the base card where the base card
exists, making no claim about composition. That is a cross-reference to a fact the corpus
holds. It is a design question for `WordDetail`, not a pedagogy question, and it is
filed, not decided.

### 7. Distractors stay as they are

**Ruled: no change.** The objection — *random distractors make a four-option question
free* — is false and now measured. They were never random: same part of speech, same CEFR
band, two synonymy guards. Swept over 2,282 cards, a reader who knows no German scores
**24.4% picking the longest option**, 16.1% picking the one with the most words and 20.7%
picking the shortest, against **25.0% chance**. Every shape strategy is at or below
chance.

Deliberately *near-miss* distractors remain declined, on the weaker evidence: the
discrimination they force is real and so is the confusion they teach, and the drill they
would be fixing is not broken.

### 8. Typed production is the production this app can grade

**Ruled: `recall` is enough, and the limit is stated rather than closed.** Typing a German
word from its English is production of orthography and is graded honestly — umlaut-folded,
typo-tolerant only where the near miss is not itself a German word. Speech is not scored,
because scoring speech is precisely the thing commitment 3 forbids faking, and a
pronunciation score a machine cannot stand behind is worse than no score.

**Amended the same day, and the amendment is narrow.** `Sag es` — a pronunciation game —
was built on 2026-09-09 and does not reopen this. It **reports what a recogniser heard**
and never claims that is what the learner said; it writes no FSRS card, exactly as the
feed writes none; and its copy says a word *was not caught*, never that it was
mispronounced. The users are non-native speakers and the recogniser is the less reliable
party in the exchange. See [SPEAKING.md](SPEAKING.md).

**And it carries the app's first exception to local-first.** Web Speech runs on Apple's
or Google's servers — there is no in-browser option — so this is the first feature in
Lexi that sends anything a learner produces off the device. It is therefore a place you
go rather than something you meet: entered deliberately, never woven into a session,
and **disclosed in the app's own words before the microphone opens** rather than left to
the system prompt to imply. iOS shows two prompts of its own after that; Lexi's line is
the one that comes first.

### 9. Dwell is a signal, and a signal the scheduler acts on is a signal it **names**

**Ruled: yes — keep the inference, and tell the learner.** The separation from grading was
never in question and stays: 1200 ms of dwell ranks which fresh word is introduced next
and never writes an FSRS card. What was wrong is that the app inferred interest, acted on
it, and said nothing — and it failed twice. `buildBriefing` distinguished *your saved
words*, *words you kept stopping on* and the weak sector, wrote them into
`Briefing.weakSectors`, and **nothing in `src/` read that field**; separately every fresh
card reached the queue as a bare `fresh`, and `whyLine` was silent on it while every other
reason in the union spoke.

`SessionReason` now carries *which* fresh, and the card says **"You saved this one"** or
**"You kept stopping on this in the feed"**. `session.ts` already argued this in its own
header — *the scheduling is the product; a scheduler that can show its work is the only
durable edge* — and it applies to the scheduler's own guesses first. The line reports an
observation and never an inference about knowing or wanting, which is all the app has,
and it is what makes the guess falsifiable by the one person who can falsify it.

### 10. Lexi does not answer *am I ready?*, and now says so

**Ruled: say it plainly, and point somewhere that can answer.** The exam room was deleted
on 2026-09-05 and nothing replaced the question it answered; Fortschritt reports words met
and words known, which is a different and honest claim. Rebuilding an answer would rebuild
exam prep.

Silence was the worse option, because the app shows a CEFR letter and a lit-up level path
— it has made the claim whether or not it means to. `PathCard` now ends with one line:
these letters count the words you have studied here, they are not an exam result, and
Goethe's and telc's free *Modellsätze* are what can tell you.

*Still ruled after 2026-11-26.* The exam room is back and it still does not answer the
question: a sitting reports points on a paper written for Lexi, scaled to what was sat,
beside the 60% line both boards pass at — and the room ends by sending the learner to the
real Modellsätze.

---

## Open decisions — the honest list

These are genuinely undecided. Nothing downstream should assume an answer.

### 1. Accounts and a backend

[BACKEND.md](BACKEND.md) is excellent design work and is explicitly unbuilt; it is kept
for that reason and marked as proposal, not policy. Every teacher and several learners
in [PEDAGOGY.md](PEDAGOGY.md) named the absence of accounts as the single thing they
would lose. **Until this is settled, local-first is the shipping behaviour and no doc
should promise otherwise.**

### 2. Learner-added words

Both reference apps have it — the Goethe-Institut's *Vokabeltrainer* ("add your own
words and integrate them into your learning") and *Vocabulary*. Lexi has the machinery
(`store.addUserWords`, the `usr:` id namespace, `registerWords`, and the recap already
counts mined words), and as of 2026-09-05 **no route into it**: the only caller was the
class-pack importer that went with the school features.

It is not a five-minute job, and that is the point: a hand-typed German noun arrives
without a gender, a plural or an IPA, and commitment 5 forbids generating those. The
honest shapes are (a) look the word up in the shipped corpus first, (b) run the same
de.wiktionary verification the authoring gate uses, at runtime, or (c) admit an
unverified card and mark it as such everywhere it appears. **Undecided.**

### 2a. How much German is there, and have we covered it?

**Measured 2026-09-05** against the *Routledge Frequency Dictionary of German*
(5,009 lemmas with corpus frequencies), by article-stripped headword:

| | |
|---|---|
| Running-text coverage, **all** parts of speech | **75.7%** |
| Running-text coverage, **open classes only** | **88.5%** |
| …of the open-class top 1,000 | **95.4%** |
| Closed-class text mass Lexi omits on purpose | **49.2%** |

That third-from-last row is the honest headline and the last row is why. Half of
all running German is function words — *der, und, in, sein, ein* — and
`corpus/build.ts` excludes closed classes by design, because "learn *und*" is not
a vocabulary card. Against the words a vocabulary trainer is *for*, Lexi carries
**88.5% of the text mass**, and 95% of the commonest thousand.

**"The size of German vocabulary" has no single answer**, and the reason is
structural rather than lexicographic: German compounds productively, so the set
of well-formed nouns is open. Published headword counts (Duden and similar) are
therefore editorial decisions about where to stop, not measurements. The figures
worth aiming at are the CEFR word lists, and Lexi already exceeds the published
B2 range.

**The actionable gap is ~1,483 open-class lemmas** in that top 5,009 — 451 verbs,
294 adjectives, 686 nouns. Reading the list, three kinds:

1. **Inflections the reference lists separately** and Lexi lemmatises — *mehr,
   besser, erste(r), letzte(r), beste(r), nächste(r), lieber*. Mostly not a gap.
2. **Proper nouns and abbreviations** — *Europa, USA, Bayern, EU, SPD* — which the
   pipeline excludes deliberately (`corpus:selftest` asserts it skips `EU`).
3. **Genuine misses**, and this is the target: *der Fall, der Wert, der Sinn, das
   Element, die Abbildung, fühlen, freuen, sorgen, interessieren, beteiligen,
   vergehen, befinden*.

The mechanism to close (3) exists and is machine-gated (`authoring:new`). What is
new is a *demand signal*: the search box now records words a learner looked up and
Lexi did not have, which is the only evidence a local-first app can collect about
its own gaps. See the CHANGELOG.

### 2b. A published frequency ranking

A copy of the *Routledge Frequency Dictionary of German* as an Anki deck (5,009 notes:
rank, headword with principal parts, IPA, up to three senses each with a POS, a gloss and
a bilingual example, and a raw frequency with dispersion) was handed over on 2026-09-05.
Measured against the shipped corpus by article-stripped headword: **Lexi holds 90% of its
top 1,000 and 69% of all 5,009**, and the 1,557 misses are overwhelmingly the
closed-class words — *der, ein, als, dies, kein, sondern, welch, ob* — that
`scripts/corpus/build.ts` **excludes on purpose**. So the "gap" is mostly a decision, not
a hole.

**The blocker is licensing, not usefulness.** Those glosses and examples are a
copyrighted dictionary's expression and cannot be merged into an MIT-code /
CC-BY-SA-corpus project (commitment 4). A *ranking* is closer to fact than expression,
but it is still that dictionary's work, and this is a call to make explicitly rather than
by quietly sorting a list. What is unambiguously clean is using it as a **build-time
audit** that never ships — "does Lexi's own frequency order agree with a published one?"
**Undecided; do not merge without deciding.**

### 3 and 3b — closed

Bundled reading content was settled on 2026-09-24, and the relay went moot on 2026-12-12.
Both are under [Superseded decisions](#superseded-decisions).

### 3c. Trails — Trailhead's shape for vocabulary *(proposal, 2026-10-02; partly superseded 2026-11-19)*

*The units-of-scenes half now exists as the course (Settled decisions, "The course
returns, as films"). Stamps and ranks remain undecided and unbuilt.*

*The mascot exists (2026-11-23).* The owner asked for one, and she is **Gans**, a goose
whose footprints are German quotation marks (*Gänsefüßchen*) and whose name is a cognate
pair with *goose* ([design/mascot/README.md](../design/mascot/README.md)). She replaces
TRAILS' Dackel. She lives on the public about page (`/about`) and its link preview.
**Inside the app she appears at finishes, and nowhere else** *(the owner's ruling,
2026-12-27)*: a session done, a unit's test passed, a level found. She keeps the Dackel's refusals: she never guilt-trips,
never mourns a streak, never grades, and never says more than a check proved.


The owner named Salesforce Trailhead as the benchmark for a tangible outcome: units
with objectives and times, quizzes and hands-on checks, badges, ranks, a mascot, and
optimism. [TRAILS.md](TRAILS.md) is the proposal — trails of *scenes* (Anmeldung,
Mietvertrag, Arzt) rather than semantic sectors, stamps backed by a check, ranks with
no leagues. It would narrow two settled things (Track E #5's "nothing picks a card",
and the "you can now" refusal) and is **not built**. Undecided.

### 4. Billing / the supporter tier

No infra exists; the Support link goes to GitHub. Any future tier needs re-deriving from
what the app actually is, which is now a much smaller thing than when this was last
written.

---

## How the docs serve this

| Kind | Files | Rule |
|---|---|---|
| **Anchor** | this file | What we are building. Changes rarely, deliberately. |
| **Live state** | [BACKLOG](BACKLOG.md) · [CHANGELOG](CHANGELOG.md) · [LESSONS](LESSONS.md) · [AUDIT](AUDIT.md) | Open work; shipped work with its reasoning; mistakes and the rules they produced. |
| **Systems** | [BOARD](BOARD.md) · [ROLES](ROLES.md) · [DESIGN](DESIGN.md) · [COURSE](COURSE.md) · [DICTIONARY](DICTIONARY.md) · [ATTRIBUTIONS](../ATTRIBUTIONS.md) · [BACKEND](BACKEND.md) · the rest in [README](README.md) | How one part works, or is proposed to. Living — argue with them. |
| **Standing critiques** | [PEDAGOGY](PEDAGOGY.md) · [PERSONAS](PERSONAS.md) · [CRITIQUE](CRITIQUE.md) · [COMPETITIVE-RESEARCH](COMPETITIVE-RESEARCH.md) | One lens each, written to be argued with in the file, dated. |

A document that is none of these has finished its job. `BRAIN.md` described the
observatory and `SCHOOL-PITCH.md` described an offer built on print and exam papers;
both were deleted on 2026-09-05 with the features they documented. Git history holds
them.

**The four critiques were written against the seven-product app** and parts of each now
describe things that do not exist. They are kept because their *lenses* are still the
right ones and their findings about the vocabulary core are still live; read them
knowing their date.

---

## Superseded decisions

Kept word for word as the record of what was decided and why. None of them holds today;
the stub where each used to stand names what replaced it.

### Settled decisions that were replaced

- **The Atlas identity** *(2026-07-28)* — the terminal is retired.
- **The card box** *(2026-10-11)* — the Atlas's blue and map grid are retired for the
  owner's two references (Karteto, a vocabulary app); its method stays. DESIGN §1.
- **Consumer before schools** *(2026-07-27)*, **superseded 2026-09-05** — the school
  pitch's whole mechanism was print, class packs and exam papers. All three are gone;
  `SCHOOL-PITCH.md` went with them. A school offer would now have to be re-derived from
  what the app actually is, and that is a different document.
- **Stories join the feed** *(2026-09-24, narrowing the refocus's cut of the reading
  room; settles open decision 3)*. **Superseded 2026-12-12 by *Die Welt heute*, below;
  kept as the record of why reading came back.** **What changed:** the owner — the app's first and
  most committed learner — reached B1 and stopped opening it. A feed of single words,
  however well ordered, is German *as a subject*; everything the owner actually cares
  about (economy, tech, politics, immigration, motorsport, games, art, a career that
  stalled after the move) is German *as a medium*. And the corpus cannot carry a B1
  reader to the news by itself: of the content words in 25 Tagesschau articles, **23%
  resolved to no card at all** (measured on the pre-refocus corpus; `npm run
  corpus:news` re-derives the Leipzig half on this one). **What did not change:** a
  *room* still competes for the same twenty minutes, so there is no room — a story is
  a **slot in the feed**, every five words, on topics the learner picks, and the reader
  is a layer over the feed that closes back to the same slot. **The rules it keeps:**
  the feed still never grades (story slots carry no `data-word`); an entry is still
  never upgraded into a card (a word Lexi lacks is *noted*, with the sentence it was
  met in, and the authoring gate decides); a card saved from an article is an ordinary
  bookmark, and the session names the article as its reason. **Lexi ships no one's
  text:** every article is fetched by the learner's own browser from the publisher, for
  private reading, and cached only on their device — the relationship a feed reader
  has. Only publishers whose endpoints a browser may read (CORS open) are used;
  tagesschau's terms allow private, non-commercial use, forbid republishing and cap
  use at 60 requests an hour, which the client enforces at 45. **If Lexi ever charges
  money, this is re-read first.**
- **An optional tutor, bring-your-own-key** *(2026-09-24, reversing the 2026-09-09
  re-ruling above at the owner's direction)*. **Superseded 2026-12-12: the tutor went
  (*Die Welt heute*, below).** The 09-09 argument was about Lexi as a
  *tutor product* — frontier inference got dearer, so wrapper tutors fall further
  behind — and it still holds against building one. What is built is not that: two
  jobs about language the learner has already met — **explain** a sentence they are
  reading, **correct** what they wrote back about it — on the learner's own key, from
  their own browser (Anthropic's SDK in browser mode, or OpenRouter), off by default.
  "Needs a backend" no longer applies; "breaks the privacy story" is answered by the
  default (no key, no text leaves the device) and by the key never entering a backup.
  **What it may never do:** score, grade, write a card field, or touch FSRS. Its advice
  is shown once, labelled as AI and fallible, and kept in the learner's journal.
- **The tutor moves behind Lexi's server** *(2026-10-04, at the owner's direction,
  amending the bring-your-own-key decision above)*. **Superseded 2026-12-12:
  `api/tutor.ts` is deleted, and with it Lexi's only server code (*Die Welt heute*).**
  The learner's provider key sat in
  localStorage, and the browser called the provider through the SDK's
  `dangerouslyAllowBrowser` switch; article text went into the prompt unmarked. Both
  went. `api/tutor.ts` — **Lexi's first server code** — holds the owner's key in its
  environment and writes the prompts itself. Article and learner text enter as tagged,
  defused *data* under a rule that they are never instructions, and a reply quoting
  anything not in the sentence has that part dropped. The browser holds only an access
  code that works for these two tasks and nothing else. **What it may never do** is
  unchanged: score, grade, write a card field, touch FSRS, or store what it was sent. It
  is not a relay — two task shapes, length limits, no free prompt — and the Anthropic
  Console's spend limit is the backstop. "No backend" now means: no accounts, no
  learner data held, and one stateless function.
- **Hören — German in the background** *(2026-10-02, at the owner's direction;
  **retired 2026-11-26** with every voice in the app — see the refusal *A closed voice*)*.
  Walk mode was hard to find and the wrong shape for the ask: "the audio to just run
  in the background while I do other things … without having to have my headphones
  in or clicking anything." Hören is one tap in the top bar on every surface: each word
  German · English · German · a sentence, returning about 1, 4, 10 and 20 minutes later
  in German only, through the speaker, looping when it ends. **It never grades and
  records nothing** — not even a dwell, because playback is not interest and counting
  it would corrupt the one inference the scheduler names ("you kept stopping on
  this"). The player's bookmark saves a word, the feed's one honest signal. It plays
  saved words, then the day's due and fresh words, then the feed's order — due words
  included, on the feed's own precedent (meaning shown, nothing graded). Walk mode
  survives inside it as *Practise aloud*, unchanged: it asks, and a press grades. The
  audio is still rendered on the phone; clips are kept on the device so each day's
  wait shrinks. Hosting pre-rendered clips is the next step (BACKLOG).

### Open decisions that closed

#### 3. ~~Bundled reading content~~ — settled 2026-09-24

Lexi ships no one's text; the learner's browser fetches it. See Settled decisions,
*Stories join the feed*. Since 2026-12-12 the text is Wikipedia's, under CC BY-SA, and
still fetched by the learner's browser (*Die Welt heute*). What was open next:

#### 3b. ~~A relay for the sources a browser cannot read~~ — moot 2026-12-12

The stories went, and the brief's source serves its feed to any browser. A relay would
now be a server for no reader. The question as it stood:

Spiegel, Zeit, FAZ, Handelsblatt, t3n, golem, GameStar and the specialist motorsport
sites serve their feeds without CORS, so stories cannot come from them. A stateless,
allow-listed fetch relay on the Vercel deploy would reach them — it stores nothing and
sees no learner data, but it is a server, and "no backend" has so far meant *none*.
Motorsport and games are exactly the owner's interests and are thin without it (SRF's
motorsport news; games only by keyword). ~~Undecided.~~

---

*Written 2026-08-13, consolidating the anchor material spread across ROADMAP.md
(retired), COMPETITIVE-RESEARCH §5–6, BACKLOG's "decisions required", and the README.
Rewritten 2026-09-05 around the vocabulary ruling. Argue with it here, dated, rather
than in a commit message.*

# Lexi — Changelog

What has shipped, newest first. Split out of `BACKLOG.md` once the shipped history
grew past 750 lines and started burying the twenty lines of open work that file is
for. The backlog answers "what next"; this answers "why is it like this" — every
entry keeps the reasoning, because the reasoning is the part that stops a decision
being quietly undone later.

Nothing here is a to-do. If an entry describes something you are about to build,
it is already built.

---

### 2026-12-27 · A grade given while the last one was being written

**Why.** The browser journey *a grade given just before leaving is saved* failed now and then,
and it was right. A grade waits 400 ms, then goes to IndexedDB, which reads before it writes.
Leaving between the two dropped it: the write died with the page, and the copy kept for the
next launch took only grades that had not been handed over yet.

- **A batch counts as unsaved until IndexedDB confirms it** (`inFlight` in `store.ts`), so leaving
  copies it too. Made to leave in that gap, Chromium lost the grade in 4 of 18 tries before and in
  none of 18 after.
- **The copy goes only when every batch has landed.** An earlier write used to clear it while a
  later one was still on its way.
- **Not changed:** the miss, attempt and visit logs have the same gap, and lose a log line, not a
  schedule (BACKLOG, *Smaller, open*).

Board: the Registrar, the Lead Engineer, Safeguarding & DPO.

---

### 2026-12-27 · Used on an iPhone, screen by screen

**Why.** The owner: "why don't you check it on iphone". The live app in Safari on the iOS 26.5
simulator (iPhone 17e): a newcomer's first session, every tab, the year-one screens, large text,
and every tab offline.

- **A phone could stay on an old build for days.** The version check spoke only in the first five
  seconds after a launch, and an app on the Home Screen is resumed far more often than it is
  launched. The first visit here ran on a build two days old from start to finish. Coming back
  after ten minutes now asks too, has the worker fetch the new shell, and reloads, only on Wörter
  or Fortschritt, with nothing open, and before the first touch (`reloadOnReturn`).
- **A corrected definition arrives in the same visit.** The worker answered with the old card
  details and replaced them behind the answer, where nothing read them until the next launch.
- **A practice sheet reacts like every other exercise:** a right answer hops and throws snips, a
  wrong choice shakes. It had neither.
- **The tour points again.** Its bubble cut off its own arrow, and the highlight trailed the card
  during the swipe it was showing.
- **Smaller:** bold *Fortschritt* ran onto the outline of its tab, the chapter menu of a book left
  the screen at large text, and the first finish counted only the words that held when it said how
  many come back.
- **Not settled by a simulator:** how it feels in the hand, the silent switch, sound and speed.

Board: the Design Director, the Lead Engineer, the QA Lead.

---

### 2026-12-27 · Read again, as a German proofreader would

**Why.** The owner: "act like german speaker". Claude read the meanings and examples of the 243
words added on 2026-12-26, the 587 practice items and all 66 chapters of the story, asking of
each line whether a German would write it. **It is still Claude's reading.** No German speaker
has read any of the three, and the issue that asks for one stays open.

- **Nine example sentences.** *Der Hengst lässt niemanden reiten* said that the horse forbids
  riding; it is *lässt sich von niemandem reiten*. The rest were stiff, or a translation that
  missed the sense (`batches/2026-12-27-proofread.json`).
- **Twelve practice items.** Three had a second right answer that was marked wrong: *am längsten*
  without a comparison in the prompt, *viel erfahren* for *viel Erfahrung*, and *Es macht den
  Anschein*, which is said in the south-west and in Switzerland. Four refused a right order,
  *Morgen um neun macht das Geschäft auf* among them. The others got a clearer prompt.
- **The story, in 51 lines**, four of them only in the English. Grammar (*ein Darlehen nehmen* without *auf*), words no German
  uses there (*Zusammen oder separat?* is *getrennt*, *ein Tuch* is *ein Kopftuch*, *eine
  Entzündung der Lunge* is *eine Lungenentzündung*), spelling (*hierhergezogen*), and slips of
  fact: 36 instalments of 81 euros came to more than the price *ganz ohne Zinsen*, and Dr.
  Kessler was a man in one chapter and a woman in the rest.
- **Left as they are:** *Antragformular* stays refused. It has 339 hits in the DWDS corpora
  against 50,093 for *Antragsformular*, and no dictionary entry there. *Geld verbrauchen*, *der
  Zins ist hoch* and *lebenslang* read a little stiff, but each is a word its chapter teaches.

Board: the Head of German, the Lexicographer, the Assessment Lead, the Head of Curriculum.

---

### 2026-12-27 · React 19.2.9 and ts-fsrs 5.4.2

The two small updates Dependabot offered after the release. ts-fsrs computes every interval, so
280,000 simulated reviews at five retention targets went through both versions first: every card and
every recall estimate was the same. Motion 12.43 and
lucide-react 0.577 followed the same day: seven icons, the bookmark among them, have slightly rounder
corners. Dependabot no longer offers a major version; Motion 15 and
Vite 8 joined BACKLOG, *Held updates*.

Board: the Learning Scientist, the Registrar and the Lead Engineer.

---

### 2026-12-27 · Still TypeScript, and quicker

**Why.** The owner asked for Lexi to be rewritten in Rust, C++ or whatever is optimal, and
left the choice open. Measured, it is TypeScript: about a quarter of the work at launch is
Lexi's own code, and the rest is the browser, React and Motion. Search written in Rust built
its index in 30 ms where the improved TypeScript takes 35. [LANGUAGE.md](LANGUAGE.md) has the
numbers and what would change the answer.

- **Lexi's own work at launch fell from 502 to 387 ms**, opening Üben from 243 to 189 and the
  first search from 351 to 130, on a processor slowed four times (`scripts/probe/work.ts`).
- **Nothing a learner sees or keeps changed.** Search hits, course lessons, word families and
  frequency order were compared with the old code over the whole corpus.
- **Not measured on a phone.**

Board: the CTO, the Lead Engineer, the QA Lead, the Registrar.

---

### 2026-12-27 · One release for the year, and its loose ends

**Why.** The owner: deploy everything, "wrap everything up, no loose ends". The year-one work
(entries of 2026-12-25), the reactions and the word ranks went live together as `340b802`.

- **Before it went out,** a learner's saved state from the build then live was opened in the new one: every
  schedule came through unchanged.
- **The year-one screens were audited** for WCAG 2.2 AA. A gap in a sheet or a quiz now has a name
  that a screen reader may read, and a book's spine says how many of its words are met.
- **A self-hosted copy lives under any path:** `LEXI_BASE=/german/`. The app and the word pages
  ask one function (`scripts/pages/base.ts`), so they cannot disagree.
- **The dead corpus commands went.** `corpus:audit` no longer reads the deleted grammar file and
  `corpus:casefix` ends cleanly on the retired ids. `corpus:relevel`, which moved only grammar
  points, `corpus:onboarding` and the README's section on `lessons.ts` are gone.
- **No `any` is left** in the store, the scheduler or the views. An old backup still restores.
- **A meaning question comes up faster.** Its wrong answers are looked up in an index of synonyms
  instead of asking every card. The answers offered are the same.
- **Dependencies:** the small updates are in. React 19.3, Tailwind 4.3.5, ts-fsrs 6 and
  ESLint 10 are held, with
  the reason for each in BACKLOG, *Held updates*.
- **Checked** in Chromium only. Not seen on an iPhone.

Board: the Site Reliability Lead, the Registrar, the Lead Engineer, the QA Lead, the Inclusion
Lead, the Corpus Engineer and the Clerk. The Registrar's concern, that a new scheduler version
moves every interval, is why ts-fsrs 6 is held.

---

### 2026-12-27 · The paper answers: reactions across the app

**Why.** The owner: Duolingo "uses way more animation than we do … it needs to all feel
more alive". Most of what Duolingo animates is a reply to the learner, and Lexi had motion
between places and hardly any in reply.

- **Right hops and throws paper snips, wrong shakes once**, in Üben's drills, *Practise*,
  the quizzes and unit tests, films and Genau hinhören. A gender question throws the
  article's own pen. A flashcard recalled throws from its edge; a first sight does not.
- **A finish is one.** The stamp comes down harder, the page takes the blow, forty snips
  fly and Gans walks in: a session done, a test passed, a level found. An exam paper gets
  the stamp and the snips. *At finishes, nowhere else* is the owner's ruling of the same
  day (VISION 3c); answers get no goose.
- **Everywhere else:** keys spring back up, tab icons act out their picture, page rows rise
  from different depths, the course's rings and bars grow and its next step nods, the level
  mark slides, and a feed word assembles as it is scrolled in.
- **Tried and dropped:** the pen stroking the article as a word scrolls in. It repaints on
  every frame and doubled the feed's style work on a slowed-down processor.
- **What it costs:** the sheet and the goose load after the first word is up, and nothing
  moves under reduced motion. Both are kept for offline use, and if either fails to load
  the finish is still right without it. DESIGN §7, *Reactions*, has the rules and
  `lib/lively.test.ts` holds them.
- **Checked** in Chromium at 393 and 320 px wide, in the dark, under reduced motion and
  with the feed scrolled at a quarter of the processor's speed. Not on an iPhone.

Board: the Motion Designer, the Creative Director, the Product Designer, the Inclusion Lead,
the Illustrator, the Assessment Lead and the Learning Scientist. The Clerk's concern, that a
celebration can flatter, is why a first sight, a skipped session and a failed test get none.

---

### 2026-12-27 · Üben rings when you knew it

**Why.** The owner asked for the success sounds to be fixed, and for a right answer in Üben to
sound. Drills chimed; the flashcards, which are most of a session, were silent by rule.

- **A flashcard sounds**, by button, swipe or key, in Üben and at the Türsteher. *Knew it* rings
  the bell. *Got it* on a first sight makes only the tick. A miss is silent (VISION, *Two tones*).
- **The bell rings longer.** It faded below −50 dBFS after 0.44 s and now after 0.73 s, at the
  same peak.
- **No tone is saved up.** With the audio asleep, as Safari leaves it after a call, each tone
  waited on the stopped clock and they all sounded at once later: four answers queued 20
  oscillators. Now the audio is woken first, only the newest tone plays, and only within 0.6 s.
  An audio context that will not wake is replaced.
- **A swipe can be heard on iOS.** It grades on a timer after the finger has left, when iOS no
  longer starts audio, so turning or letting go of a card wakes the sound first.
- **Checked** in Chromium at phone size, by tap and by swipe. Not heard on an iPhone.

Board: the Speech & Listening Teacher, the Assessment Lead, the Learning Scientist,
Safeguarding. The Learning Scientist's concern, that a bell would reward a card nobody had
recalled, is why a first sight only ticks.

---

### 2026-12-26 · 243 more everyday words

**Why.** BACKLOG, *More cards, from the same lists*. The batch of 2026-12-25 covered jobs, the
kitchen and the household. These are the everyday words still without a card around them: the
body, animals, plants, materials, food, school, music, small actions and what people are like.

- **How they were chosen.** Every noun, verb, adjective and adverb in Lexi's own dictionary that
  no card answers, sorted by how often German uses it, then read by hand. Loans, demonyms, names,
  slurs and compounds of two cards were passed over. The frequency only ordered the reading
  (`wordfreq`, not shipped).
- **Every one passed the gate** against de.wiktionary, read on 2026-12-26. None rests on a ruling.
  Six nouns whose page holds a second word or gender (*der Klee* and the surname, *das Zink* and
  the instrument) have their plural from the page's own table, in a batch beside the cards.
- **35 at B1, 132 at B2, 76 at C1.** Nothing below B1, so the first weeks do not change.
- **The conjugator** made *missverstehte* of *missverstehen*, now *missverstand*. The attested
  table caught it before it shipped.
- **Ranked 2026-12-27.** They shipped without a rank and sorted last in their level.
  `corpus:freq`, run with the lists from the owner's Mac, ranks 238 of the 243, and no older
  card's rank moved. *jäten*, *kritzeln*, *der Akkusativ*, *der Nominativ* and *das Partizip* are
  in neither list and still sort last.

Board: the Lexicographer, the Head of German, the Corpus Engineer.

---

### 2026-12-26 · A door for contributors

**Why.** The owner wants Lexi to be the open-source language app of 2027. A clean clone was
set up as a newcomer would do it, and what got in the way was fixed or filed.

- **CONTRIBUTING** opens with where to start: as a learner, as a German speaker, or with code.
  It no longer asks for all of VISION before a typo, and it names the Node version.
- **`docs/SELF-HOSTING.md`** is new. Both base paths were built and served through nginx with
  the guide's own config and production's security policy, and each opened offline.
- **Bug and idea forms, and a pull request template,** beside the two word forms.
- **`corpus:selftest` passes again and runs in `npm test`.** It failed three of its 39 checks
  unseen (LESSONS, *A check that CI does not run*). Four more broken commands and a stale
  README section are in BACKLOG, *Found on a clean clone*.

Board: People & Development, Community & Partnerships, the QA Lead, Legal & Licensing, the Clerk.

---

### 2026-12-26 · The about page shows the app first

**Why.** `/about` is the page a stranger is sent to, and it reached the app in section six. It
had no picture of it, and it still advertised the news stories that went on 2026-12-12. Board:
Admissions & Marketing, Legal & Licensing, Clerk, UX Writer.

- **The app is section one**: scroll, save, practise, in three screenshots of one word, then
  what else is there and what Lexi is not. The owner's line stays the headline and Gans follows.
- **It says what a model wrote**, beside the claim that the facts are looked up
  (`about.test.ts` holds the two together). The course's unit count is read from the data.
- **`npm run screens` takes seven pictures**, three of them new (a word saved, its article asked,
  a course unit). A fixed shuffle makes a rerun draw the same word, and it runs as root on Linux.
  The install sheet shows all seven.
- **Link previews.** `/about` names its own address and says what Lexi is. A link to a word page
  unfurls with the share image; it had none.
- **Not looked at on the iPhone Simulator**: drawn in headless Chrome at 320, 390 and 1280 px, in
  both themes on the phone width.

### 2026-12-26 · No drill waits for months, and the queue stops being a list

**Why.** The owner asked for the learning engine to be compared with the evidence and with
today's open schedulers. A learner who never misses a day was driven through the real session
builder for 180 days, ten seeds, one session a day (`src/session-habit.test.ts`; the learner
remembers exactly as FSRS predicts, so this measures the queue and not people).

- **Drills owed the longest are served first.** More come due than a session holds, and they were
  taken in the order the words were first met, so the same ones were passed over daily. After 180
  days the longest wait was 143 days on average, and is now 49. Drill answers expected to be
  remembered rose from 710 to 747; words held did not move (689 and 687).
- **Reviews due on the same day change order from day to day.** Sorted by the minute, 20% of
  reviews followed the same card as last time, which lets the last card cue the next. Now 1%.
- **What it costs.** The drills that waited longest are the ones most forgotten, so a few more
  drill answers will be wrong. About as many drills are still owed in all (377 before, 392 now).
- **Tried and dropped.** *Opening no new drill while old ones wait* cleared the debt and lost
  about an eighth of everything remembered, in one 180-day run. *Serving a backlog by predicted recall*, high or low
  first, was no better than longest overdue first after 14, 30 or 90 days away.
- **Not taken: FSRS-7** (ts-fsrs 6, November 2026). It needs each card's whole review history, and
  the ledger only began on 2026-09-09. See BACKLOG.
- **No saved schedule is rewritten.** Only the order of a queue changes.

Board: the Timetabler, the Learning Scientist, the Head of Year, the Registrar. No veto.

---

### 2026-12-26 · The first session keeps its promises

**Why.** The app was driven as a newcomer, from the welcome to the next day, on a phone-sized
screen. The parts were sound and what they said to each other was not.

- **The recap names the day the words come back.** The better a first session went, the emptier
  its reason to return: ten of ten recalled gives every card two days, so it ended on "Nothing is
  waiting tomorrow". It now says "10 cards come back on Monday" (`nextReturn`).
- **A first session cut short is resumed.** After a reload, or a phone reclaiming the app, Üben
  opened another queue under "You're caught up", and the words just met did not come round again.
  The queue was stored all along (`interruptedFirstSession`).
- **The counter shows where the session ends.** It read 1 / 10, 2 / 11, 3 / 12, because each new
  word adds its second showing. Those are counted from the first card, in every session.
- **Placement decides where new words start.** It narrowed the filter and the day still counted up
  from A1, so a learner placed at B1 was taught *das Wasser*. New words now start at the
  placed level and come back down to the lower ones after it (`teachingOrder`). An unplaced learner's order
  is unchanged.
- **The welcome has a line for somebody who knows some German**, *Find your level*. Skipping the
  test returns to the welcome. The ten words stay the one button.
- **The welcome is for strangers.** A learner who scrolled past it, saved words and studied them
  was greeted by it again the next day (`hasBegun`).
- **Smaller:** the first session's tour is two steps about new words, not three about saved and due
  ones; its Back arrow returns to Wörter, not Themen; "You're caught up" is not said to somebody
  who has not started.
- **Three of the first ten cards were defined as another word:** *auf* "finished; gone (food)",
  *aus* "over; finished; done; up", *er* as the noun. *sein* had *mein, unser, dein* as opposites.
  Repaired with `batches/first-session-2026-12-26.json`; `authoring:fix` can now repair opposites.
- **Checked** in Chromium at phone sizes, not on the simulator.

Board: the Guidance Counsellor, the Head of Year, the Learning Scientist, the Timetabler, the
Product Designer, the UX Writer, the Classroom Teacher and the Lexicographer.

---

### 2026-12-26 · Lexi for a keyboard, a screen reader and large text

**Why.** The owner wants Lexi to be the open source language app of the year in 2027, and an app
that some people cannot use is not that. It was audited against WCAG 2.2 AA with axe and a keyboard
in Chromium: every route and about forty states inside them, in light, in dark, at 320 px, at twice
the text size and with wide text spacing.

- **Focus stays where the work is.** Every answer, grade and page change dropped the keyboard at the
  top of the document. `lib/keepFocus.ts` now puts it on the next step, the new page's heading or
  the next card. It never takes focus from something that has it.
- **German is read in a German voice.** The exam room's texts, tasks, notes and model answers carry
  `lang="de"`, and `german-tagged.test.ts` fails on a German line without it.
- **The bottom bar has its names at large text.** They were `display: none`, so a screen reader met
  five nameless buttons.
- **Single-key shortcuts can be switched off** in Settings, for people who dictate
  (`lexi.keys.v1`, carried in the backup). Arrows, Enter and Space always work.
- **An answer is announced**: *Right*, or *Not right* with the answer, in the drills and the quizzes.
  The der/die/das drill showed the verdict by colour alone and has the tick and cross now.
- **The arrow keys move inside an answer row** and Tab leaves it, as a radio group promises.
- **Every page has its own title and a heading.** All of them were called the same.
- **Edges that can be seen.** A field's border is 3:1, and the pressed yellow key on cream has an ink
  edge.
- **Nothing runs off the side** in the exam at twice the text size, or in a session at 320 px.
- **Not checked:** VoiceOver, TalkBack, NVDA, or any real phone. BACKLOG has the list.

Board: the Inclusion Lead, the Product Designer, the Lead Engineer, the Registrar and the
Assessment Lead.

---

### 2026-12-26 · A faster first word, and every tab offline

**Why.** The owner asked for Lexi to be made the best it can be. This pass measured the
production build, and read what a learner keeps through an update, a backup and a restore.

**Backup and restore.** When storage would not open at launch and has opened since, the page holds
only what was done after that. A backup saved then was a fragment recorded as a backup, and a
restore went where the next launch did not look. Both now ask for a reload first and change nothing.

**Clearing the cache.** *Update now* deleted the dictionary and the recordings a learner had
downloaded, while Settings went on saying they were there. It now forgets the shell and the boot
files only. *Reload without the cache*, offered when a launch fails, first checks that the server
answers: offline, it deleted the only copy of the app.

**The first word.** The three boot files are named in the page, so they load beside the bundle.
The inflection table and the worker wait for the first word. They waited for `load`, which fires
while the cards are still arriving.

| `scripts/probe/launch.ts`, the two builds in turn, medians | before | after |
|---|---|---|
| first visit, slow 4G | 7,077 ms | 5,101 ms |
| first visit, fast 4G | 1,863 ms | 1,443 ms |
| launch, all cached | 906 ms | 828 ms |

**Offline after one visit.** Kurs, Prüfung and Settings, which holds the backup, opened on an error.
The worker now keeps those three screens on install, about 95 KB gzipped, unless the browser is saving data.
This narrows a decision of 2026-12-14 (no lazy chunk is fetched ahead): what is *inside* them is still
kept only when opened or asked for. Everything the first visit fetched is kept too (`lib/keepVisit.ts`),
and a page that has never been on the device says so.

**Checked** in Chromium, with a deploy between two launches: the schedule, the saved words and the
downloads all came through. Not on an iPhone.

Board: the Registrar, the Lead Engineer, the DPO, the Site Reliability Lead, the Security Officer
(the CSP hash moved with the splash script) and the UX Writer.

---

### 2026-12-26 · Five ways a grade could be lost, and a browser in CI

**Why.** The owner asked for the riskiest code and the untested journeys to be hardened. The
store and `lib/idb.ts` were each tested, with the other mocked; the faults sat between them.

- **A dead database connection is reopened.** The browser can close it under a running page
  (iOS does, to an app in the background). Every write after that failed until a reload.
- **A page that closes right after a grade keeps it.** The write reads first, and a closing
  page never gets to its second half. The unsaved cards now also go to localStorage, and the
  next boot merges them.
- **A session without IndexedDB is merged at the next good boot.** It was saved to
  localStorage and never read again. The more-practised card wins.
- **A grade given before the history loaded is replayed onto it.** It used to be scheduled as
  a first sight and saved over the word's real history.
- **Damaged data no longer blocks anything.** A restored card with an unreadable date could
  not be graded; one bad row in the exposure log stopped *Heute* from opening.
- **`npm run e2e`**, in CI: seven journeys over the built app in Chromium, with production's
  headers and empty storage. It fails on any uncaught error, CSP refusal or request that
  leaves the device.
- **CI also lints**, and the development tools have no known vulnerabilities (Vitest 2 → 5).
  Nothing that ships to a learner had one. Dependabot proposes updates weekly, Vercel installs
  the lockfile exactly, and `SECURITY.md` says how to report a hole.

Board: the Registrar, the Lead Engineer, the QA Lead, the Security Officer, Legal & Licensing
(Playwright is Apache-2.0 and never ships).

---

### 2026-12-26 · Genau hinhören: an ear trainer

**Merged on 2026-12-26** (PR 14), on the owner's word, with the VISION ruling it needed.

**Why.** Lexi had 2,909 recordings and nothing that asked a learner to listen. A learner who
hears *Miete* and *Mitte* as one word cannot tell from print that they do.

- **Seven sounds, 41 pairs**, in Themen: long and short vowels, *e* and *i*, *ü*, *ö*, *ch*, *z*
  and the ending *-er*. Compare the two, say them aloud, then answer *Which word do you hear?*
  eight times.
- **It writes nothing.** No schedule, no exposure, no score, and no microphone. The result says
  that guessing gets about half.
- **Pairs come from words already recorded**, both by one speaker, one sound apart in the cards'
  IPA. A test holds all three.
- **The clips were asked too.** `corpus:voice:pairs` trains the model of `corpus:voice:check` and
  asks whether each clip fits its own word better than its neighbour. Nine pairs were left out,
  *Staat · Stadt*, *Mond · Mund* and *Lehrer · Lehre* among them. Nobody who speaks German has
  listened to the rest yet.
- **A pair that comes back draws its word afresh.** The first version asked the other word the
  second time, so whoever remembered the first answer knew the second.
- **Checked** in Chromium at phone size, at a 40 px root, offline and in the dark, not on an iPhone.

Board: the Speech & Listening Teacher, the Assessment Lead, the Learning Scientist, the Head of
German, the Product Designer, the Inclusion Lead and Safeguarding.

---

### 2026-12-25 · A year to C2: a plan, practice sheets, a library

**On the branch `lexi/year-one`, as pull request 6; not merged, not live.**

**Why.** The owner handed over the whole product with one test: take an English speaker from
nothing to C2 in a year, using Lexi. Reading the app against that test found what stood in
the way. The pace was hidden, and a year of it met 1,975 of 13,497 words. Words a lesson
taught above the level filter never came back. The level never moved. A rule was explained
and never tried. Past B1 there was almost nothing to read. Nothing said how German sounds.

- **The plan** (`#/plan`, `src/lib/plan.ts`). A level, a date, days a week; Lexi answers with
  new words a day, the minutes of each month to come and the day each level's words are met.
  A running plan is a timetable of five subjects with a ruler to the goal. The review cost is
  simulated with the app's own FSRS settings (`scripts/corpus/plan-load.ts` →
  `src/data/review-load.ts`). Closes the Open pace. The recap offers one early on; Profile's
  goal form went, for a row that opens it.
- **Practice sheets** (`src/data/uebungen/`, `src/lib/uebung.ts`): 66 sheets, 587 items,
  written by hand. 385 to choose, 123 to write, 79 to put in order, a reason under each, the
  wrong ones done again until right. This overrides part of the refusal *Drilling grammar*
  (VISION, *Practice sheets*).
- **The library** (`#/bibliothek`, `scripts/library/`): 18 books from Project Gutenberg,
  439,806 words on 1,545 pages, ordered by how much of each a level's cards cover.
- **How German sounds:** a second A1 prelude film, *Wie man es spricht*, and a beat (`laut`)
  that marks the letters and their sound in the card's own IPA.
- **Three defects:** words taught above the filter come back (`includeLevels`); the level
  moves up when 95 in a hundred of its words are met, with a stamp (`levelUp`); and the recap
  offers the next sitting when more is due, where a learner with two hundred reviews had to
  leave and return five times.
- **The offline pack** fetched four screens under the words "nothing is missing offline". It
  now fetches every chunk the app loads on demand, and a test reads the list from the source.
  The words download is 3.8 MB with A2's pictures and every IPA, from 1.4.
- **Phones:** the session header with three pills fits 375 points; a unit's key and the
  course's clear the tab bar on an SE.
- **Fitted to the work of 2026-12-26:** the worker keeps *Plan* on install beside Kurs, Prüfung
  and Settings, about 126 KB in all; a sheet's number keys obey the new switch, and its focus
  goes to *Weiter*; and the few words a level was finished without come before the next
  level's, where the two changes together would have put them behind C2.
- **Not built:** listening to sentences. A person can say a single A1 or A2 word (the entries
  below) and *Genau hinhören* asks which one was said (above), but no sentence is spoken until
  the voice question is ruled, so the plan names where to listen instead.

---

### 2026-12-25 · The rest of the year's backlog: everyday words, and the open faults

**Why.** The owner asked for the remaining backlog to be worked through. Every open item was
read against the code; BACKLOG opens with what is left and what each part waits for.

- **297 everyday words are cards**, *der Leiter* and *der Berater* first, then jobs, food, the
  kitchen and *die Personalien*. Every one passed the gate. The facts came from de.wiktionary,
  read in a browser because this machine could not reach it; *die Personalien* rests on Duden.
- **124 examples taught another word than their card** (*die Messe* «Uhren messen Zeit»): 117
  were replaced and 7 removed. Eleven cards lost fields copied from another page.
- **The reader** knows imperatives, surnames and place names at a sentence's start, *Der Leiter*
  from *die Leiter*, *das Reisen* from the plural of *die Reise*, and *leid* as a particle. The gate
  accepts a separated new verb and a governed verb without *sich*.
- **Practise for a situation**, in Themen: nine places a life in Germany happens (the Amt, the
  doctor, a flat, a job). Each opens twenty words at the learner's levels, due ones first. A
  situation is a list of existing sectors, so no card is homed twice.
- **After four misses Lexi offers *An easier one***: the best-remembered review left comes next. It
  is moved, not added, and graded like any other.
- **A first day without zeroes.** Fortschritt says what it will count, and Themen draws no bars
  until one group has something in it.
- **The plural drill** no longer offers a regional, rare or homograph plural as wrong (*die
  Saisonen* is Austrian). It covers the forms the rulings of 2026-09-25 read.
- **Smaller:** *Weiter* scrolls to the rest of a film's beat on a small phone; an address closes a
  word left open; long words wrap at large text sizes; Settings says one learner per browser; the
  legal page credits FrequencyWords as CC BY-SA 4.0; *abraten von* and *zielen auf* join the
  preposition drill.
- **The new cards are ranked and inflected** from the owner's word lists. The attested table caught
  one wrong form before it shipped: the conjugator made *gesalzt* of *salzen*, now *gesalzen*.
- **Checked** in Chromium at phone sizes, not on the simulator.

Board: the Lexicographer, the Head of German, the Learning Scientist, the Product Designer, the
Inclusion Lead, the Film Director and Legal & Licensing.

---

### 2026-12-25 · The pronunciations leave the boot file

**Put live on 2026-12-25** (PR 8), on the owner's word.

**Why.** `cards.pack.json` was at 469.8 of its 480 KB, about 300 cards short of the ceiling,
and the next ~3,750 cards waited on it.

- **The IPA moved to `detail/<level>.json`**, beside the examples, which every screen that
  shows an IPA already asks for. The pack is 359.8 KB and everything before the first word
  684.7 KB, from 794.3. No ceiling was raised.
- **Why the IPA.** It was 110 KB, and no count, queue, drill, search or text match reads it,
  so a card is right without it. `syn` and `plural` were larger savings together and stay:
  the drills decide by them. Splitting by level stays refused, because completions and
  snapshots are written from the whole corpus (`scripts/corpus/split.ts`).
- **What a learner may notice.** On a slow first visit the word shows before its IPA. The
  line is held open, so nothing moves. Offline, a level never opened and never downloaded
  shows words and meanings without the IPA, as it already did without the examples.
- **Three holes closed on the way.** A cached detail file from before the move is asked for
  once more. The first visit's detail is now kept for offline use, which it was not when it
  loaded before the worker did. The word map asks for the level it shows.
- **Held by tests:** the pack drops nothing but the IPA and keeps every id; the detail
  files carry every IPA; a source file that reads an IPA must also ask for its detail.
- **Checked** in Chromium against the old and the new build, not on the simulator: first
  visit, offline after one visit, search, a word link, and an update from the old build.
- **Left:** the pack fills again near 18,250 cards. BACKLOG, path to 50,000, item 2.

---

### 2026-12-25 · Five cards say their own word, and a check that keeps it so

**Put live on 2026-12-25** (PR 7), on the owner's word.

**Why.** A branch of 2026-11-21 (`a37a58e`) repaired ten cards and was never merged. The
sweep of 2026-12-14 repaired some of them again on main and could not see the rest (LESSONS).

- **Four borrowed IPAs:** *profitieren von + D* had *Themengebiet*'s, *mintgrün*
  *Wickelkleid*'s, *die Selbstfürsorge* *Pflegeabhängigkeit*'s, and *das Kulturerbe* one that
  is not German. The first is de.wiktionary's; the other three have no page there and are
  composed from parts that do (`compose-ipa.ts`).
- **What came with them:** *Selbstfürsorge* loses an example about *Pflegeabhängigkeit* and
  two synonyms that mean a lack of self-care, and is *nur Singular* (DWDS consulted);
  *profitieren* loses four synonyms of *Themengebiet*. *die Klimagerechtigkeit*, whose IPA was
  repaired on 2026-12-14, still had *zugute*'s definition and examples, and has its own now.
- **der Stakeholder** has de.wiktionary's IPA and its plural, *die Stakeholder*.
- **`corpus:validate` asks whether an IPA transcribes its own card's word**
  (`scripts/corpus/ipa-mismatch.ts`). Before the repair it named the four and 14 others, each
  read and right: loans, abbreviations and numbers read aloud, ruled in `ipa-mismatch.tsv`.
  It compares consonants, so it cannot see a wrong vowel, as *Stakeholder* had.
- **Left:** BACKLOG, *Left open by the borrowed pronunciations*.

Board: the Lexicographer, the Head of German, the Corpus Engineer, the Speech & Listening
Teacher and the QA Lead.

---

### 2026-12-25 · A person says the word: recordings for A2

**Put live on 2026-12-25**, on the owner's word and before a German speaker had listened.

**Why.** The owner heard A1's recordings ("Sounds good"), put them live and said "Do A2 next".

- **1,705 of A2's 1,779 word cards** play a person saying the word, on the same press and
  under the same rules as A1's. With A1 that is 2,909 of 3,036. One speaker, Jeuwre, says
  1,690 of the 1,705. The 74 that stay silent are mostly phrases and verbs with their
  preposition.
- **Four of A1's clips were somebody else.** German Wiktionary's page says a child speaks in
  the main speaker's files for *Schule*, *Auto* and *Unterricht*, and the voice in the one for
  *Hausaufgabe* is not theirs either. They have been live since `9b3512e`. All four now play
  the main speaker. The pipeline drops a file the page marks as a child's, and the check lists
  a clip pitched far from its speaker's others (LESSONS).
- **Compared, not taken in the page's order.** For 82 words the speaker's other recordings
  were fetched too, 85 files, to be measured against the card. The page had the two the wrong
  way round for six: *zeugen*, *durstig*, *zweisprachig*, *salü*, *Operation* and *Star*.
  Eighteen words play a recording that no page lists, found on Commons under the word itself.
- **Silent though recorded.** *der Zirkus*'s recording says another word. *farbig*, *der
  Trainer*, *der Snowboarder* and *der Teddybär* are said another way than their cards write,
  and *der Schulranzen* has only a child's.
- **54 cards changed their IPA**, each to a form German Wiktionary gives. Most were wrong:
  *das Büfett* had the French ending, *die Sängerin* a [ɡ], *sexy* and *der Service* a [z] at
  the start, *höchstens* no [s] before its *t*, and *sowieso* and *voraussichtlich* the wrong
  stress. The others had an accepted form that their recording does not say, such as *der
  Arbeitgeber*, *deshalb* and *alltäglich*.
- **A sieve, not an ear.** `check.ts` asks which of the level's 1,697 pronunciations each clip
  sounds most like. For 1,408 of the 1,705 it is the word's own, and for 1,638 that is in the
  first ten. The least certain were looked at as spectrograms. A German speaker has still to
  listen.
- **Weight.** A2's clips are 11.7 MB, about 7 KB each, and its index is 23.5 KB compressed,
  fetched when an A2 word is on screen. Nothing at boot changed. *Use Lexi offline* offers both
  levels as one download, now 19 MB, and a phone that already holds A1's is told to refresh.
  The budget for one level's clips rose from 10 to 12 MB (`scripts/budget.ts`).
- **Seen on an iPhone 17e simulator:** an A2 word in the feed and in its entry, the speaker's
  credit, and the refresh, which kept every file. At `accessibility-extra-large` the longest
  pronunciation wraps inside its button and the offline card holds together.
- **Left:** BACKLOG, *A human voice*.

---

### 2026-12-25 · A2 is drawn, and the backlog's lanes are cleared

**Live as `76ff899`** (2026-12-25, built 12:44:35Z). `main` was fast-forwarded from
production's `9b3512e` on the owner's word. CI's checks had passed on a git clone of the
commit (140 test files, 4,019 tests; the budget; `corpus:validate --strict`), and CI passed
again on `main`. Production's picture files match the commit's, and the six old word pages
redirect. An iPhone 17 Pro simulator that had opened `9b3512e` moved onto the new build at
its next load: there *Disko* finds *die Disco*, and *der Zirkus* shows its picture.
`version.json` names `76ff899`; this paragraph came after it.

**Why.** The owner asked for A2's pictures at A1's standard or better, and for the backlog
items that wait on nobody, done by a team of agents under one lead: one draws or codes,
another who has never seen the work tests it, and nothing is merged on a report alone.

- **435 pictures for A2** (431 new), with a reason for each of the other 1,344 cards. The
  hand and the gates are A1's (`docs/PICTOGRAMS.md`, Part II). 409 passed on their first
  tested drawing and 26 on a later one; *das Würstchen*, *der Schokoladenkuchen* and *das
  Wandregal* never did and are skipped as BLIND. 228 pairs that could be confused were told
  apart side by side. Over all 788 pictures a pencil predicts the article for 235 of 633
  nouns, against 248 for always saying the commonest one.
- **Weight.** A2's file is 208,834 bytes gzipped, of a budget of 320 KB, and is fetched
  when an A2 word first shows its picture. Nothing at boot changed.
- **Seen on two phones,** an iPhone SE and a 17 Pro, in light and dark: the entry, the
  card's back, and the feed. The SE still shows no picture in Safari's feed (BACKLOG).
- **Seven words had two cards each** and have one now (`6a14ac1`): *selbstständig*, *der
  Whisky*, *der Club*, *die Disco*, *der CO2-Ausstoß*, *Herzlich willkommen*, *die
  Dynastie*. A learner's schedule moves with `ID_MAP`. The spelling that went still finds
  the card, in a text and in the search box (`src/lib/spellings.ts`), and its word page
  redirects.
- **Seven owed verbs** (`979d47b`), each through the gate: *angleichen*, *ausarbeiten*,
  *gutmachen*, *ausbessern*, *leeren*, *kühlen* and *anspielen*. 31 glosses that read like
  dictionary notes were rewritten, and five governed cards are transcribed in full.
- **The reader** gives a particle to the verb that can take it, leaves *von Anfang an* and
  *mach's gut* alone, reads *mehreren*, and no longer takes *das Elend* or *Wahre Kunst* for
  another word. *Schadenersatz* is a kind of *Ersatz* and *Jagdflugzeug* of *Flugzeug*.
- **The gate** writes *nur Singular* where the page says so, checks a reflexive verb as a
  verb, and names a ruling when a fact came from one. `corpus:conjugate-check` holds the
  present tense too. `npm run authoring:wanted` turns a learner's noted words into a batch.
- **On a small phone at the largest text sizes,** the topic chips, Kurs, the placement test,
  the profile, Fortschritt and Settings fit. The placement test's screens no longer fade in
  from nothing, the brief's slot offers a kept edition on a day without news, and three
  faults in the 17 newest films are fixed.
- **Measured and left alone:** a second slip in a typo. One already offers a wrong card for
  2.9% of correctly spelled words that are no card; a second would add 6.5%.
- **Left:** BACKLOG, *Left open by the A2 run*.

---

### 2026-12-25 · A person says the word: recordings for A1

**Live as `9b3512e`** (2026-12-25, built 00:48:45Z). `main` was fast-forwarded from
production's `9b30263` on the owner's word, before a German speaker had listened. CI's checks
had passed on a git clone of the commit (132 test files, 3,731 tests; the budget, with the
clips at 7,288.5 of 10,240 KB; `corpus:validate --strict`), and CI passed again on `main`. An
iPhone 17e simulator holding `9b30263` moved onto the new build when it opened its profile
page. There a press on *gut* ran its clip without an error, its entry named the speaker, and
*Add the recordings* kept every file. `version.json` names `9b3512e`; this paragraph came
after it. Begun 2026-12-22 on the branch `voice/a1-recordings`.

**Why.** The owner asked how Lexi could work for someone who learns by seeing and hearing,
and then said "Give it a voice". Lexi had been silent since 2026-11-26, because every voice
it had came from a closed model. Volunteers have recorded nearly every word it teaches, under
licences the corpus can carry, so a single word does not need a model (VISION, *A human voice
for single words*).

- **A press plays the word**, in the feed, in the entry and on a card's back: 1,204 of
  A1's 1,258 word cards. The rest are nearly all phrases, and show their IPA as before.
  Nothing plays by itself, a press writes nothing, and no front, drill, test or dictionary
  entry has the button. The recordings say the bare word, so the button is named *Hear
  Kuchen*, and the article stays on the page.
- **Matched by pronunciation, not only by word.** The main speaker recorded each accepted
  pronunciation once, and a numbered file is another pronunciation, not another take
  (LESSONS). `pick.ts` takes the one the card's IPA writes, as German Wiktionary lists them;
  the rulings made by hand give their reasons in `rulings.tsv`.
- **Then the recordings were measured against the cards.** German Wiktionary has the two
  recordings of *Orangensaft* the wrong way round. *ledig*, *das Training* and *erst* stay
  silent: each has one recording, and it says a pronunciation the card does not have.
- **Fourteen A1 cards changed their IPA**, each to one German Wiktionary gives. Most were
  wrong: *wiederholen*, *die Nachricht (SMS)*, *Wie geht es Ihnen?*, *der Balkon*, *klar*,
  *die Mathematik*, *Rad fahren*, *das Schwarze Brett*, *Guten Tag*, *der Tourist*, *die
  Halbpension* and *der Polyester*. Two had an accepted form that their recording does not
  say: *hallo* and *der Cent*.
- **A sieve, not an ear.** `check.ts` trains a small model on the level's own clips and asks
  which of its 1,194 pronunciations each one sounds most like. For 906 of the 1,204 it is the
  word's own, and for 1,126 that is in the first ten. The clips it was least sure of were
  looked at as spectrograms, and each has its word's sounds. A German speaker has still to
  listen.
- **Weight.** The clips are 7.5 MB, about 6 KB each, and the level's index is 15.4 KB
  compressed. The index is fetched when one of its words is on screen, a clip when it is
  pressed, and neither at boot. *Use Lexi offline* offers the recordings as a third download.
- **Through Web Audio**, in the one context the two tones use. So the CSP keeps
  `media-src 'none'` and the worker is unchanged. A pressed word is meant to be heard with the
  ring switch on silent, which only a real iPhone can show (BACKLOG).
- **Each speaker is credited** by name, licence and link under *Where this came from*, and in
  `public/data/voice/CREDITS.txt`.
- **Found on the way:** Piper's Thorsten voice, LOCAL-AI's candidate for sentences, cannot
  ship. Its base voice is licensed for research only.

---

### 2026-12-21 · Heftskizzen: Lexi's A1 words, drawn

**Live as `9b30263`** (2026-12-21, built 14:39:56Z). `main` was fast-forwarded from
production's `f14cd5d` on the owner's word, after CI's checks passed in order on a git clone
of the commit (129 test files, 3,659 tests; the budget, with the A1 pictures at 137.1 of
320 KB; `corpus:validate --strict`) and Vercel had built the same commit as a preview. An
iPhone 17 Pro simulator holding `f14cd5d` found the new build under Settings, *Check for
updates*, and moved onto it; the entry for *der Kuchen* drew its picture there, as a
`blob:` image the production header's `img-src` allows. `version.json` names `9b30263`;
this paragraph came after it.

**Why.** Lexi was nearly all type, and the 51 pictograms of pilot 01 were icons rather
than pictures; as a recipe, adjectives had failed blind. On 2026-12-16 the owner chose
style B from three on the comparison canvas: a Königsblau fountain-pen line over coloured
pencil, each picture good enough that a learner would happily see it a hundred times
(`docs/PICTOGRAMS.md`, Part II).

- **357 pictures** in `public/data/heft/`: every A1 card that could be drawn and passed
  (353 of 1,258), and the four A2 words the pictograms had drawn (*der Berg*, *der
  Regenschirm*, *die Kerze*, *springen*). The other 905 A1 cards have no picture, each
  with its reason; the commonest are DOUBT (307), ABSTRACT (185) and FUNCTION (100). The
  pictograms no longer render, and `public/data/picto/` stays.
- **Every picture passed the gates:** the validator (`src/lib/heft.ts`); a gender table
  per chunk and for the batch, where a pencil predicts the article for 120 of 280 nouns
  against 110 for the commonest article, a lift of 4 points where 10 fails; and blind
  recognition by fresh subagents, with the accepted answers fixed before each test and
  242 confusable pairs shown side by side. Each round of the log names its tester's
  model. A picture that failed was redrawn at most twice; five never passed and are
  skipped as BLIND. Every try is in `scripts/heft/qa/`.
- **Three surfaces:** the feed slot, the full entry (*AI-drawn*) and the card's back in
  Üben, in the answer's right margin. Never a card's front, a drill, a unit's test,
  Prüfung or a dictionary entry. The ink and the paper follow the theme. The "Was ist
  das?" picture drill is not built: it waits for the owner.
- **Drawn once, shown as an image.** Inline, the SVG filters cost frames: on the iPhone SE
  simulator a feed-like page ran at a p99 of 32 ms, with 9 frames over 34 ms. Drawn once
  to a PNG, it ran at 18 ms with none, as with the filters stripped.
- **Sized for the smallest phone.** The feed shows no picture below 96 px, so Safari on an
  iPhone SE shows none there; the entry and the back still do (LESSONS, 2026-12-21).
- **Weight.** One file per level, fetched when a word of that level first shows its
  picture, never at boot or in the worker's install list: A1 is 140,418 bytes gzipped,
  A2 1,712. No dependency added.
- **Licence.** CC0, AI-drawn, with a provenance file per chunk (ATTRIBUTIONS).

---

### 2026-12-14 · Tier 1 of the backlog: the checks and the wrong data

**Why.** The triage put nine items first because each was a check that could not see or
data that was wrong in front of a learner. Each was closed on its own commit and pinned
with a test; what they turned up is in BACKLOG, *Found while closing tier 1*.

- **The meaning drill** (`97f51a2`) no longer offers a synonym card's gloss as a wrong
  answer, in either direction: *springen* lists *eilen*, and *sich beeilen* carries the
  same "to hurry". The test sweeps the pool instead of a draw, so it answers the same
  every run (the old random test: 40 rounds, 0 failed). `word-drill.test.ts` went from
  29 s to 7 s on cached gloss tokens and synonym keys.
- **The reverse drill** (`ab5ed59`) had the same gap and now drops any German word that
  is a synonym of a card carrying the prompt's gloss.
- **Six borrowed IPAs** (`a6d9ca5`), not three: *umgehen mit*, *seit Langem* and *die
  Klimagerechtigkeit* had carried *sudeln*'s, *längst*'s and *zugute*'s since the first
  commit, and a sweep found *die PIN eingeben*, *silbern* and *golden*.
  `ipa-shared.test.ts` holds every pronunciation two lemmas share to a ruling by name.
- **meter and metre** (`f235e55`): the spelling map no longer rewrites one into the other.
  *der Zähler* says *meter*; the unit says *metre*.
- **die Präparation and der Kommerz** (`7c9dfaf`) verify on rulings from Wikidata lexemes.
- **Hermit Dave's FrequencyWords** (`cad63a7`) is CC BY-SA 4.0 for its lists, not MIT.
  The record says so in four places. It adds no obligation, since `public/data/` is
  already CC BY-SA 4.0.
- **`costs.ts` §5** (`9fca9fb`) asks the deploy test's `.vercelignore` matcher, now
  `scripts/vercelignore.ts`, instead of its own over bare names.
- **`sectors.json`** (`4792603`) was rebuilt: 158 of 274 counts and 38 level lists had
  drifted. `npm run corpus:sectors` rebuilds it, `authoring:new` rebuilds it on every
  write, and `validate --strict` fails a stale one.
- **The 77 plural rulings** (`4e99b5e`) were read against de.wiktionary. 54 hold. *das
  Kölsch* is now *nur Singular*, as both its nouns' pages say, and *der Nikolaus* gains
  *Nikoläuse*. Eighteen had dropped a form the page lists without comment, and the plural
  item built it as a near-miss and marked it wrong (*Porträte*, *Toaste*). Each card now
  stores the form after the one taught, so every drill asks what it asked before.
- **The stylesheet** (`2cacb97`) went from 15.8 to 15.5 of 16 KB. `.karo` and `.lined`
  load with the exam room and the course, and Tailwind no longer scans tests or the
  story chapters' prose, which built `.table!` from «unter dem Tisch! :)».

---

### 2026-12-14 · The Mac widgets reach the widget gallery

**Why.** The owner searched macOS's widget gallery for *lexi* and found nothing. The two
widgets of 2026-12-12 (*Wort der Stunde* and *der, die, das?*) had never been listed:
`chronod`, which builds the gallery, failed every query for them from 2026-12-12 on.
The extension started and quit about 45 ms later, before `chronod` could ask it for its
widgets.

**The fix.** Xcode links an app extension with `-e _NSExtensionMain`, and Apple's own
widgets start there (Calculator's entry point is that stub, not its `main`). Ours started
at Swift's `main`. `scripts/mac/build.ts` now passes the same linker flag, and the build
fails if the widget's entry point is its own `main` again. After a rebuild and install,
`chronod` logged "query returned 2 widget descriptors": *app.lexi.hour* in three sizes
and *app.lexi.quiz* in two. LESSONS has the entry, *A widget the system lists is not a
widget it shows*.

Board: Platform Lead; Lead Engineer and QA Lead for the build script. Nothing a learner
keeps changed. The widgets still never grade (the Türsteher's decision is open).

**Checks.** Typecheck passes; `scripts/mac` tests pass (11). Not yet seen: a widget
placed on the desktop from the gallery.

---

### 2026-12-14 · The docs rewritten to Anthropic's standard for files Claude reads

**Why.** No session remembers the one before, so the docs are the memory, and Claude
reads most of them only in part. Anthropic's guidance:
- Keep CLAUDE.md short, with only what every session needs.
- Move one area's rules to `.claude/rules/`, which loads only when a matching file is
  opened.
- Give every file Claude reads in part a contents list.
- Keep superseded material in its own section.

- **CLAUDE.md** is down to 150 lines.
  - Ten area rule files in `.claude/rules/` carry the detail that applied to one area
    only: the feed, the course, the exam room, the brief, drills, search, learner data,
    the interface, local AI and the Mac shell.
  - `.gitignore` admits that folder.
- **The four skills** have third-person descriptions that say when they apply.
  - The deploy and corpus skills open with checklists.
  - The deploy skill lost its section on the tutor, which went on 2026-12-12.
- **VISION** has a contents list and *What holds today*, a map whose sections win
  where they differ.
  - Seven replaced settled decisions and the closed open decisions 3 and 3b moved word
    for word to *Superseded decisions*, with one-line pointers in their place.
  - The refocus table was broken by a quote between its rows; it renders again.
  - No ruling's wording changed (the owner's yes, 2026-12-12).
- **LESSONS:** the checklist is one line per item, each linking to its entry. The long
  version is kept word for word under *The checklist's reasons*.
- **Every doc over 100 lines has a contents list**, except CHANGELOG and ATTRIBUTIONS.
  - Working docs carry a line saying which commit their paths were checked against.
  - PERSONAS has a dated banner.
  - Paths to moved or deleted files are fixed or marked as gone. The COURSE plan was
    regenerated (11,739 cards).
- **`node scripts/docs-audit.ts`** reports, for each doc, its lines, size, whether it
  has contents, and backticked paths that name nothing.
  - A path in a paragraph or section that says the thing went is counted as a record,
    not an error.
  - The count fell from 107 to 4. All 4 were read by hand and are dated records.
- **Checked:** about 340 anchors resolve, and every changed paragraph against HEAD was
  intended. Typecheck is clean and 3,419 tests in 124 files pass.

### 2026-12-12 · The path to 30,000 is live, and Phase 1 batches land on `main`

**Live as `640aa79`** (built 12:42:56Z). `docs/path-50k` was merged onto `main` over
production's `c97f137`. The corpus files were not merged by hand: `main`'s copy was taken
and the two committed batches replayed through `main`'s gate, with the same 84 cards and
the same two rejects. CI's checks passed in order before the push: typecheck, 124 test
files, build, budget (boot pack 409.9 of 480 KB) and `validate --strict`. The live card
pack carries the new cards.

Batches after the deploy, on `corpus/path-50k-main`. **Batches 3–24 went live on
2026-12-14** at the owner's yes: the branch merged production's `734817d` at
`1118d97`, and CI's checks passed in order on a clean clone before the push.
`version.json` names the deployed commit, the one that adds this paragraph.

- **Batch 3:** 53 drafted from the ≥1 per million band below *Protagonist*, **52 landed**.
  - *im Nachhinein* was already a card.
  - *das Kraut* needed its gender stated, because the page attests das and der.
  - *der Andrang* took "nur Singular".
  - The conjugator wrote *gelahmlegt*, because it doesn't know *lahm* as a particle.
    *lahmlegen* now has its own table.
  - Ownership moved 15 tokens, none taken from an old card.
  - 11,791 word cards.
- **Batch 4:** 53 drafted from *hochkarätig* down, **53 landed**.
  - *das Podest* needed its gender stated. Its page has one plural for both genders,
    *die Podeste*, which `fetch-plurals` cannot take, so it was a cited row.
  - *bilateral* is the same word in English (`sameAsGerman`).
  - *überfluten* takes the inseparable stress, /ˌyːbɐˈfluːtn̩/, stated by hand
    because its page holds both verbs.
  - *Relevanz*, *Ambiente* and *Photovoltaik* took "nur Singular".
  - *vorweisen* was filed under *Application & CV*, a field that no C1 unit claims,
    so `course.test.ts` caught it as a stray. It moved to *Applying for Jobs*
    (*Karriere und Verhandlung*), and the batch was replayed from the commit.
  - Ownership moved 17 tokens. Four were taken from old cards, all correctly: *blieb
    aus* and *blieben aus* are *ausbleiben*'s, and *Wahllokale* is *das Wahllokal*'s.
  - 11,844 word cards. The card pack is 414.0 of 480 KB.
- **Batch 5:** 70 drafted from *übergreifen* down, **69 landed**.
  - *die Auslastung* was dropped: de.wiktionary has no page for it.
  - *der Spargel* needed its gender stated, because the page attests der and die. It
    took the page's plurals, *die Spargel / die Spargeln*.
  - *der Monarch* is the same word in English (`sameAsGerman`).
  - *übergreifen* takes the separable stress, /ˈyːbɐˌɡʁaɪ̯fn̩/.
  - *Normalität* took "nur Singular".
  - The conjugator built *entsenden* on *senden*'s weak table and wrote *entsendete*.
    de.wiktionary attests only *entsandte* and *entsandt*, so *entsenden* now has
    its own table.
  - Ownership moved 33 tokens. Nine were taken from old cards, all correctly:
    - split forms of *abweichen*, *abwickeln* and *zurückblicken*;
    - an attributive *glänzend*;
    - *Termine klarmachen*, which added "to arrange, sort out (informal)" to
      *klarmachen*'s gloss.
  - 11,913 word cards.
- **Batch 6:** 70 drafted from *die Vorarbeit* down, **68 landed**.
  - Two were dropped. *der Veranstaltungsort* has no de.wiktionary page. *der
    Eckball*'s page currently says *das Eckball*, and the gate refused the article.
  - The gate gave *das Lithium* the IPA /i/. The first `{{Lautschrift}}` on its page
    belongs to a note above the pronunciation. `parseFacts` now reads the `{{IPA}}`
    line first, with a test (LESSONS, *The first transcription on a page can be a
    note's*). It reads none of the 2,262 shipped cards with a cached page
    differently. Three shipped cards carry another word's IPA (BACKLOG).
  - *hinausgehen*'s first gloss held *über* and was refused as German. It also gained
    "to face (onto)" from an old card's example, *Mein Zimmer geht nach hinten
    hinaus*.
  - *Attraktivität*, *Lithium* and *Eishockey* took "nur Singular".
  - Ownership moved 44 tokens. Fourteen were taken from old cards, all correctly:
    split forms of *hinausgehen*, *ausräumen*, *hindeuten*, *mithelfen* and
    *dazukommen*.
  - `fit.test.ts` failed on growth alone. Its ceiling was 1.4 × the 1,920 headwords
    the browser found too wide for the feed on 2026-11-26. Measured again at 59.5px:
    production's 11,739 cards have 1,975 and the 242 new ones have 39, so 2,014. The
    estimate counts 2,703 (1.34×).
  - The stories' course index was regenerated, because new cards now match words in
    the chapters.
  - 11,981 word cards.
- **Batch 7:** 70 drafted, the 30 left from the last draw and 40 from below 5.108 per
  million. **68 landed.**
  - *Wertschöpfung* and *Drittstaat* were dropped: neither has a de.wiktionary page.
  - The conjugator gets two more tables:
    - *offenlegen*: `offen` is a particle it does not know, and it wrote
      *geoffenlegt*.
    - *zieren*: a native verb in *-ieren* takes ge-, and it gave *ziert* for
      *geziert*. The test could not see that one, because *ziert* is also the present
      tense.
  - *ablesen*'s first gloss and example said *meter*. The spelling normaliser rewrites
    every *meter* to *metre*, so the card now reads a display instead.
  - *Augenmerk* took "nur Singular".
  - Ownership moved 40 tokens. Eleven were taken from old cards, all correctly: split
    forms of *zurückhalten*, *abschrecken*, *offenlegen* and *aufatmen*.
  - The adjective *kraus* reads the caretaker *Herr Krause* in two story chapters. The
    stories test's reviewed list of names that are also words now carries both.
  - The README's count is now 12,000+.
  - The course index was regenerated.
  - 12,049 word cards.
- **Batch 8:** 92 drafted from the rest of that draw. **91 landed.**
  - Nationality nouns join *der Pole* and *der Franzose*: *Tscheche*, *Belgier*,
    *Australier* and *Slowene*.
  - *sich gedulden* waits for batch 9. The gate wants the phrase verbatim, and
    *gedulden Sie sich* is not that.
  - *Magistrat* has two homographs with different plurals. The card means the
    authority, so a cited row gives *die Magistrate*.
  - Five verbs the conjugator cannot read (*zuweisen*, *zusichern*, *anvisieren*,
    *ansteuern*, *ausrollen*) are taught with infinitive examples only.
  - Ownership moved 39 tokens. Seven were taken from old cards, all correctly: split
    forms of *guttun*, *mitsingen* and *ausrollen*.
  - The A2 wedding chapter taught *singen* through *Wer singt mit?*, which is
    *mitsingen*. That line now reads *Wir singen alle zusammen!*
  - The course index was regenerated.
  - 12,140 word cards.
- **Batch 9:** 79 drafted from the next draw, below 4.497 per million. **78 landed.**
  - *indessen* was dropped. de.wiktionary attests it only as a conjunction.
  - The conjugator gets six more tables for verbs it reported reliable and got wrong:
    - *gedeihen* is strong, and it wrote *gedeihte*.
    - *prophezeien* is stressed on its last syllable, and it wrote *geprophezeit*.
    - *wiederbeleben*, *bekanntgeben*, *innehaben* and *standhalten* have particles
      it does not know.
  - Ownership moved 25 tokens. Seven were taken from old cards, all correctly: split
    forms of *einkehren*, *entgegensetzen* and *bekanntgeben*. *bedarf es* had been
    read as the noun *der Bedarf* and now goes to *bedürfen*.
  - 12,218 word cards.
- **Batch 10:** 77 drafted, the rest of that draw. **75 landed.**
  - *Ausgestaltung* and *letztjährig* were dropped: neither has a de.wiktionary page.
  - *Trasse*, *Weizen* and *Finne* state their gender. Each page also holds a homograph
    of another gender: the Swiss *das Trasse*, the beer, the fin.
  - Cited plurals: *die Trassen*, one plural for both genders, and *die Anklänge*,
    the *echo* sense the card teaches.
  - **The matcher reads a capital at the clause end as a noun.** *standhalten* took
    *«Wir halten unser Wissen ständig auf dem neuesten Stand»*, because the particle
    check compared lowercased tokens.
    - A capitalised slot now counts only for a card that writes its particle as that
      noun, such as *Rad fahren*.
    - Across 28,600 examples, the fix changed those two tokens and nothing else.
    - It comes with a test that fails without it, and a LESSONS entry.
  - `form-rulings.ts` keeps *rund um* (A2, "all around") apart from *rundum* (C1,
    "completely").
  - *räumen* lost *Räumt den Tisch ab* to *abräumen* and now has a sentence of its own
    (`path50k-examples-10.json`).
  - Ownership moved 23 tokens. Eleven were taken from old cards, all correctly: split
    forms of *standhalten*, *mittragen*, *mitreden*, *abräumen* and *abbremsen*.
  - 12,293 word cards.
- **Batch 11:** 77 drafted from the next draw, below 3.942 per million. **75 landed.**
  - *herausbringen* and *vornherein* were dropped: neither has a de.wiktionary page.
  - *unterbreiten* states its IPA. Its page holds the separable and the inseparable
    verb, and the card is the inseparable one.
  - The gate gave *Moos* both plurals. The page's own note gives *Möser* only to the
    bog sense, so a cited row leaves *die Moose*.
  - *Tatverdacht* takes "nur Singular" (the page's plural is –). *Güterverkehr* takes
    the page's *die Güterverkehre*.
  - The conjugator gets a table for *wiederwählen*, which batch 12 uses.
  - Ownership moved 16 tokens. Four were taken from old cards, all correctly: split
    forms of *freimachen* and *annähern*.
  - 12,368 word cards.
- **Batch 12:** 80 drafted from the same draw. **77 landed.**
  - *ausbrennen*, *landeseigen* and *unbestritten* were dropped: none has a
    de.wiktionary page.
  - *Patriot* needed `sameAsGerman`.
  - *einbetten*, *mitmischen* and *zurückdrängen* keep infinitive-only examples,
    because the conjugator does not know them.
  - Ownership moved 29 tokens. Four were taken from old cards, all correctly: split
    forms of *zusetzen* and *zurückdrängen*.
  - *vielerlei* now links to the c1-argument chapter's «In vielerlei Hinsicht».
  - The width test's browser count was measured again: 2,105 at 59.5px. That is 1,975
    of production's 11,739 headwords and 130 of the branch's new ones. The estimate's
    2,821 is 1.34× it, the same ratio as at 11,981, so growth alone had tripped the
    1.4× ceiling.
  - 12,445 word cards.
- **Batch 13:** 89 drafted from the next draw, below 3.498 per million. **87 landed.**
  - *ranghoch* was dropped. The gate cannot match *ranghohe* to its headword, and
    the word is only natural attributively.
  - *schrillen* was dropped after landing. Ownership showed it taking «Er trägt gern
    schrille Farben» from *schrill*, so a learner tapping the adjective would have got
    "to ring shrilly". The batch was re-run without it from the pre-batch copy.
  - *Amateur* and *Extremist* needed `sameAsGerman`. *explosiv*'s example had used the
    compound *hochexplosiv*.
  - The conjugator gets tables for two verbs it reported reliable and got wrong.
    *zerren* had been read as *zer-* plus a stem (Partizip *zerrt*). *erklimmen* is
    strong and had come out weak (*erklimmte*).
  - Ownership moved 34 tokens. Four were taken from old cards, all correctly: split
    forms of *vorbeischauen* and *beilegen*.
  - 12,532 word cards.
- **Batch 14:** 101 drafted from the rest of that draw. **98 landed.**
  - *ausklingen*, *Kontingent* and *Verwerfung* were dropped: de.wiktionary's API
    reports all three pages missing.
  - *Idol* and *universal* needed `sameAsGerman`.
  - The gate gave *Kupfer* the plural *die Kupfer*. The page marks the metal sense
    kPl. and gives that plural to a copper object, so a cited row makes it
    "nur Singular". *Augenzwinkern* takes "nur Singular" from the page's –.
  - Ownership moved 34 tokens. Nine were taken from old cards, all correctly: split
    forms of *voranschreiten*, *zurückliegen*, *bereitstehen* and *anpacken*.
  - 12,630 word cards.
- **Batch 15:** 96 drafted from the next draw, below 3.109 per million: its nouns
  and verbs. **94 landed.**
  - *Ausschüttung* was dropped: it has no de.wiktionary page.
  - *der Gefährte* (companion) was dropped after landing. Its headword is the
    plural of *das Gefährt* (vehicle): validate flagged it, and ownership showed it
    taking «die seltsamsten Gefährte». The batch was re-run from the pre-batch copy.
  - *Nickel*, *Zepter* and *Schar* state the gender of the sense taught. Cited rows
    settle four plurals:
    - *Nickel*: the metal is kPl.;
    - *Zepter*: one paradigm for n/m;
    - *Inkrafttreten*: –;
    - *Mandel*: *Mandeln*, since the plural *Mandel* is the old count of 15.
  - The conjugator gets a table for *obliegen* (*oblag*, *oblegen*). It had come
    out *obliegte*.
  - Ownership moved 21 tokens. Four were taken from old cards, all correctly: split
    forms of *hergeben* and *auffliegen*.
  - 12,724 word cards.
- **Batch 16:** 82 drafted: the same draw's adjectives and adverbs, and its tail
  down to 2.776 per million. **81 landed.**
  - Each candidate was first checked against the current matcher. The check flags a
    headword that already resolves to a card (*Gefährte*), and a verb whose stem is
    a carded adjective or the reverse (*schrillen*/*schrill*). Nothing collided.
  - *Sportstätte* was dropped: it has no de.wiktionary page.
  - *Kosmos* and *Magnet* lost `sameAsGerman`. *Leichtathletik*'s example had used a
    hyphenated compound.
  - The conjugator gets tables for three verbs it reported reliable and got wrong.
    *stilllegen* and *umkippen* are separable but came out inseparable
    (*gestilllegt*, *umkippt*). *misslingen* is strong but came out weak.
  - Ownership moved 14 tokens. Three were taken from old cards, all correctly: split
    forms of *zusammenpassen*.
  - 12,805 word cards.
- **Batch 17:** 96 drafted from the next draw (2.776 down to 2.554 per million): most
  of its verbs, and its nouns down to 2.610. **93 landed.**
  - *Notierung* and *Endstand* were dropped: neither has a de.wiktionary page.
  - *ausarbeiten* was drafted again and held again. Ownership showed it taking
    *arbeiten* in «von zu Hause aus», as it did on 2026-11-23 (BACKLOG). The candidate
    check now also flags a term that LESSONS or CHANGELOG names.
  - The gate read *brüten*'s gloss as German because of "with 'über'". *durchtrennen*
    states the inseparable verb's IPA, because its page has both.
  - The conjugator gets tables for four verbs it reported reliable and got wrong.
    *aufweichen* is weak but took *weichen*'s *wich*. *trügen* is strong but came out
    weak. *näherbringen* and *daherkommen* are separable but came out inseparable.
  - The width test's browser count was measured again: 2,198 over 12,898 word cards.
    The estimate is still 1.34× the browser.
  - Ownership moved 22 tokens, none of them from an old card.
  - 12,898 word cards.
- **Batch 18:** 89 drafted, the rest of the same draw: its adjectives and adverbs,
  and its nouns from 2.610 down to 2.554 per million. **88 landed.**
  - *Turbo* was dropped: it has no de.wiktionary page.
  - *Schwan* keeps only *die Schwäne*: its page calls *Schwanen* obsolete and wholly
    out of use. *Kalkül* states its gender, because the page attests *das* and *der*,
    and takes *die Kalküle* from the one table the page gives both.
  - Ownership moved 18 tokens, none of them from an old card.
  - The build passes the budget. The card pack is 454.7 of 480 KB.
  - 12,986 word cards.
- **Batch 19:** 98 drafted from the next draw (2.554 down to 2.332 per million): its
  verbs and nouns. **92 landed.**
  - *freikommen*, *Zukauf*, *Beschilderung*, *Fortbestand* and *Hintertreffen* were
    dropped: none has a de.wiktionary page.
  - Some candidates were left out before drafting. *queren* and *garen* have stems
    that are cards (*quer*, *gar*). Three *Haupt-* compounds are two cards already.
  - *anspielen* was held. Ownership showed it taking «spielte von Anfang an», where
    *an* closes *von … an* (LESSONS).
  - *Lachs* states its gender, because the page attests *der* and *das*. *Zander*
    lost `sameAsGerman`. *durchwühlen* states the inseparable verb's IPA.
    *vorhalten*'s gloss gained *hold up*, the sense of the sentence it took.
  - Two cited plurals: *die Tierquälereien*, rare but in use, and *Beisammensein*,
    which has none.
  - The conjugator gets tables for two verbs it reported reliable and got wrong.
    *erlöschen* is strong but came out weak. *gleichsetzen* is separable but came out
    unsplit. *erlöschen*'s attested table holds two pasts. The ruling keeps *erlosch*
    (*go out, expire*), because *erlöschte* is the old transitive.
  - The README says 13,000+, as `publicCopy.test` requires once the count crosses it.
  - Ownership moved 21 tokens. Six came from old cards, all correctly: split forms of
    *fernbleiben*, *vorhalten* and *ausheben*.
  - 13,078 word cards.
- **Batch 20:** 63 drafted from the same draw: its adjectives and adverbs, and its last
  verbs and nouns. **60 landed.**
  - *unverdient* and *obendrauf* were dropped: neither has a de.wiktionary page.
    *höchstpersönlich* is an adjective on its page, and it is carded as one.
  - *ausbessern* was held. Ownership showed it taking «Das Ergebnis fiel besser aus»
    from *gut* and *ausfallen*, because the stem of its base verb is the comparative
    *besser*. The candidate check now flags a separable verb whose base stem is
    another card's form.
  - Ownership moved 6 tokens, none of them from an old card.
  - 13,138 word cards.
- **Batch 21:** 92 drafted from the next draw (2.332 down to 2.165 per million): its
  verbs and the first of its nouns. **87 landed.**
  - *anpfeifen*, *anraten*, *hinauslaufen* and *Blickfang* were dropped: none has a
    de.wiktionary page. *Allerheiligen* was dropped because its page states no gender.
  - Some candidates were left out before drafting. *anheuern* and *angelangen* have
    base stems that are other words' forms (*heuer*, *gelang*). *verweben*'s strong
    past would need a ruling of its own.
  - *Gros* states its IPA, /ɡʁoː/. The gate had copied /ɡʁɔs/ from the homograph
    *zwölf Dutzend* on the same page. Its plural, *die Gros*, is cited from its own
    entry.
  - *Einzelteil* and *Gros* state their gender. *Populist* sets `sameAsGerman`.
    *überführen* states the inseparable verb's IPA. *Schlucht* keeps only *die
    Schluchten*, because its page calls *Schlüchte* poetic.
  - The conjugator gets a table for *kundtun*. It is separable *tun* and came out
    weak and unsplit.
  - Ownership moved 34 tokens. Eight came from old cards, all correctly: split forms
    of *zurückbekommen*, *zurückbleiben* and *vorbringen*.
  - 13,225 word cards.
- **Batch 22:** 79 drafted from the rest of the same draw: its adjectives, four adverbs
  and the remaining nouns. **77 landed.**
  - *schwerkrank* and *Rückschluss* were dropped: neither has a de.wiktionary page.
    *Rastplatz* was left out before drafting as a transparent compound of two cards.
  - *Thermostat* states its gender. Its plural, *die Thermostate*, is cited from the
    neuter row; *Thermostaten* is given only for the masculine. *Tanker*, *Thermostat*
    and *Pollen* set `sameAsGerman`.
  - Ownership moved 13 tokens, none of them from an old card.
  - 13,302 word cards.
- **Batch 23:** 89 drafted from a new draw (2.165 down to 2.110 per million); **all 89
  landed.**
  - *Gehirnerschütterung* was left out before drafting: it resolves to *Erschütterung*
    as a compound of two cards.
  - *Genozid* and *Hefe* state their gender. *Exploration* sets `sameAsGerman`. *Urin*
    takes *die Urine*, which its page marks rare, as *Tierquälerei* did.
  - The conjugator gets a table for *umkrempeln*: it is separable and came out
    inseparable, without *ge-*. *verpuffen* takes *sein*, as its page says.
  - The story chapter *b1-gesund* already used *erstens* and *zweitens*. It now links
    *drittens* too (`course-index.ts`).
  - Ownership moved 16 tokens. Two came from an old card, both correctly: *arbeitet …
    hin* is *hinarbeiten*.
  - The width test's browser count is re-measured: 2,324, up from 2,198. 126 of the
    377 new headwords near the line run over it.
  - 13,391 word cards.
- **Batch 24:** 109 drafted from the rest of the same draw (2.054 down to 1.999 per
  million). **106 landed.**
  - *absitzen* and *verhängnisvoll* were dropped: neither has a de.wiktionary page.
    *Malware* passed the gate, but its page gives no IPA. `--strict` refuses a card
    without one, and Lexi does not make one up.
  - Five more were left out before drafting: *Hauptursache*, *Publikumsmagnet*,
    *Bundesanstalt* and *Klimaerwärmung* resolve to cards as compounds, and *Lot*
    resolves to *lotsen*.
  - *Triathlon* and *Schotte* state their gender. *Triathlon*'s one plural,
    *Triathlons*, serves both genders and is cited.
  - *sickern* and *verstummen* take *sein*, as their pages say.
  - Ownership moved 17 tokens. Three came from old cards, all correctly: *Innerorts*
    had been credited to *Ort*, and *wirft … Zinsen ab* is *abwerfen*.
  - 13,497 word cards. The batches stop here. `cards.pack.json` is 471.9 of its
    480 KB: build and budget pass, with room for about 240 more cards. Growing past
    that needs the pack split first (BACKLOG).

### 2026-12-12 · VISION amended: the corpus grows toward about 30,000 cards *(branch `docs/path-50k`, merged onto `main` 2026-12-12)*

**The owner said yes** to the amendment PATH-50K §8 proposed. *Two layers* now says
the corpus grows past 12,000 toward **about 30,000 cards**, enough to recognise about
50,000 words once compounds of two cards are counted.

- **The refusal of 148,000 stands, on two grounds now:** nobody could review it, and
  past about 30,000 a card adds little but itself.
- **The rules that made 12,000 safe still hold:** every card passes the gate, every
  batch is read before it lands, the A1–C2 core is produced, and the cards past it are
  recognised on one clock unless the learner promotes them.
- *Competing on content volume* is squared with it. The path is verified words in
  frequency order, reached only with the time a learner gives. It is not units shipped.
- **One claim was softened.** The proposal said no attested word was left past 30,000.
  The reach probe counts about 5,100 more lemmas met in Leipzig, each below 0.1 per
  million, so VISION says "rare" instead.
- DICTIONARY, the docs README and CLAUDE.md point to PATH-50K.
- **Batches may now pass 12,000 word cards.** The next limit is the boot pack, which
  needs chunking before about 13,900 rows.
- **Still the owner's:** the Open pace (BACKLOG, the 2026-12-11 section, item 1).

### 2026-12-11 · The path to 50,000 words, and its first 84 cards *(branch `docs/path-50k`, merged onto `main` 2026-12-12)*

**The plan** (`docs/PATH-50K.md`) answers the owner's ask for a "PhD-level, articulate"
vocabulary. **The target is about 30,000 cards, enough to recognise about 50,000
words**, not 50,000 cards.

- **Why 30,000 cards reach 50,000 words.** A probe built the app's matcher over a
  larger card set and counted what it unlocks. About 25,600 cards (the card-worthy
  words at 0.1 per million or more) reach 50,888 of the dictionary's 78,605 lexical
  headwords, once compounds of two cards are counted. Brysbaert et al. (2016) put the
  highest 5% of educated native speakers at 52,000 lemmas.
- **The cap, not the corpus, is what limits a learner.** `path50k-load.ts` simulates
  the session as Lexi builds it. One default session a day (40 items, about 7 minutes)
  reaches 7,591 cards after ten years. Thirty minutes a day reaches 23,867 after five.
  The pace setting is hidden (`FOCUS.tuning`), so an Open pace waits for the owner.

**The first batch.** The plan's 48-candidate sample: 46 verified and read, no fact
errors, **45 landed**.

- **Held back:**
  - *angleichen* took «Der Film fängt gleich an» from *anfangen* and *gleich*
    (`corpus:ownership`); it waits for a matcher fix;
  - *Präparation* and *Kommerz* have no de.wiktionary page.
- **Repaired:** *Anonymität*, *Knochenmark* and *Okzident* reached `vocab.json` with no
  plural and failed `validate --strict`. They took "nur Singular" from de.wiktionary
  through `fetch-plurals` and `fix-authored`.

**Result:**

- `validate --strict` PASS: 0 errors, 0 warnings.
- Ownership: 7 tokens moved, 0 taken from an old card.
- `npm test`: 121 files, 3,361 tests pass.
- The course homed every new card unchanged.
- 11,701 word cards.

**The second batch**, the first from Phase 1's band (≥1 per million): 40 drafted, **39
landed**.

- Four examples were rewritten into forms the gate can prove. A draft verb has no
  attested table, so *wies … zurück*, *zurückgewiesen*, *verhängte* and a split
  *rückten … aus* went unproven.
- *sich verbünden* waits: the gate sends a reflexive term down the phrase check.
- *der/die Verbündete* took "die Verbündeten" from de.wiktionary.
- Ownership moved 27 tokens. Both moves from an old card are corrections (*zurück*
  and *die Weise* had held two sentences of *zurückweisen*).
- The suite then failed twice, and both were fixed:
  - the conjugator gave *verhängen* the intransitive *hing*/*gehangen* of *hängen*,
    so it now has its own weak table, as *aufhängen* does;
  - a gloss and a translation said *criticize*, now British *criticise*.
- `npm test`: 121 files, 3,364 tests pass.
- 11,740 word cards.

---

### 2026-12-12 · Die Welt heute: a daily world brief replaces the news stories and the tutor

**Live as `3a20f51`** (2026-12-12, built 11:35:23Z). It was pushed to `main` on the
owner's word after the pre-flight passed on a git clone of that commit (3,401 tests, the
budget, `corpus:validate --strict` with no warnings). At the owner's direction ("remove the news
module and the tutor, instead replace it with a daily world brief using an open and
trusted news sources that translated into a german and teach a the user about an
important topic"). Board: the Principal and all six governors, the Librarian, the
Product Designer, Legal & Licensing, Safeguarding & DPO, the Security Officer, the
Teaching Assistant, the Bursar, the Registrar, the Learning Scientist and the Clerk. The
owner's message was the yes for the VISION amendment, the new licence obligation and the
three new hosts, and their later word the deploy; a store copy's age rating with the brief
in is held.

**The source.** German Wikipedia's *In den Nachrichten*, through the Wikimedia REST feed
(`feed/featured/<date>`). It is written in German by its editors, under CC BY-SA 4.0, so
"translated into German" is met by not translating: no model stands between the learner
and the German (VISION, *Die Welt heute*, says why that matters). Wikidata (CC0) gives
each topic its English name; English Wikipedia's own opening comes only on request,
labelled as written separately and not a translation. All three endpoints were checked
live with `curl` this session: open CORS, and the `news` box present for the current day
only.

**What a learner gets** (`lib/brief/`, `components/brief/`):
- **A slot in the feed** once a day, offered past `BRIEF_KNOWN_FLOOR` known words, with
  an invitation before the first open: nothing is fetched until then. A **door in
  Themen** for anyone, on any day. One switch in Settings, with the words read in the
  last seven days.
- **The reader.** A masthead and the German date; a coverage meter; *die Wörter von
  heute*, up to six cards to save before reading; the stories, the first as *das Thema
  des Tages* with its background open; *Hintergrund* chips that open each linked
  article's opening, with its English name, its German description, *In English* and a
  link to the article. Every word taps to a card or an entry, a save records the
  sentence and the article it came from, a saved word wears the highlighter in the text,
  and *Done reading* goes to the reading log. At 1280 px the glossary sits beside it, as
  in every reader.
- **Privacy.** `credentials: 'omit'`, no referrer, an 8 s timeout, and only the three
  Wikimedia hosts (`brief.test.ts` asserts it). The last fourteen editions stay in
  IndexedDB; they are not in a backup, and `lexi.brief.v1` is.

**Removed.** `lib/news/` (the four publishers, the feed, the parser), `ArticleLayer`,
`StorySlot`, the topic picker, `lib/ai.ts`, `AiSettings`, `AiConsent`, `api/tutor.ts` and
its test, the `Tutor` engine contract, `@anthropic-ai/sdk`, the story CSS, and the
`onSettings` chain that only led to the tutor's settings. The reader's shared parts moved
to `lib/reader/` (`text`, `names`, `library`, and `html`, split out of the old parser).
`Respond` is journal-only: the course's writing task still saves to the journal. Kept on
the device and in backups, inert: `lexi.news.topics.v1`, and old journal entries with the
tutor's corrections. **Lexi again ships no LLM code and runs no server.**

**The security header.** `connect-src` lost tagesschau, SRF, DW (two hosts) and heise and
gained `de.wikipedia.org`, `www.wikidata.org` and `en.wikipedia.org`; `img-src` lost
`https:`, since nothing shows an image from another host now; `vercel.json` lost its one
function. `csp.test.ts` now checks the list both ways: the old test would have passed
with all five publisher hosts still allowed (LESSONS, *An allow-list is checked in both
directions*). The legal page names the brief's hosts and its licence, drops the
publishers and the tutor, and says what an older install may still hold.

**Caught while driving it.**
- *The words of the day were the words of every day.* The first build ranked them as the
  text scanner ranks a text's words, by recurrence × commonness, and offered the owner's
  beginner state in the Mac app *sein, werden, sie, haben*. They are now ranked by keyness
  (recurrence here × the log of the frequency rank), nouns, verbs and adjectives only,
  outside the commonest 200 forms, within two levels first (`words.test.ts`). The same
  edition then offered an A1 seed *Dezember, Regierung, Landesregierung, Landtag, Wahl,
  Partei* (LESSONS, *A ranking answers the question it was built for*).
- *Background chips cut names.* A fixed-height flex chip centred a wrapped name, then a
  percentage cap truncated even short ones (*Ulrich Sieg…*). The chips are inline text
  now and wrap like a sentence.
- *Store copies would have shown the news under a 4+ rating.* The licence settles
  Guideline 5.2.2, but the listing's estimate assumed no news. `briefAvailable()` keeps
  the brief out of store copies until the owner answers the questionnaires with it in;
  the web and the Mac app carry it.

**Measured this session.** `npm run corpus:news -- --live` now reads the brief: the
2026-12-12 edition had three stories and sixteen texts, and a learner who knows every
card to B1 knows 63.0% of its words on average, 79.3% to C2 (names counted). In the
reader, the `b1` seed knew 40% (166 of 414 words) and the `a1` seed 24% (99 of 414),
names not counted. 3,410 tests in 124 files pass; lint has no errors; the entry chunk is
264.2 KB of 285, the CSS 15.7 KB of 16, the boot set 718.2 KB of 860, and the brief's two
lazy chunks 6.0 and 1.4 KB. The bundle contains no `devseed`, `tagesschau`, `api/tutor`
or `anthropic`. Driven in the browser pane at 430×860 and in the Mac app, rebuilt and
reinstalled, under the real CSP.

**On production.** The header serves `connect-src` with the three Wikimedia hosts and
Wiktionary, and `img-src 'self' data: blob:`; `/api/tutor` answers 404 where it answered
405 before the deploy; the legal page names Wikipedia and no publisher. The entry chunk is
`index-Blm-MP_c.js`, the name `VERCEL=1 npm run build` gave locally. On the SE simulator, a
Safari copy that had loaded `eab98e1` two minutes earlier showed `3a20f51`'s Themen door
on its next open, and the brief loaded live under the production header: 414 words, 335
that Lexi can teach and 35 to look up, with *Autoritarismus* and its Wikidata name in the
background.

---

### 2026-12-12 · Lexi for Mac, the wide desk, and five backlog items

**Shipped with the world brief in `3a20f51`** (live 2026-12-12): the wide desk and the five
backlog items are on the web, and the Mac app builds from `mac/` with `npm run mac`.
Board: the Principal ranked the work, the
Head of Trust and School held the shell to *the web is the product*, the commitment-3
governor ruled on the reminder, and the Lexicographer and the Registrar on the corpus. The
Reserved parts still held: notarisation and a Developer ID (money) and the Mac App Store.
The tutor's server went with the tutor.

**Lexi for Mac** (STORES.md, *macOS*). `npm run mac` builds the web for `/`, wraps it in a
Swift `WKWebView` shell served from `lexi://app`, signs it ad hoc, installs it in
`/Applications` (83 MB) and opens it. The page talks to the shell only through
`lib/shell.ts`. What the Mac adds:
- **Backups on disk** every 15 minutes and on quit, kept two days whole, then the newest
  a day for ninety days and the newest a month after that. An empty store offers the
  newest back; nothing is restored unasked.
- **The OS's doors.** *Look Up in Lexi* and *Scan Text with Lexi* in every app's Services
  menu, ⌃⌥L from anywhere, files dropped on the window or the Dock, and **Spotlight**: on
  launch the shell indexed 11,655 cards. Cards only, never the dictionary's entries, and
  nothing about what the learner saved or knows.
- **Two widgets** (`mac/Widget`, macOS 14). *Wort der Stunde* shows a word an hour, saved
  words first. *der, die, das?* asks an article. It never grades: whether a door's
  answer writes FSRS is still the owner's open decision, and the widget cannot reach the
  page's store, so it opens the word in Lexi instead.
- **The learner's reminder with Lexi closed.** The reminder card asks macOS once. The
  shell then schedules the chosen time a week ahead: seven times, or six once the day's
  reviews are done (checked in a harness on `Reminders.moments`). Banners only, no sound,
  and silence after the week until Lexi is opened again. VISION already lets a wrapper add
  "a notification that fires with no server". What it leaves undecided is a server's
  push (LESSONS, *Undecided named the server's push*).
- **The tutor says it is not there.** `/api/tutor` answers 404 inside the app, which has
  no server, so Settings explains that instead of taking a code. All four story sources
  answer 200 from the app.

**The wide desk** (LEARNING-WEB §3), for the Mac and any browser at 1280 px or wider. A
news story or a course chapter reads beside the word you picked and *New to you in this
text*, the words Lexi teaches that you have not met, in reading order. The word map
shows the picked word's full entry beside the map. Its CSS is a lazy `desk.css`, so the
boot stylesheet did not grow.

**Five backlog items.**
- **The bank cloze** (*The next ten*, 5). Where the rubric lets a word be used twice (both
  C1 papers' Lesen Teil 1), the box counts it, *sondern ×2*, instead of striking it out.
  `exam.test.ts` holds `reuse` to the rubric on every paper.
- **Three merges** (6). A sixth collision shape, one word written apart and together,
  found *weh tun* and *wehtun*, *gerade aus* and *geradeaus*, and *Fitness-Studio* and
  *Fitnessstudio*. Each keeper went to A1, and five ids map forward in `idmap.ts`. The
  retired word pages redirect. *gerade aus*'s two sentences stayed behind because they
  taught the misspelling, and the gym's three were respelled.
- **Two repairs** (6). *das Plastik* has no plural, as de.wiktionary has it, and lost the
  sculpture's synonym. *die Tausend* became *das Tausend*, pl. *die Tausende*: the reader
  already gave it «Tausende von Menschen», under the wrong article.
- **Switzerland's days** (7). *die Auffahrt* and *der Bundesfeiertag* are cards. The
  second's facts come from Wikidata L932503, and its IPA is composed from *Bundes* and
  *Feiertag*. Jetzt says *Heute ist Auffahrt* and *Heute ist Bundesfeiertag* to a learner
  who chose Switzerland. Germany's days stay as they are.
- **The gate reads attested forms** (frequency-gap list, 2). `corpus:inflections`'
  extraction moved to `attested.ts`, and its output is byte-identical. The authoring gate
  now reads the draft's forms from it, plus the shipped `inflections.json`. *gescholten*,
  *droschen*, *gor* and *bargen* pass where they were refused. *schalt* is still refused,
  rightly, because the app reads it as *schalten*.

The corpus went from 11,766 cards to 11,765: three merged, two added.
`corpus:validate --strict` passes with 0 errors and 0 warnings (IPA 99.8%, examples 100%,
noun plurals 99.2%).

**Checks.** Typecheck passes. 3,452 tests pass in 126 files. Lint shows 0 errors. The
`VERCEL=1` build passes the budget: entry 271.8 of 285 KB, CSS 15.8 of 16 KB, pack 406.7
of 480 KB, boot set 725.9 of 860 KB. `devseed` appears in 0 of 40 chunks.
`scripts/budget.ts` now reads a page built for `/` (LESSONS).

**Not done.** BACKLOG *The Mac app and the wide screen* lists what is left: a reminder seen
arriving, the Reserved four, and the stylesheet's room, which this work did not use.

---

### 2026-12-01 · The next ten: a second paper a level, Switzerland, and the entry's headroom back

**Live as `eab98e1`** (2026-12-02, built 11:59:59Z). It was pushed to `main` on the
owner's word after the pre-flight passed on a git clone of that commit: typecheck, 3,347
tests in 121 files, the build, the budget and `corpus:validate --strict`, with `devseed`
in 0 of 39 chunks. Vercel served it about 3.5 minutes after the push. The pass covers ten
BACKLOG items: eight from *Two tones and the next ten* (all but item 7, the fluent German
reader, which needs a person) and two from *Das Heft* (items 3 and 6).

**What the first launch showed on production.**
- **The pane.** Its production profile had opened Kurs and the A1 chapter under
  `25f9502`. One launch reloaded onto `eab98e1`, and the cached shell carries the new sha.
  The worker replaced the renamed `Kurs` chunk (`CbNEqzky` → `DHdEAB0x`) and kept `a1` and
  `films`, whose names did not change.
- **The SE simulator.** It had held the chapter under `25f9502`. After one reload,
  Settings shows commit `eab98e1` and *Switzerland* under Regional German. The exam room
  shows *Übungstest 1* and *2* at a level, with the Sprechen sheet once.
- **The six new paper chunks** all return 200.
- **Offline on production** was not tried, since the simulator cannot go offline alone
  (BACKLOG).

Production's entry is 270.4 KB gzipped and its CSS 15.9 KB, the same as the local
build. The file names differ only because a local build's base is `/lexi/` and
Vercel's is `/`.

**The board, convened** (BOARD.md). These seats were Standard:
- the Lexicographer, the Head of German, the Corpus Engineer and the Registrar, for three
  merges, seven recards, two repairs and two Swiss cards;
- the Lead Engineer and the QA Lead, for the reader and the worker;
- the Assessment Lead, the Head of German, Legal & Licensing and the Learning Scientist,
  for the second papers;
- the Creative Director, the Product Designer, the Inclusion Lead and the Lesson Study
  Lead, for the accessibility sizes and the design checks;
- the Safeguarding Lead, for a region that is chosen and never inferred.

Reserved: the deploy, taken on the owner's yes on 2026-12-02 (the Site Reliability Lead,
the Principal and the Chair), and two VISION amendments, not yet taken. Both amendments
are in BACKLOG.

**The worker keeps a chapter through a deploy, on a phone** (item 1). Two builds of this
tree, A then B, were served at 127.0.0.1:5197 to the SE simulator. The learner opened
Kurs and the A1 chapter on A, B landed, and the server was stopped. Offline, Settings
showed B's build, and the unit and *Hallo, ich bin Maya* opened. Their chunks had been
renamed between the builds. That was a staged deploy. On production, the worker's half
is proven (above), and only opening the chapter offline is still unchecked.

**Three misreadings** (item 2, `lib/matcher.ts`, each with a test).
- *Du hast recht* now reads *recht haben*. A two-word phrase card whose second word is a
  verb (*recht haben*, *spazieren gehen*, *bar bezahlen*) pairs its first word with a
  form of that verb. The verb either follows it directly or heads the clause the word
  closes. Only a lowercase first word counts, so *Er hat das Recht* stays the noun. A verb
  card that writes the pair as one word keeps it: *wehtun* owns *Das tut weh*.
- *Abgesehen von* now reads the pattern card, not the participle of *absehen*.
- Two nouns spelled alike are told apart by the nearest determiner, where its case leaves
  only one of them. *Seinen Schild* is the shield, and so is *mit ihren Schilden*, because
  a plural belongs to the noun that declares it.

`corpus:inflections` now gives a noun only the Wiktionary tables of its own gender.
Before, *der Schild* had taken the sign's *Schilder*, *die Band* the volumes' *Bände*,
and *das Erbe* the heirs' *Erben*. In the re-recorded golden file, 55 sentences changed,
and each was read. Every one now reads a two-word card where it read the parts
(*spazieren gehen* 21 times, *versichert sein* 7), or *Bänden* as *der Band*.

**One verb, carded twice** (item 3). *beitragen zu* was a B1 card with its case marker and
a C1 card without one. `findFormCollisions` read only the marker, so it never saw the
pair. It now reads all three ways the corpus writes a preposition into a headword
(`headPrep`), and found two more: *rechnen mit* (B2, into B1) and *sich einsetzen für*
(C1, into B1). Three merges and ten keeps are ruled in `form-rulings.ts`. Each retired id
maps to its keeper in `idmap.ts`, and its word page redirects.

**Seven reflexive verbs had been filed as phrases** (item 4). *sich gewöhnen an*, *sich
entscheiden für*, *sich beteiligen an*, *sich abzeichnen*, *sich niederschlagen*, *sich
bewähren* and *sich verselbstständigen* are verbs now, through `fix-authored`. *sich
Sorgen machen* and *sich gezwungen sehen* stay phrases, because a noun or a participle
stands between *sich* and the verb. `validate` now fails any reflexive verb filed as a
phrase.

**Two repairs** (item 5). *bevorzugen* is now /bəˈfoːɐ̯ˌt͡suːɡn̩/, as de.wiktionary
writes it, with no stress on *bə-*. *Schlips*'s example is now «Nach der Sitzung lockerte
er seinen Schlips.»

The corpus went from 11,767 cards to 11,766: three merged and two added.
`corpus:validate --strict` passes with 0 errors and 0 warnings (IPA 99.8%, examples 100%,
noun plurals 99.2%).

**At an accessibility size** (item 6, and a sweep of every door at 375pt).
- The session's hint wraps instead of truncating, and the grade keys cap their type, so
  *Still learning* fits its key.
- Üben's switch and the session count are capped. At `ax` the count goes, as the tab
  labels do, and the progress track carries the position.
- A page title breaks a word that cannot fit its line instead of being cut off.
- The room's title, the level keys and the level stamp are capped.
- Fortschritt's charts and the exam room's short tests go one to a row from `lg`.
- A connector's word takes its own line.
- Wortbau's tiles and the paper's margins stop growing.

Heute's own Kurs band was reached for the first time, with a new `?seed=empty` persona.
It holds at AX3.

**Switzerland** (item 8). A learner can pick Switzerland in Settings → Regional German,
and Lexi says what de.wiktionary attests: *grüezi* (to people one calls *Sie*) and *salü*
(informal: hello and goodbye). Both are new A2 cards, through `authoring:new`. No source
consulted marks a Swiss way of telling the time, so the Swiss clock is the standard one,
and never the south's *viertel drei*. `jetzt.test.ts` holds both points.

**The entry chunk has its headroom back** (item 9). It is now 270.4 of 285 KB gzipped,
down from 282.5 with this pass's other work in it.
- Konnektoren loads when it is opened (1.8 KB).
- The Jetzt and Wortbau slots load after first paint: JetztSlot 2.6 KB and its data
  4.2 KB, WortbauSlot 5.6 KB. Until a slot arrives, its place holds as an empty page, so
  the snap points never move. Offline after a deploy, the slot is left out.
- The welcome's greeting moved to `data/gruss.ts` and `cardForTerm` to `data/byTerm.ts`,
  so the entry carries neither the calendar nor the compounds.

The stylesheet was at 16.1 of 16 KB with this pass's rules and is now at 15.9. Tailwind
now scans `src/` and `index.html` only, which dropped sixteen selectors it had generated
from the docs and the corpus (LESSONS). The retired worksheet printer's rules also went.

**The design checks** (Das Heft item 6). Each was looked at on the phone first.
- **The word map's treemap.** Its five steps run from near-white to Königsblau, with white
  seams, and it does not read as one block. It is unchanged.
- **The sky's ring labels.** On a 375pt phone the 500 and 1k pills touched, and at 360pt
  they overlapped. A label that would touch one already placed now moves to its ring's 6
  o'clock, or is left out; the legend under the sky names every ring (`ringLabelSides`).
- **The exam room's squares** are in rem now, so they grow with the writing, one line to
  a square, as in a Heft.
- **telc B1 Lesen Teil 3's ads** are clippings (`.clipping`): cream, cut square, with an
  inked edge. On the sunken grey, twelve ads had read as twelve more instruction boxes.

**A second paper a level** (Das Heft item 3). Six new papers, *Übungstest 2* at every
level: telc B1, and Goethe A1, A2, B2, C1 and C2.
- Each is new in everything sat: the texts, the items, the keys, the writing task and its
  three model answers. Each was written for Lexi and copied from no Modellsatz.
- While Lexi is silent, its Hören is the first paper's, and the tests pin that.
- The room shows both covers at each level. It shows the Sprechen sheet once, since the
  two papers share it.
- `exam.test.ts` takes its paper list from the registry. It checks each second paper
  against its first: the same provider, level, blocks, scheme and part shapes, and no
  `why`, rubric or letter repeated.
- The papers load on demand, at 4.1–11.4 KB each.

**For the owner.** Two VISION lines are out of date after this work. *The exam room
returns* leaves open "more than one paper a level". *Regional German beside the
standard* forbids Switzerland "until its forms are researched". The proposed wording for
each is in BACKLOG; amending VISION is Reserved.

---

### 2026-11-30 · The course's backlog, the next ten, and two tones

**Live as `25f9502`** (2026-11-30, built 21:34:47Z). It was pushed to `main` on the
owner's word after the pre-flight passed on a git clone of that commit (3,249 tests).
Built in two passes and shipped as one deploy: first the backlog's teaching work, then
the next ten open items, with a right and a wrong sound of Lexi's own.

The first launch proved two fixes on production. The browser pane's production profile
held the course under `001f968`, and one launch reloaded it onto `25f9502`. The race
that kept `001f968`'s first launch on the old build is gone. The worker kept the course,
fetching the renamed Kurs, films and A1 chapter. Against production on the SE simulator,
the film's guess beat and its reveal clear the footer, and Settings shows *Sounds* and
*Regional German*.

**The board, convened** (BOARD.md). Reserved, on the owner's yes this turn: the deploy and
two VISION rulings. Standard: the Lexicographer, the Corpus Engineer and the Registrar
for 75 cards and a relevel, with Legal & Licensing Counsel for the five cards whose
rulings cite de.wiktionary, Wikidata and DWDS; the Head of German for the serial, the connectors and regional
German; the Lead Engineer and the QA Lead for the reader and the reload; the Product
Designer, the Creative Director and the Inclusion Lead for the tones and the phone pass;
the Speech & Listening Teacher, whose refusal *A closed voice* the tones had to clear; the
Safeguarding Lead, because a region is chosen and never inferred.

**The corpus: 75 cards and a relevel.** Every card went through `authoring:new`, and
11,692 cards became 11,767.
- The 25 words the serial's chapters had written around (BACKLOG, the course's item 5),
  from *Sehr geehrte Damen und Herren* to *die Pleite*, with *der Pitch* last. Without
  the noun, *die Kosten* was read as the verb *kosten*: 74 sentences moved to it.
- The 14 everyday compounds whose parts were cards (*Kinderwagen*, *Mülleimer* …
  *Lieblingsessen*), *die Rolltreppe* with *rollen*, the parts four old compounds lacked
  (*die Kröte*, *das Eisen*, *das Blei*, *die Wehr*), and *das Weh* and *der Schild*
  for *Fernweh*, *Heimweh* and *Schildkröte*.
- 14 named days for Jetzt's calendar (*das Neujahr* … *der Tannenbaum*), 3 connectors
  (*als ob*, *wohingegen*, *ohne dass*), 4 words the reader misread for want of a card
  (*weg*, *recht*, *recht haben*, *der Stand*), 3 probe words (*die Meldebescheinigung*,
  *die Paketstation*, *einen Termin ausmachen*) and 4 regional ones (*moin*, *Grüß
  Gott*, *servus*, *der Jänner*).
- Five cards the gate could not verify carry cited rulings (13 rows in
  `verify-rulings.tsv`, citing de.wiktionary, Wikidata lexemes and DWDS), and the gate
  now checks a multi-word head verbatim, as it checks a phrase.
- *Die Taschenlampe* moved from C1 to A2, its id mapped in `idmap.ts`.
- Repaired through `fix-authored`: five glosses (*stecken*, *der Zettel*, *die
  Hochschule*, *das Werk*, *die Marke*), two the Konnektoren set exposed (*daher* taught
  "thence"; *dagegen* lacked "by contrast"), and 14 nouns without a plural, now on the
  house value *nur Singular*. `apply-authored` had written `die —` on seven of them
  (LESSONS); it now passes the three no-plural values through, and `validate` fails on
  an article in front of one.
- Composed IPA takes the glottal stop: a vowel-initial part after the first takes ʔ, as
  de.wiktionary writes it (*Mülleimer* ˈmʏlˌʔaɪ̯mɐ, *Videoanruf* ˈviːdeoˌʔanʁuːf). Five
  shipped cards and one new one were recomposed, and *Paketstation* was composed from
  its parts.

`corpus:validate --strict` passes with 0 errors and 0 warnings (IPA 99.8%, examples
100%, noun plurals 99.2%). `corpus:ownership` moved 163 tokens to the new cards; each of
the 12 forms taken from an old card was read and is right (*die Kosten* 74, *weg* 24,
*recht* 24 …). `corpus:domains` now reads 213 of 215 probe words taught and none absent:
its article strip had missed *der/die Geflüchtete*, a card all along, and *einen Termin
ausmachen*.

**The reader reads more German right** (`lib/matcher.ts`, with 180 lines of new tests).
All seven misreadings the chapters wrote around (BACKLOG, the course's item 4) now read
right. A particle is consumed by its verb (*Sie stellt das Problem dar* is *darstellen*,
with no stray *dar*). A reflexive phrase card matches (*Ein Trend zeichnet sich ab*).
After *haben* a participle is the verb (*Er hat sich verletzt*). A pattern card's
zu-infinitive is found (*zurückzuführen*). *jemanden* and *niemandem* reach their
pronouns. *Stand*, *weg* and *recht* have cards. A chapter's declared names win over
cards: *Faust* the play is a name and *eine Faust* is the fist, and the name lists stopped
hiding real words (*Mama*, *Oma*, *England* …). Two found on the way:
- **Possessive *meine***. At HEAD all 329 possessive *meine* and *meinen* in the golden
  file read as the verb *meinen*, so *Meine Mutter* linked to "to mean". Now 327 read
  *mein*, and the two left are real verbs. A comma ends the possessive reading (*Andere
  meinen, Leerverkäufe …* stays the verb).
- **A verb form between a determiner and a noun yields to the adjective**, and a
  vowel-final word takes no linking *-s*: *Zum Lachs* had read *lachen* through a made-up
  *lachs*.

**The serial, read as one story.** The Head of German's seat read A2 to C2 as its
continuity editor (BACKLOG, the course's item 2) and fixed what no test can see. The
examiner at Maya's C2 defence was a Herr Lorenz, Jonas's surname since B1; he is Herr
Brehm. A C1 chart kept the staff at twelve after B2's hire made fourteen. Maya's weekly
C1 meeting fell on the Friday her contract makes a paid study day; it is Thursday. And a
pharmacist refused to sell to a chain, which German law does not allow to exist; he
will not sell to a colleague who would make it one more branch. `stories.test.ts` holds
every chapter to its level as before, and the regenerated index has 66 chapters, 1,616
uses and 68 films. A fluent human reader is still wanted (BACKLOG).

**A film asks about a false friend before it explains it.** The trap beat
(`FilmPlayer.tsx`, `trapOptions` in `lib/falseFriends.ts`) holds the film on three
meanings: the real one, the look-alike's, and another trap's. After the pick it strikes
the look-alike through. On an SE a guess beat opened with an option under the footer,
and after the pick its reveal opened under *Weiter*. The options, then the reveal, now
scroll into view, and `Layer`'s `scroll-padding` names the footer, so they land clear of
it.

**Konnektoren** (Themen, `#/words/konnektoren`). 66 connectors in four groups, sorted by
what each does to the verb: send it to the end (*weil*), take first place so it follows
(*deshalb*), leave the order alone (*und*), or come in two parts (*weder … noch*). Each
group shows its effect in one sentence. Hand-sorted by the German school;
`connectors.test.ts` holds every term to a card. *Study these* opens an ordinary Üben
session over the set's cards, and nothing on the page grades.

**Jetzt names the day, and speaks a region's German.** *Heute ist Nikolaus.* *Morgen ist
der Tag der Deutschen Einheit.* There are 23 named days in 2026, Easter computed
(`ostersonntag`), each name a card (`jetzt.test.ts`). With every calendar line forced
into the slot at 375×550, the worst left 16px to spare. The worst real hour, day and line
together came to −1px, under a pixel, and the slot reports no overflow. A learner who picks a region in
Settings also gets *viertel drei*, *Jänner* and the region's hello, beside the standard
and never instead of it (VISION, *Regional German beside the standard*;
`lexi.region.v1`, carried in the backup).

**Wortbau** gained 23 rows (94 in all), each held to its cards by `wortbau.test.ts`. *Das
Werk* now reads "work" in *Werkzeug* and *Handwerk*.

**Two tones** (VISION, *Two tones*; `lib/sound.ts`, five tests). When an answer is checked,
a right one sounds a nib's tick and a small bell, and a wrong one two soft falling notes.
Both are synthesized from oscillators. Rendered offline they peak at −6.1 dBFS and last
about 0.53 s and 0.32 s. They are on by default, with one switch in Settings, *Sounds*
(`lexi.chime.v1`, carried in the backup). Safari reports `interrupted` after the app has
been in the background, so the context resumes from any state that is not running.

**The reload waits for the new shell** (BACKLOG, the course's item 6, its last part). On
production the first launch after `001f968` reloaded onto the old shell, because the
worker had not stored the new one yet. `shellReady` in `lib/build.ts` now holds the
one-shot reload until the cached `index.html` carries the sha `version.json` reports,
within the boot window. If it is not there in time, nothing reloads (`shell-pending`) and
the next launch opens the new build. `build.test.ts` has 26 tests.

**The phone pass.** On the iPhone 17 Pro at an accessibility text size, and on a new
"Lexi SE" simulator (375×667):
- Kurs: the level title (*Selbstständig…*) ran off the edge and now hyphenates
  (`lang="de"`, `hyphens-auto`). *Weiter: Be…* hid the unit's name and now wraps, and so
  do a unit's part lines. A chapter's dialogue kept its speaker column and set German
  one word to a line. Under 18rem the speaker now stacks above the line, through a
  container query, so the default size is untouched.
- Settings: the device readout crushed each label to a word a line and printed
  *Listening* over *Device ready*. The row now wraps.
- Jetzt: *Es ist Montagnachmittag.* ran off the phone and now hyphenates. The welcome's
  *Guten Abend* was clipped and now caps at 60px. At the default size it is still 52px.
- The session recap was 547px wide on a 402px phone. `Button`'s side padding and gap
  are now capped in px, the card takes `min-w-0`, and it fits at 28, 33 and 40px roots
  with the default unchanged.
- *Back to Kurs* after a unit's session returns from mid-session and from the recap.
- On the SE the feed and Jetzt fit, and the film's guess beats are fixed (above).
  Wortbau, measured in the pane at the SE's 375×550, fits in both states.

**Checks.** `npm run typecheck` is clean, and 3,257 tests in 121 files pass. The entry
chunk is 281.4 KB gzipped, against a 285 KB ceiling, up 6.2 KB on `001f968` (Jetzt, the
reader, Wortbau, the tones, Konnektoren). The first pre-flight failed on it at 317.6 KB:
Konnektoren took `cardByTerm` from `data/course.ts`, which pulled the course's index
into the entry. The lookup now lives in `data/byTerm.ts`, and `course.ts` re-exports
it.

**Found on the way** (LESSONS). `apply-authored` wrote `die —`. A catch around a loop
body hid a ReferenceError. A golden file had recorded *meine* as the verb, and every
re-record had carried it forward. A chapter test reads the words, not the story. A
padding in rem overflowed a grid item. Truncation passed for fitting. A reveal opened
under the footer. A diff's added lines nearly put 25 Wortbau rows in this entry. And
an import from a lazy chunk's module brought the course into the entry.

---

### 2026-11-30 · The build stamp moves into the shell: a deploy that changes no code renames nothing

**Live as `001f968`** (2026-11-30, built 13:05:28Z), pushed to `main` on the owner's
word after the pre-flight passed on a git clone of that commit (3,110 tests). It was the
first deploy the new worker adopted, and the browser pane's production profile shows
the fix at work: the refresh fetched the new entry and the renamed `Kurs`, and the six
chapter files and the films kept the copies cached at 12:37, before the deploy. The
one-shot reload ran before the new shell was stored, so that launch stayed on the old
build and the next one opened the new. That race is older than this change (BACKLOG).
Built on the owner's word as the last open part of BACKLOG, *The course as a place to
stay*, item 6.

**The board, convened** (BOARD.md). Standard: the Site Reliability Lead for `version.json`
and the budget, the Lead Engineer and QA Lead for `lib/build.ts` and its three readers,
and the Security Officer, because the CSP pins `index.html`'s inline script by its hash.
People & Development first for the mistake caught on the way (below).

**What was wrong.** `__BUILD_SHA__` and `__BUILD_TIME__` were `define`s compiled into the
entry, so every build renamed the entry and the 14 chunks that import it. A deploy that
changed no code cost every learner the 275.2 KB entry, and the worker a refresh of the
renamed files they held: 65.7 KB more for a learner who had opened Kurs.

**What it does now.** `vite.config.ts` writes the commit and the build time into
`index.html` as `<meta name="lexi-build">` and `<meta name="lexi-built-at">`, and
`lib/build.ts` reads them from the page (`stampFrom`). The shell is fetched on every
deploy anyway, and since the bundle can now be shared by several builds, it is the shell
that knows which build it is. Under Node there is no page, and the stamp says `dev` as
before. The CSP's pinned inline script is untouched.

**Measured.** Two builds that differ only in their sha share all 32 assets byte for byte.
In the whole 79 MB `dist`, the only differences are the two tags in `index.html` and
`version.json`. The live worker across them keeps every file for every learner, fetches
no asset, and the deploy costs the shell, 4.6 KB gzipped. Then in the browser pane, on a
local server switched from one build to the other, with the course cached: the app ran
the cached shell, saw `version.json` move, and reloaded once onto the new shell. The
server saw no request under `/assets/`, and all 8 course files stayed. The deploy that
ships this changes the entry, so it costs what a code deploy costs, once: 275.2 KB, and
65.7 KB more for a learner who opened Kurs, with the course kept.

**Guarded.** `scripts/budget.ts` fails if `index.html` does not carry the stamp that
`version.json` reports, or if the build time or the sha, as a quoted literal, turns up
in any chunk. Run against a build of the code before this change, it fails on both
counts.

**Found on the way.** Navigating the pane to the URL it already showed is not a reload,
and the first reading after the staged deploy described code that never ran (LESSONS,
*A navigate to the URL you are on is not a reload*).

**Tests.** `build.test.ts` gains three, for `stampFrom`.

**Not covered.** The offline pack still compares the sha (`OfflinePack.tsx`), so after
any deploy, docs included, it says a downloaded pack is from an earlier version. A
refresh then mostly revalidates what is held.

### 2026-11-30 · The course survives a deploy: the worker fetches what the learner held, renamed

**Live as `d03b6a3`** (2026-11-30, built 12:36:20Z), pushed to `main` on the owner's word
after the `lexi-deploy` pre-flight ran CI's checks on a git clone of that commit (3,107
tests); GitHub CI passed on it too. On production in the pane, the live `sw.js` is
byte-identical to the commit's, the new worker is active, and Kurs A1 opened with its
chapters cached under the new build. The old build ran once more first, its lazy
`SearchSheet` chunk 404'd, and the one-shot reload brought up the new one. Built on the
owner's word as the second fix of BACKLOG, *The course as a place to stay*, item 6.

**The board, convened** (BOARD.md). Standard: `public/sw.js` is the Site Reliability
Lead's, and its tests the Lead Engineer's and QA Lead's. People & Development first for
the mistake caught on the way (below).

**What was wrong.** The build stamp is compiled into the entry, so a deploy renames the
entry and every chunk that imports it: 15 of 32 files on two builds that differ only in
their sha, `Kurs` and `Exam` among them. The worker kept what it could reach through
copies it held, and no cache holds the new `Kurs` chunk when its shell lands, so every
chapter and film behind it was deleted. A learner online for a deploy and offline after
it could not open the course, and Exam's practice papers went the same way.

**What the worker does now.** When a new shell lands, a file it names that the cache
lacks is fetched if the learner held a file of the same name stem that the build no
longer names. The new `Kurs` replaces the old, is read, and keeps the chapters it names,
and a chapter that changed is fetched too. Each stem keeps as many copies as it had, so
the new entry fills the old entry's place and a lazy chunk the learner never opened is
not fetched on its account. Where one old file meets two new ones, nothing is guessed.
An adopt that could not fetch what it went for deletes nothing.

**Measured on three real builds** (two that differ only in their sha, and a third with
one chapter changed), gzipped, beyond the 275.2 KB entry every learner fetches at every
deploy:

| The learner had | Fetched by the refresh | Course files kept |
|---|---|---|
| never opened Kurs | nothing | — |
| opened Kurs | 6 files, 65.7 KB (7, 80.1 KB with the chapter changed) | 8 of 8 (0 before) |
| opened everything | 14 files, 121.4 KB (15, 135.9 KB) | 8 of 8 (0 before) |

Then in the browser pane, on a local server switched from one build to the other: the
learner opened Kurs, the deploy landed while they read the feed, the server was
stopped, and a cold reload opened the A1 page and Kapitel 1 from the cache.

**Found on the way: a request that 404'd on every adopt.** The paper grain is an SVG
in a data URI, and its own `filter='url(%23n)'` was read as a file in `assets/`,
fetched, and ignored. Under the new rule it would have stopped the worker pruning for
good. The fixtures had no data URI, and only the two-build run caught it. `assetRefs`
now takes a hashed name only (LESSONS, *A failure that was always ignored is already
happening*).

**Tests.** `sw.test.ts` has 30: four new ones on a fixture whose naming chunk is
renamed, and the fixture stylesheet now carries the grain. Each new test fails against
the old worker or a mutant of the new one (a stem that fetches every match, a prune
that runs anyway, `assetRefs` without the hashed-name test).

**Not covered.** The deploy that ships this is adopted by the outgoing worker, which can
evict the course one last time. And the sha still sits in the entry, so a deploy that
changes no code still costs every learner the entry and the refresh (BACKLOG item 6).

### 2026-11-28 · The course becomes a place to stay: every card, one serial, five parts a unit, and C1's three routes

**Live as `9212ebe`** (2026-11-29), pushed to `main` on the owner's word after the
`lexi-deploy` pre-flight ran CI's checks on a clean copy of that exact commit. Checked
on production in the pane and on the iPhone simulator: the A1 level page, a unit page
and Kapitel 1.

**The board, convened** (BOARD.md). A Standard action across the course, with VISION
edits the owner's request allowed in advance ("you have the freedom to rewrite any and
every .md file"). Seats: the Principal and the six link governors, for a room that
gained chapters, writing and tests. The Head of Curriculum, Film Director and Head of
German (veto) took the course and its 14 new films. The Learning Scientist (veto)
checked that only the lessons write FSRS. The Assessment Lead took the unit test,
which is Prüfung's quiz and never writes FSRS. The Corpus Engineer took the matcher
fixes. The Librarian and Legal & Licensing (veto) took the serial, which is written
for Lexi, and the exams the C1 page names, with no affiliation claimed. The Registrar
(veto), Lead Engineer and Safeguarding & DPO took the one new key, `lexi.kurs.v1`, which
is in the backup. The Creative Director, Product Designer (veto), Inclusion Lead and
Lesson Study Lead looked at it on the simulator. The Site Reliability Lead took the
service worker, and the UX Writer, Clerk, QA Lead and People & Development also sat.
No corpus file changed and no learner row was touched.

**Every card is taught** (`unitCards`, `data/course.test.ts`). Each of the 11,582
cards has exactly one home unit at its own level and one lesson in it. Until now a
unit taught about 24 cards, and the course reached 1,220. A card goes to the unit that
names it (its terms, its film, its chapter), else to the unit that lists its sector,
else to the unit that claims the sector's theme (`data/themes.ts`). A building block
with no situation (*machen*, *trotzdem*) goes where the serial first uses it, and the
rest are dealt across the level, commonest first. A unit's cards are cut into lessons
of at most twelve: 1,354 lessons in all.

**Five parts a unit, one for each strand.** A unit was a film and *Learn the words*.
It is now a **film**, a **chapter**, its **lessons**, a **writing task** and a
**test**: Nation's four strands (language-focused study, meaning-focused input and
output, fluency) and a check. The unit page (`views/kurs/UnitPage.tsx`, at
`#/kurs/<level>/<unit>`) lists the parts. Its one yellow button is the next part for
this learner, and it carries on into the next unit, so a long sitting only has to keep
pressing it. The page gives each unit's time from `unitMinutes`, and by that estimate
the first pass through the course takes about 85 hours: A1 10, A2 13, B1 19, B2 15,
C1 22, C2 5. Only the lessons write FSRS. Having read a chapter is a mark in
`lexi.kurs.v1`. The writing goes to the journal as `kurs:<unit>`, beside what a learner
wrote back to articles; with a tutor key it can be corrected, and it is never scored.
The test is fifteen questions from Prüfung's quiz (meaning both ways, gender, a word in
context), and its best run is kept in `lexi.quiz.v1`.

**One serial, 66 chapters** (`src/data/stories/`, `views/kurs/StoryLayer.tsx`). Maya
Collins from Manchester arrives in Leipzig for a German course (*Hallo, ich bin Maya*),
and the chapters follow her to C2. At C1 she runs the Leipzig office and studies
part-time, and at C2 she becomes a German citizen. The last line answers the first.
There are 17,377 words of German in real genres: dialogues, messages, e-mails, a diary,
a contract, minutes, a seminar paper, an obituary. Every line has its English
behind a toggle. Tapping a word opens its card or its dictionary entry, through the
renderer the news layer uses (`components/reader/Tokens.tsx`, split out of
`ArticleLayer`). `stories.test.ts` holds every chapter to `check.ts`, which reads it
with the reader's matcher:
- at least 90% of the words at or below the level, and 75% taught by then;
- at most six from above the level and three outside the corpus, where a word inside a
  taught idiom is that idiom;
- eight or more cards it teaches;
- a length that fits a sitting;
- declared names, and a translation for every line;
- a writing task with three phrases and four card words.

`node scripts/probe/stories.ts <unit>` prints the report a writer works from. No German
reader has read the chapters yet (BACKLOG).

**C1: three routes, six units each, one line.** Kern, Beruf and Hochschule had four
units each. The work route was the vague one: COURSE.md named the university's exams
and called the work route "telc C1, the workplace", and the C1 page named no route.
Each route now has six units, always in turn, and the page names each one and the exams
that test that German. The Kern is the Goethe-Zertifikat C1, Beruf is telc Deutsch C1
Beruf, and Hochschule is telc C1 Hochschule, DSH and TestDaF. Beruf gained *Projekte und
Teams* (deadlines, and the office's English with its articles) and *Recht und Verträge*
(contracts and liability). Hochschule gained *Geschichte und Kultur* and *Natur und
Umwelt*, and the Kern gained *Politik und Gesellschaft* and *Körper und Seele*. In the
serial the two routes are two halves of Maya's week. The ruling against a switch
stands.

**Fourteen new films, so every unit has one** (66, and 68 with the preludes):
- A1: *du oder Sie* and *Nehmen Sie …*
- A2: *billiger, am billigsten* and *Wo? Wohin?*
- B1: *als oder wenn* and *war, hatte, ging*
- B2: *wegen, trotz, während* and *je … desto*
- Kern: *Er soll, sie will* and *Ärger, Wut, Zorn*
- Beruf: *das Meeting, die Deadline* and *verstoßen gegen*
- Hochschule: *Die 1989 gefallene Mauer* and *lässt sich, ist zu, -bar*

Each holds to `films.test.ts`. A1, A2, B1 and B2 grew from eight units to ten, and C1
from twelve to eighteen.

**The reader reads better.** Writing chapters found misreadings that every learner's
taps had been getting wrong. Each has a LESSONS entry and a test in `matcher.test.ts`:
- A colon between digits (*10:30*) is not a clause boundary. «Er kommt um 10:30 Uhr …
  an» was *umkommen*, to die.
- Mid-sentence, the capital decides the class. *Ich war gerade beim Arzt* was *die
  Gerade*, and *Vielen Dank* was the preposition: 250 tokens across 249 example
  sentences, all wrong before.
- *wegen + G* heads the bare *wegen*, and a determiner never reaches across a
  preposition. *wegen der Inflation* was *der Weg*: 113 tokens.
- An adjective in -er or -el drops its e (*teure*, *dunkle*), and the superlative's
  *-est-* is read (*die bekannteste*).
- A declared name that resolves only as a compound is a name. *Hoffmann* had been
  *Mann*.

The authoring gate reads examples with the same matcher, so one of its refusals now
gives a different reason. The verdict stands (LESSONS, *A reading fix moves the gate's
reasons*).

**Inside the budget, and offline.** With the chapters inline, the Kurs chunk failed its
64 KB budget. The course is now drawn from a generated index, `data/course-index.ts`
(`node scripts/course-index.ts --write`). It holds which cards each chapter uses, each
chapter's title, length, teaches and task, and each film's title, length and cards. The
level page, a unit page and Heute's Kurs band never wait on text. The chapters load a
level at a time and the films in one chunk, and the level page fetches them all once it
has drawn. The Kurs chunk is 52.9 KB of 64, the entry 274.7 KB of 285, and the boot set
725.4 KB of 860. The service worker kept only the chunks the entry names, so every
deploy deleted the chapters, which only the Kurs chunk names. It now reads every
cached chunk it keeps for the chunks that chunk names, and `sw.test.ts` fails against
the old worker (LESSONS, *A chunk named by a chunk is out of the worker's sight*).
**Corrected after the deploy: that does not keep them across a real deploy.** The build
sha is compiled into the entry, so a deploy renames the entry and every chunk that
imports it, `Kurs` included, and no cache holds the new `Kurs` chunk when the shell
lands. The chapters are deleted as before and come back on the next online visit to
Kurs. The change shipped as tested because it only ever keeps more. BACKLOG has the
real fix (LESSONS, *A fixture that keeps a name proves nothing about a deploy*).

**Also.** `JetztSlot.tsx` had `npm run lint`'s one error, from the last pass
(`useMemo(timeZone, [])`), and now has none. CI does not run lint.

**Checks.** `npm test`: 119 files and 3,112 tests passed. `typecheck` is clean, `lint`
has 0 errors, `build` succeeds and `budget` passes. `devseed` is 0 in every bundle file,
`corpus:validate` passes and `course-index` is current. On the iPhone simulator, on the
production preview, these were driven: A1 and A2 units, a C1 Beruf unit and its new
film, the C2 finale, chapters, the writing sheet, lazy loading and recovery after a
reload. Not yet driven: the unit page at an accessibility text size, Heute's Kurs band
after the split, and a chapter opened offline after a deploy. The worker's fix is held
by its test only (BACKLOG).

---

### 2026-11-27 · Kurs moves into Üben, Wortbau, the modern world, and a seam for open models

**Deployed** 2026-11-28 by `git push` as `cb02bfe` over `49bd70f`, together with the
Jetzt entry below (`version.json` builtAt 2026-11-28T10:03:06Z). The branch reached `main`
as a fast-forward, so production runs the commit CI tested: 117 files and 3,019 tests
passed, `budget` PASS, `corpus:validate --strict` PASS. The live CSP still has
`media-src 'none'` and no model host in `connect-src`. On the iPhone simulator, a
returning learner's Üben opened on *Heute | Kurs*, and the A1 course loaded under it.

**The board, convened** (BOARD.md). A Standard action with VISION edits, which the owner
allowed in advance. Seats: the Principal and the six link governors. The Learning
Scientist checked the feed veto: Wortbau has no `data-word`, records no guess, and
writes only the bookmark. The Product Designer (veto), Creative Director, Inclusion Lead
and Lesson Study Lead looked at it on the simulator. The Lexicographer (veto), Head of
German and Corpus Engineer took the 44 cards and three gloss fixes. The Head of
Curriculum and Film Director took the course move. The Speech & Listening Teacher,
Safeguarding & DPO (veto) and Legal & Licensing took the engine seam. The UX Writer,
Classroom Teacher, Clerk, Lead Engineer and QA Lead also sat. No learner row or setting
was touched, and no storage key was added. The deploy was convened on its own: Site
Reliability Lead, Principal and the Chair, whose word it was.

**Kurs is part of Üben** (`#/kurs/<level>`, `components/UebenSwitch.tsx`). The course
is structured practice, and Üben is where practice lives, so a unit now sits beside the
day's session: *Heute | Kurs*. Moving between them is a tab, not a step. Themen is for
browsing again. `#/words/kurs/<level>` still lands in the course, as a replaced history
entry, so Back does not return to the page already showing. Üben's empty state and its
recap carry the next unit (`NextInKurs`), Fortschritt links to the learner's level, and
the tab bar lights Üben inside the course. "Browse the lexicon" named nothing in the
app, so it is now *Browse Themen*. `route.test.ts`: 37 pass.

**Wortbau** (`data/wortbau.ts`, `components/WortbauSlot.tsx`). A feed slot at position
8, then every 12. It shows two cards (*die Hand* + *der Schuh*) and their senses as an
equation with a blank (*hand + shoe = ___*), with one button, *Put them together*. On
the tap the halves join, the head's article moves to the front, and the blank fills
(*glove*). A line says what the join did (*An en joins them*, *Wörter is the plural of
Wort*). Chips build a related compound next (*More with Zeug*). **It never grades.** It
has no `data-word`, it records no guess, and its only write is *Save for Üben*.

The 71 compounds are hand-picked. An automatic splitter over 1,105 readings got about 1
in 6 wrong in a sample of 60, and a wrong reading teaches a wrong word.
`data/wortbau.test.ts` checks every row against the shipped cards: the segments spell
the word, each part is a form of its card, each sense is one of that card's own senses,
and the head gives the article. It also limits the slot's store imports to four.

**The modern world, through the gate.** `corpus:domains` has six new domains for late
2026: KI & Technik, Digitaler Alltag, Klima & Energie, Arbeit & Geld, Gesellschaft &
Politik, and Gesundheit & Wohnen.
- `authoring:new` wrote 44 cards (`batches/modern-world-2026-11-27.json`).
- 13 facts with no de.wiktionary page cite Wikidata in `verify-rulings.tsv`.
- Plurals came through `fetch-plurals` and IPA through `compose-ipa`.

The six domains now have 123 of 125 words taught. The whole probe has 209 of 215 taught
(97.2%), 2 lookup-only and 4 absent: *Paketstation*, *Geflüchtete*,
*Meldebescheinigung* and *Termin ausmachen*. The corpus holds 11,692 cards: 11,582
words and 110 grammar.

**Three glosses fixed** (`batches/wortbau-fix-2026-11-27.json`, through `fix-authored`).
- *der Hafen*: "harbour/harbour" is now "harbour, port".
- *das Geschoss*: it led with "projectile" and a sentence about a weapon. It is now
  "floor, storey; projectile", with two sentences about buildings.
- *die Taschenlampe*: now "torch, flashlight".

Landing passed. `ownership` against `49bd70f` counted 44 new cards and 10 forms taken
from an old card. Each was the compound's own sentence leaving its head (*Tempolimit*
from *das Limit*, *Stromanbieter* from *der Anbieter*), so each move is right.

**A seam for open models** (`lib/engines/`, `components/OnThisDevice.tsx`,
`docs/LOCAL-AI.md`). It has five parts:
- three contracts (voice, ears, tutor), none of which can write a card;
- the licence policy as a function: open weights, a permissive runtime, no GPL in the
  bundle, nothing in the cloud;
- a registry of 9 engines, each with a verdict;
- a probe that reads WebGPU, WebAssembly and storage without a prompt or a request;
- a readout in Settings that says what the device could run and that nothing is
  installed.

`engines.test.ts` (13 tests) keeps `installed()` empty and keeps `speechSynthesis` and
`SpeechRecognition` out of `src/`. Lexi stays silent. Reopening *A closed voice* is the
owner's decision, and LOCAL-AI.md sets out the three choices.

**Checks, this session.** Typecheck clean. `npm test`: 117 files, 3,019 tests passed.
Build passed. `budget.ts` PASS: entry 274.1 of 285 KB, CSS 15.4 of 16 KB, boot set
724.7 of 860 KB, pack 403.9 of 480 KB. `corpus:validate --strict` exited 0, and
`devseed` appears in no chunk.

On the iPhone 17 Pro simulator: Wortbau apart and joined (*Jahreszeit*), a related
compound (*Hochzeit*), and a save (goal 0/5 → 1/5). Not driven: the recap's Kurs band,
the Settings readout, and *Back to Kurs* from a unit session.

---

### 2026-11-27 · Jetzt: the feed tells the time, and a saved word lands in Üben

**Deployed** 2026-11-28 as `cb02bfe`, together with the entry above. Built on
`redesign/lexi-3` from `main` at `49bd70f`.

**The board, convened** (BOARD.md). A Standard action that changes VISION, which the
owner allowed in advance: "VISION and DESIGN aren't the bible, if you can justify the
change to them, make it." Seats: the Principal and the six link governors; the Learning
Scientist, whose feed veto was checked (no `data-word`, no exposure, a save only
through the bookmark); the Product Designer (veto), Creative Director, Inclusion Lead
and Lesson Study Lead, on the simulator; the Head of German, for the German, which 251
tests now hold; the Lexicographer (veto), for *lieb*, changed through `fix-authored`;
the UX Writer, Classroom Teacher and Clerk. No learner row or setting was touched, and
no storage key was added.

**Jetzt** (`components/JetztSlot.tsx`, `data/jetzt.ts`; VISION, *The feed knows what
time it is*). This is a feed slot placed once per part of the day, after the word the
learner resumes on. It gives the time as a German says it (*Es ist kurz vor halb
drei.*) with the English and the formal reading (*vierzehn Uhr siebenundzwanzig*). It
gives the day as one compound with its last part's article (*der Freitagnachmittag*,
and at night *die Donnerstagnacht*) and the date with its spoken ordinal (*der
siebenundzwanzigste*). Last come six words for the hour and season, each a card, with
one *Save all 6 for Üben*. While the clock says *halb*, a margin note (`.heft-note`)
says that *halb drei* is 2:30, in place of the date. The words skip what the learner
knows, prefer what is inside their level filter, and break ties by the easier level, so
a cold learner gets *die Tasse* and *der Feierabend* rather than *das Nickerchen*. They
are picked once for the part of the day; the clock keeps time. `data/jetzt.test.ts`
(251 tests) checks the number and ordinal words, each minute of the day (with every
boundary of *kurz nach*, *kurz vor* and *fünf vor halb*), the compounds, the seasons in
both hemispheres, and every term the slot can name against `cards.json`.

**The welcome greets by the clock** (`views/Feed.tsx`). *Guten Morgen*, *Guten Tag*,
*Guten Abend* or, after midnight, *Noch wach?* opens the welcome, with a literal gloss
and the greeting's own card as a chip (*der Tag · day*). One paragraph says what Lexi
is and how the loop works. The three lines rise together over 600ms at different
distances (`.greet-in`). The feed tour is three steps: the swipe, the save, the five
doors.

**A saved word lands in Üben** (`lib/flight.ts`; DESIGN §7, *The save, made visible*).
Saving a feed word, or *Save all* in Jetzt, flies a copy of the highlighted word into
Üben's tab, and the tab dips as it lands. It is transform-only and aria-hidden, it is
removed on landing or by a timer, and it is skipped under reduced motion. Both tab bars
carry `data-nav`, so it finds whichever one is showing.

**How common, said once.** The level line on a word slot adds a frequency band from
Lexi's own ranks (`lib/freq.ts`): *top 100*, *top 500* or *top 2,000*, and nothing
beyond that, where a rank stops meaning much (the argument `freqBand` makes).

***Erledigt*** (`components/SessionRecap.tsx`). A finished session is stamped
*Erledigt* with the date, in place of a green check that entered from `opacity: 0`. The
motion test's exemption for that check is gone (LESSONS, *An exemption in a guard*).

***lieb* is the adjective again** (`voc:A1:lieb`,
`scripts/authoring/batches/lieb-fix-2026-11-27.json`). Both examples were *lieben*
(*Lieb mich!*, *Ich liebe es!*) under the gloss "lovable". The card now reads "kind,
dear", with *Das ist sehr lieb von dir.* and *Viele liebe Grüße an deine Eltern!*
`authoring:fix --dry` replaced 3 and refused 0. Then `corpus:split`, `freq`,
`inflections`, `validate --strict` (PASS) and `ownership` (0 new cards, 0 forms taken).

**Measured at an SE** (DESIGN §12·4). In the pane at 375×550, word slots ran 0px over
their box, Jetzt 140px and the welcome 23px. Now a short screen gives the slots back
their spacing and takes four words in Jetzt instead of six. The *halb* note takes the
date's place on every screen, since at 375×701 it ran 21px over. Kickers are `block`.
The least spare room is now 12px at 375×550 and 24px at 375×701, across seven times of
day. On the iPhone 17 Pro simulator: the welcome, the tour, a save landing in Üben,
Jetzt before and after *Save all*, Üben opening on the saved words, and the stamp.

**Checks, this session.** Typecheck clean. `npm test`: 115 files, 2,887 tests passed.
Build passed. `budget.ts` PASS: entry 269.1 of 285 KB, CSS 15.3 of 16 KB, boot set
717.6 of 860 KB, pack 402.0 of 480 KB. `devseed` appears in no chunk.

---

### 2026-11-26 · Second pass: marks that tell the truth, the goose in the Heft, and pictures of the app as it is

**Deployed** 2026-11-26 by `git push` as `23c4ce0` over `1e40fd3`, together with the entry
below (`version.json` builtAt 2026-11-26T17:45:15Z). The branch reached `main` as a
fast-forward, so production runs the commit CI tested. On the live build, the CSP carries
the new script hash and `media-src 'none'`. A returning visitor's first boot came from the old
service worker's shell, asked once for the retired `data/audio.json` (404), saw the
build had moved and reloaded into `23c4ce0`. On the iPhone simulator a returning
learner's progress came through, with five doors and the A1 paper in Prüfung.

**The board, convened** (BOARD.md). Seats: Creative Director, Illustrator, Product
Designer, UX Writer, Inclusion Lead, Assessment Lead, Head of German, Registrar,
Admissions & Marketing, QA Lead, Lead Engineer. No VISION change, and no learner row
touched. The deploy was convened on its own: Site Reliability Lead, Principal and the
Chair, whose word it was.

**Self-marking can no longer mark for you** (`views/exam/Writing.tsx`, `Speaking.tsx`,
`SelfAssess.tsx`). One tap on a criterion used to commit B for every criterion the
learner had not touched, and a *Bewertung eintragen* button committed B, B, B outright.
A default had become a grade. Both panels now keep a draft and write a mark only when
every criterion has one. Kriterium IV's extra points open only after I to III are
graded. The writing chip shows the mark on the paper's own scale (`writingOnScheme`:
telc's 45-point grid, scaled to the 25 points Goethe A1 gives Schreiben), and a Goethe
paper says the grid is telc's. Labels follow the board: *Ihr Brief* and *Musterbriefe*
on telc, *Ihr Text* and *Mustertexte* on Goethe. A ticked Leitpunkt, a picked band and
a picked answer fill in Königsblau, the learner's own ink, and a finished part is
outlined in it. Green stays for *right*. The hints lost their asterisks, and criterion
I's figures are shown only on a paper with four Leitpunkte, which is the paper telc's
grid was written for.

**A floor is not a verdict** (`lib/exam.ts`, `views/exam/Results.tsx`,
`views/Exam.tsx`, `lib/exam-store.ts`). With Sprechen unmarked, the result read *nicht
bestanden* in red over a red 0/25 bar, and that fail was frozen into the paper's
history and its cover stamp. `scoreExam` now names what is still unmarked
(`Result.unmarked`). The results say which part, and that the total is a floor. An
unmarked part shows *noch nicht bewertet* and a dash instead of a bar, a half that is
only partly marked says *vorläufig*, and a provisional sitting is stamped in ink, not
red or green, on the cover and in the history (`provisional` on a stored sitting).
Goethe papers name their parts Lesen, Hören, Schreiben and Sprechen, and the C1 paper's
two writing tasks are told apart. `fmtPoints` replaced three copies of one formatter,
and a test holds `unmarked` to its three cases.

**The study card speaks in ink** (`views/Review.tsx`, `components/ui/Kicker.tsx`). The
answer face is outlined and labelled in Königsblau, not green: green is a verdict, and
turning a card over is not one. A new card's meaning is in plain ink, the front names
its part of speech and level, and the tour step says *Undo and skip*.

**Numbers that agree with their neighbours.** Fortschritt's percentage was words *seen*
over the level, beside a count of words *known*, so an A1 learner read "98 of 1,256 ·
9%" above a strip that said 8%. It is now known over count. Stats says *known · seen ·
due now*. The forecast inks today instead of its last bar, and today is *heute* beside
the German weekdays.

**German is never handed to a page translator.** Every `lang="de"` element carries
`translate="no"`: a codemod over 31 components, the dynamic sites in the drills, the
quiz, `Layer` and `WhyThisCard`, and the word and about pages. A translator that turns
*der Tisch* into *the table* turns every drill into its own answer.
`design-rules.test.ts` refuses a German element without it.

**Gans wears the Heft** (`scripts/pages/gans.ts`, `design/mascot/`). Her wing is the
*die* highlighter, because she is *die Gans*, and her sheets sit on paper. The about
page's alt text says so. This closes BACKLOG *Das Heft, Prüfung and silence*, item 4.

**The share images are set in the app's type** (`scripts/marketing/raster.ts`,
`og-image.ts`, `og-gans.ts`). CoreSVG set them in whatever the Mac had installed
(Iowan Old Style, Helvetica). Headless Chrome now renders them from HTML with the
app's own woff2 files inlined, so they are Bricolage Grotesque and IBM Plex Mono on
paper, with the yellow highlighter. `og.jpg` is 211 KB and `og-gans.jpg` 119 KB, both
1200×630.

**The install screenshots show the app as it is** (`npm run screens`). The three in
the manifest dated from 2026-10-12 and still showed the card box, a speaker button and
Hören's headphones. `scripts/marketing/screens.ts` now takes them over the DevTools
protocol from a seeded dev server (persona `b1`, 360×649 at 2×): the feed, search, the
sky and, new, the exam room.

**The sky draws its unlit words in pencil** (`components/skyPaint.ts`). They were the
line colour, which vanishes on paper. `devseed`'s word pool now interleaves the
frequency bands, top band first, as its comment always said. It concatenated them, so
a B1 persona's sky was dark at the centre.

**Smaller.** Text fields drew two focus lines, because the unlayered global ring beats
Tailwind's layered `outline-none` and `focus:border-accent` added a second. They now
draw one 2px line in ink. The writing sheet's red margin never showed: the sheet sat on
`bg-card`, whose `soft-light` blend erased the margin, and in dark mode `bg-card`
replaced the lines altogether. *Sag es* had left a door in Themen that nothing opened,
and two comments describing sound. The welcome lists the three doors a new learner
uses and promises IPA, not sound. The A1 prelude no longer says "tap one to hear", and
the link preview promises the exam room instead of walk mode. Blind spots ink each
article in its highlighter. Search says *Lexi teaches · the top 40*.

**Measured this session.** Entry 263.6 KB of 285, CSS 15.1 of 16, the Exam chunk 25.0 KB
and telc B1 37.3 KB of 64, the boot set 711.9 of 860 KB. `npm test`: 2,625 passed in 114
files. Typecheck clean, lint 0 errors and no new warnings in the files this pass
touched, devseed absent from the bundle. Driven on the iPhone 17 Pro simulator: a whole
Goethe A1 sitting to its results, with Schreiben self-marked and Sprechen left
unmarked.

**Left open.** BACKLOG, *Das Heft, Prüfung and silence*.

### 2026-11-26 · Das Heft, the exam room returns, and Lexi goes silent

**Where it is.** Live since 2026-11-26 in `23c4ce0` (the entry above). The app as it
was is the tag `classic-2026-11-26`.

**The board, convened** (BOARD.md). Seats: Creative Director, Product Designer,
Assessment Lead, Head of German, Legal & Licensing, Speech & Listening Teacher,
Safeguarding & DPO, Registrar, QA Lead, Lead Engineer. The owner's message approved the
two VISION changes (the exam room, and silence). It did not approve a deploy, so none
was made.

**The look: das Heft.** The card box (cream, charcoal, a teal tab) was a look, not a
place. The Heft is an exercise book, the one object every language learner already
owns, and every colour in it has one job:
- paper for the ground and Königsblau ink for the accent;
- one yellow highlighter for the one primary thing on a screen;
- the article highlighters behind *der · die · das*;
- red pen for a correction;
- squared paper (`.karo`) in the exam room, ruled paper with a red margin (`.lined`)
  for writing, and a stamp for a result.

The display face moved from Fraunces to Bricolage Grotesque (700 for a headword, 800
for display), and data stays in IBM Plex Mono. `lib/fit.ts` was re-measured for the new
face with `scripts/probe/headword-fit.js`. Its estimate is within +3.0% / −5.8% across
24–60px, so `MARGIN` is 1.031. The contrast of every token pair is in DESIGN §1, and
the lowest is 5.56:1 (*die* on paper). The icon, manifest, boot screen, runtime
theme-color, word pages, about page and legal page moved with it. The goose did not
(BACKLOG).

**The exam room returns as Prüfung, the fifth door** (`views/Exam.tsx`, `lib/exam.ts`,
`lib/quiz.ts`). Every level has four short tests generated from its cards: *Gemischt*
(12 items), *Wortschatz* (10), *Der, die, das* (12) and *Im Kontext* (10). A wrong
answer explains itself, and the missed items can be practised in Üben or saved. Every
level also has one practice paper in the telc or Goethe format, written for Lexi, plus a
Sprechen sheet. The room never writes FSRS, never ranks work by an exam date, and never
answers *am I ready*. It is not affiliated with telc or the Goethe-Institut, and no
Modellsatz text is copied in. The two new storage keys (`lexi.exam.v1`,
`lexi.quiz.v1`) are in `SETTING_KEYS`, so a backup carries them.

**Lexi is silent.** TTS, the HD voice, Hören, walk mode, *Sag es*, speech recognition,
the clip pipeline, `audio.json` and the about page's goose honk are gone. The CSP now
says `media-src 'none'`. Every voice Lexi could ship was a closed model or the device's
own synthesis, so it waits for an open-source German voice (VISION, refusal *A closed
voice*). The papers are sat without Hören and scored on what was sat (`SILENT`,
`sittable`, `sittableBlocks`), and a result says so. No learner row was deleted.

Each paper as sat, against the original (a probe over `src/data/exams/`, run this
session):

| Paper | Items | Points | Minutes | Writing clock |
| --- | --- | --- | --- | --- |
| Goethe A1 | 15 of 30 | 75 of 100 | 60 of 80 | Lesen und Schreiben, 45 |
| Goethe A2 | 20 of 40 | 75 of 100 | 75 of 105 | Schreiben, 30 |
| telc B1 | 40 of 60 | 225 of 300 | 120 of 150 | Schriftlicher Ausdruck, 30 |
| Goethe B2 | 20 of 40 | 75 of 100 | 155 of 195 | Schreiben, 50 |
| Goethe C1 | 30 of 50 | 75 of 100 | 165 of 205 | Schreiben, 65 |
| Goethe C2 | 20 of 40 | 75 of 100 | 175 of 210 | Schreiben, 60 |

**Fixed on the way** (each has a LESSONS entry): a level colour built at runtime that
Tailwind never emitted (the B1 cover and the feed's level label printed black); a cloze
that blanked substrings; gender options that moved on every item; a best score compared
across different maxima; telc B1's copy and 30-minute writing clock on Goethe papers.

**Found on the phone** (iPhone 17 Pro simulator, persona `b1`, light and dark). The first
generated question asked what *Nigeria* means and offered "Nigeria" among three verbs
and phrases. The quiz now skips words spelled the same in both languages, draws wrong
answers from the same part of speech, and never offers a synonym or a same-gloss card
as a wrong answer. Its build loop also stopped early only when all four kinds were
asked, so a vocabulary test built an item from every card in the band. Over 600
generated quizzes (six levels, four kinds, 25 seeds) a quiz now takes 2.3 ms on
average; the same sweep had not finished in 300 s. Picking the longest, shortest or
wordiest option scores 21.7%, 18.7% and 6.9% against 25% chance. The sweep is now a
test, and it fails with the old code. Also fixed there: the paper's running head cut
its title to "telc Deutsch B1 · Ü…", a part's subtitle was set in mono capitals, and
all nine topic emblems on Themen wore the yellow highlighter (now paper discs with
Königsblau line on a coral pad).

**Measured this session.** Entry 263.3 KB of 285, CSS 15.0 of 16, the Exam chunk 24.7 KB
and the largest paper (telc B1) 37.3 KB of 64, the boot set 711.5 of 860 KB. `npm test`:
2,549 passed in 114 files. Typecheck clean, lint 0 errors, devseed absent from the bundle.

**Left open.** BACKLOG, *Das Heft, Prüfung and silence*.

### 2026-11-23 · The boot file loses 75 KB: the cards, packed by position

**What shipped.** The app now boots from `data/cards.pack.json`. It holds the same rows
as `cards.json`, stored as one key list plus positional rows instead of an array of
objects (`src/data/pack.ts`). The build emits it from `public/data/cards.json`, and the
dev server packs on each request (`vite.config.ts`, `lexi-cards-pack`), so the repo never
holds a second copy that could drift. Measured this session against the previous commit:
the boot file went from 477.3 to 402.0 KB gzipped (ceiling 480), the boot set from 806.6
to 731.6 KB (ceiling 860), and the entry chunk from 283.9 to 284.1 KB. A card costs about
34 bytes in the pack (three random samples of 313 rows), so the room holds roughly 2,300
more cards. No ceiling moved. Closes BACKLOG *Left open by the 2026-11-23
frequency-gap cards*, item 1.

**The board, convened** (BOARD.md). Seats: Corpus Engineer, Lexicographer, Registrar,
Site Reliability Lead, Lead Engineer, QA Lead, Classroom Teacher, Bursar. The backlog
offered two options, and the board took a third:
- *Raise the ceiling.* Site Reliability declined it. The ceilings are ceilings, not
  targets, and the learner would still pay the 75 KB of repeated keys before the first
  word paints.
- *Move a field into `detail/`.* The Classroom Teacher objected. The feed's first screen
  shows the IPA and the gloss, the two heaviest fields, so either would pop in late.
- *Derive ids from `level` + `term`* would save another 40 KB. The Registrar vetoed it.
  It works on today's data (the 110 `gram:` ids are the only exceptions), but an id is
  the key every FSRS schedule hangs on, and a derivation that ever disagreed would
  re-point a schedule without a sound. That is tie-break 1.
- *Pack by position.* No field moves, no id changes, and the learner sees nothing.
  Taken.

**Why a new URL instead of a new shape at the old one.** The service worker serves
`/data/` stale-while-revalidate, so on the launch after a deploy a shell can meet a data
file from the other build. An old shell reading packed rows at `cards.json` would fail to
boot. With the pack at its own URL, an old shell never asks for it, `cards.json` keeps
shipping, and `loadCards` falls back to it when the pack is missing or unreadable (the new
shell on a cache that holds only the old file). Both paths were driven on a production
build: with the pack it is the only card file fetched, and with the pack deleted from
`dist` the app boots from `cards.json`. The feed paints either way, with no warning.

**Guards.** `packCards` refuses a row that is missing a key, instead of shipping it as
`null`, and it checks its own round trip, so a lossy pack fails the build.
`src/data/pack.test.ts` holds the shipped `cards.json` to the pack field for field and in
id order. That matters because `freq.json` is by position. `budget.ts` and `costs.ts`
measure the pack, and the worker precaches it in place of `cards.json`. 2,511 tests pass,
and typecheck, lint (0 errors) and budget all pass.

**Deployed** 2026-11-25 by `git push` as 3868fb2 over e4563a3 (`version.json` builtAt
2026-11-25T19:52:47Z). Production serves `cards.pack.json` (11,648 rows) beside
`cards.json`, the worker precaches the pack, and a fresh load of the live app fetches the
pack as its only card file and paints the feed with no warning.

---

### 2026-11-23 · The board: an org chart that is consulted before every action

**What shipped.** `docs/BOARD.md` and `docs/ROLES.md`, written at the owner's direction,
with a pointer from `CLAUDE.md` and from `docs/README.md`. No code changed.

**The board's first finding** (People & Development): `CONTRIBUTING.md` had gone stale.
Its rule 4 named two gates, `caseSafe` and `canTransform`, that left the code with the
drills they guarded. It now names `canAsk`, `recallSafe`, `canConjugate` and
`isTypoFor`. It also said the app opens on a card (it opens on the feed), refused grammar
*teaching* (narrowed on 2026-11-19 to grammar *drills*), and refused any runtime backend
(the optional tutor has one stateless function). All three now match VISION.

**Why.** No session remembers the last one, so each had to rebuild the judgement a
school keeps in its staff. The two panels (2026-09-25 and 2026-10-04) showed that ten
seats, each asking its own question, catch what one generalist misses. The board makes
those seats permanent. It is modelled on what the best-run school systems share: governance
kept apart from management and teaching (England's governance handbook), a core
curriculum with local design (Finland), lesson study (Japan, Shanghai), specialist career
tracks (Singapore), independent inspection, one welfare team (Finland), and shared
services with autonomous schools (multi-academy trusts).

**The decisions inside it.** The line between the trust and its schools *is* the language
boundary. A file owned by a school seat may know German, and a file owned by a trust seat
must not, which turns VISION's multilingual rule into a reporting line. The French and
Spanish schools are vacant until a pair is actually built. Each action is sized as
Routine, Standard or Reserved before anything else, so that fixing a typo does not
convene the whole board. Vetoes are tied to VISION's *Forbids* lines and must restate what
they prevent (LESSONS). A veto that only quotes a rule counts as a concern. The tie-break
order for concerns is derived from VISION's goal sentence and from the 2026-09-25 panel,
which put data loss first unanimously. The order is a proposal for the Chair to ratify.

**Deployed** 2026-11-23 by `git push` as e4563a3 over 9736e8b (`version.json` builtAt
2026-11-23T15:39:32Z).

**Not done on purpose.** VISION's own index of docs (*How the docs serve this*) is not
edited. Amending VISION is a reserved matter under the board it describes, and
`docs/README.md` is the index that people read.

---

### 2026-11-23 · 313 of the most frequent dictionary words become cards

**What shipped.** 313 cards through `authoring:new`, in three batches
(`batches/gaps-2026-11-23-{a,b,c}.json`, 104 + 100 + 109): 166 nouns, 105 verbs, 38
adjectives and 4 adverbs; A2 14 · B1 38 · B2 157 · C1 104. The corpus goes from 11,335
to 11,648 cards. They were picked by hand from the frequency-ranked list of dictionary
entries without a card (`gap-candidates.ts`). The top of that list is mostly subtitle
English, surnames, slurs and colloquialisms, so it is a shortlist, not an answer.
Every fact came from de.wiktionary. Four plurale tantum (*Flitterwochen*,
*Sommerferien*, *Pommes*, *Bauarbeiten*) carry a hand ruling in `verify-rulings.tsv`.
`batches/gaps-plural-2026-11-23.json` sets 24 plurals with the page cited: 16 *nur
Singular*, the four *nur Plural* as the corpus writes *die Eltern*, and four where the
page binds plurals to senses (*der Stab* → die Stäbe for the rod, *der Acker* → die
Äcker for the field, *der Kiefer* → die Kiefer for the jaw, *der Safe* → die Safes).
*der Kiefer* beside *die Kiefer* (pine) is ruled as a homograph in `form-rulings.ts`, as
*der/die Band* is. `ownership` moved 167 tokens to the new cards. 36 came from older
cards, each read: compounds now resolve to themselves (*Wahlkreis*, not *Kreis*), and
split verbs to their separable card (*rief … hervor*).

**The conjugator, fixed on the way.** `corpus:conjugate-check` failed on 8 of the new
verbs. *heim-*, *preis-*, *bereit-*, *bevor-* and *gut-* join the split-only separable
prefixes, which ends **heimkommte**, **gepreisgebt**, **bereithaltete**,
**bevorstehte** and **gegutmacht**. *kneifen* (kniff, gekniffen), *interviewen*
(interviewt) and *aufhängen* (hängte auf, the transitive *hang up*) get table rows. It
also fixed an older card: *bereitstellen* had been drilled as «ich bereitstelle» and
now gives *stelle bereit*. The golden recording was re-recorded for that one line.

**Held back.** *ausarbeiten* and *gutmachen* passed the gate, then took other cards'
sentences: «von zu Hause aus» and «mach's gut». The matcher cannot tell those from a
particle, so both wait for it (BACKLOG). The gate also refused 13 correct examples
because its matcher has no attested forms for a draft (LESSONS, *The gate is stricter
than the app it guards*). The corpus skill's landing order now runs `freq` and
`inflections` before `validate`.

**Budget.** `cards.json` 477.3 of 480 KB, boot set 806.6 of 860, entry 283.9 of 285.
About 65 more cards fit before the ceiling, so the next batch is a decision first.

Deployed as 9736e8b (built 2026-11-23T11:05Z), carrying the two Gans commits below with
it. On production, *kneifen*'s word page and `/about` were checked on the iPhone.

### 2026-11-23 · Gans and her family are cards

**What shipped.** Five cards, through `authoring:new`
(`batches/gans-family-2026-11-23.json`): *die Gans* (A2, Farm), *die Gänsehaut* (B1),
*das Gänseblümchen* (B1), *das Gänsefüßchen* (B2, Language) and *der Ganter* (C1). The
gate took gender, plural and IPA for all five from de.wiktionary and rejected none.
*die Gänsehaut* came through with no plural, which `validate --strict` refuses, so
`batches/gans-family-plural-2026-11-23.json` records it as *nur Singular*, citing the
page's «Nominativ Plural=—» and «{{kPl.}}». The corpus goes from 11,330 to 11,335
cards; `ownership` moved one token to the new cards and took none from an old one.

**Why.** The about page drew these five as dictionary entries in dashed frames, because
that is what they were. The owner asked for them to be cards. The page now draws them
as cards: a solid frame with level, gender, plural and gloss read from the card, each
linked to its word page. The two-layer lesson the dashed frames taught is now a
sentence. Each note's fact is checked at build (the umlaut plural *Gänse*, *trinken ·
drink* as a t–d cognate, and every literal reading's senses), and each check was shown
to fire on a copy with the fact broken.

### 2026-11-23 · Gans, and the about page

**What shipped.** A mascot and a public page, on the theme the owner gave: *language is
always in dialogue with itself*.

- **Gans, a goose** (`design/mascot/README.md`, drawn by `scripts/pages/gans.ts`). German
  quotation marks are *Gänsefüßchen*, "little goose feet", so her footprints are „ “. And
  *goose · Gans* is a cognate pair: English lost the *n* before *s*, as in *tooth · Zahn*.
  She is built from the card box's materials only (white card, charcoal ink, teal wing,
  coral beak and feet), in four poses. She replaces TRAILS' Dackel and keeps its
  refusals. Where she appears inside the app is still VISION 3c.
- **`/about`** (`scripts/pages/about.ts`, written into `dist/` after the build, like the
  word pages). Seven sections, each an English heading answered in German: the sound
  shifts (a machine cycling through `transfer.json`'s rules and pairs), compounds that
  split into their parts, separable verbs drawn as an arc from the verb to its particle,
  false friends that turn over, how Lexi works, and what Gans never does. Press her and
  she honks, a sound synthesised in the browser, then speaks German and then English.
- **Every German word on the page is checked at build.** Compound parts must spell the
  card and use a sense from each part's own gloss. Split sentences must be shipped
  examples. False friends must be in `FALSE_FRIENDS` and be cards. Nasal pairs must be
  cognates in `transfer.json`. The goose family must be dictionary entries. The build
  throws on the first mismatch, and the counts are stamped with `roundedDown`.
  `about.test.ts` adds no inline script, every `wort/` link a page that exists, and
  every marked sound-shift span real.
- **Wiring.** The build script runs `about.ts`, `vercel.json` rewrites `/about`, the
  service worker treats `/about` as a page rather than the shell (`sw.test.ts`), and
  `.vercelignore` uploads the four new script files. `public/og-gans.jpg`
  (`npm run og:gans`) is its link preview. Profile links to it beside the legal notice.

**What it reads.** Nothing a learner owns: no storage, no network, no store. Without
script the page still says everything, with every compound split and every false friend
turned over.

**Checks.** Typecheck, 2,495 tests in 118 files, build (about.html 67.4 KB), `budget.ts`
(entry 283.8 of 285 KB, boot set 793.3 of 860 KB) and the devseed grep pass. On the iPhone
17 Pro simulator: the hero, the honk and bubble, the shift machine as pills, compound
splits, verb arcs and false-friend flips, checked again on the full build. Desktop light
and dark were checked in the browser pane. Not deployed.

### 2026-11-22 · a word link survives a reload; the tour waits for the entry

**What shipped.** Two defects seen on production 76d68ce, both older than it.

- **A word link keeps its hash while its entry is open.** The app used to turn
  `#/w/<id>` into `#/feed` the moment it booted. A returning visitor whose browser
  still held the previous build then lost the word: that build rewrote the hash,
  `reloadIfBuildMoved` reloaded into the new build, and the new build saw the feed.
  Now the hash stays until the entry closes, and only then becomes the feed, in place,
  so Back still leaves rather than reopening the word. A reload of any kind reopens
  the word. The rules live in `hashWrite` (`route.ts`), with five tests. Visitors
  holding 76d68ce or older lose the word once more at the next deploy, because the
  rewrite happens in the build they already have.
- **The welcome tour waits while a layer is open.** A first visit through a word
  link drew the feed's tour over the entry and dimmed the word the visitor came to
  read. `Tour` now reads `useAnyLayerOpen()` from the layer stack and starts once the
  entry closes. It holds for every surface's tour, since none of them explains a
  layer.

**Checks.** Typecheck, 2,484 tests in 117 files, build, `budget.ts` (entry 283.6 of
285 KB, boot set 793.1 of 860 KB) and the devseed grep pass. On the iPhone 17 Pro
simulator, from a fresh origin: the link opens the entry with no tour, *Wort* closes
it to the welcome slot, the tour starts on the first word, and a reload after closing
lands on the feed. In the browser pane, the hash stays `#/w/…` while the entry is open
and a reload reopens it. Deployed as b46b3f5 (built 2026-11-22T13:32Z). On production
the pane's cached 76d68ce lost the word once, as predicted; the next open on b46b3f5
kept `#/w/…` with the entry open.

### 2026-11-21 · the entry laid flat on a wide screen

**What shipped.** At 1280px and wider, the entry the feed opens (ⓘ, ←, or a drag)
takes the empty column to the left of the word instead of covering the whole frame,
so the word and its entry are on screen together. It is the phone's strip,
`[ entry ] [ THE WORD ]`, drawn at full size: the same panel, the same slide from the
same side, and → or *Wort* still closes it. Its width is what the 560px word column
leaves, between 340 and 480px (420 at 1440). Below 1280px nothing changed.

**What did not.** Practice was laid flat on the right as well, and was taken back
before commit: beside the word, the meaning drill could be answered from the gloss,
and the reverse and recall drills ask for the headword the feed shows in the middle.
A drill beside its own answer is not a test, so practice still covers the word. The
rule is written on `Layer`'s `beside`.

**Checks.** Typecheck, 2,479 tests, build, `budget.ts` (entry 283.4 of 285 KB, boot
set 792.9 of 860 KB) pass. Measured in the browser pane at 1440 and 1280 (panel
0–420 and 0–340, word column from 360) and at 1279 (full cover); on the iPhone 17
Pro simulator the entry still covers the word. Deployed as 76d68ce (built 2026-11-21T22:33Z).

### 2026-11-21 · word links open a live entry; seventeen false friends

**A word link opened a frozen entry.** In production 83adc29, every `#/w/<id>` link
opened an entry that would not scroll and whose back button did nothing; only a reload
got out. The link renders the search sheet and the entry inside it in one commit, and
React runs the entry's effects first, so the entry joined the layer stack first and the
invisible sheet landed on top of it, which made the entry `inert`. The stack now places
a layer above the one that holds it (`stackIndex` in `Layer.tsx`, with
`layer-stack.test.ts`); a layer opened later still goes on top. On the iPhone 17 Pro
simulator a word link's entry now scrolls and closes, and search → entry → back still
lands on the results. LESSONS has the entry.

**Seventeen false friends.** The 171 candidates from
`npm run corpus:transfer -- --false-friends` were read by hand, and the 17 textbook
traps went into `lib/falseFriends.ts` (53 entries now): *wollen · will*, *wer · where*,
*hell*, *Brief*, *deutsch · Dutch*, *Taste*, *Rezept · receipt*, *Labor · labour*,
*überall · overall*, *Flur · floor*, *Gang*, *Angel*, *Branche*, *Engagement*,
*Brand*, *Direktion*, *Konfession*. Eight of them had shipped as a transfer line
("related to English *brief*" under *letter*); the curated note replaces the line, and
`transfer.json` has 889 rows now. Nineteen plausible ones are listed in BACKLOG for the
owner; none of those was added.

**Checks.** Typecheck, 2,479 tests in 117 files, build, `budget.ts` (entry 283.3 of
285 KB, up 0.6 with the 17 entries and the stack's context; boot set 792.7 of 860 KB),
`corpus:validate --strict` and the devseed grep all pass. Deployed as 76d68ce (built 2026-11-21T22:33Z); a `#/w/` link on production opens a live entry on the iPhone 17 Pro simulator.

### 2026-11-21 · the C1 prelude: the Latin you already read

**What shipped.** A second prelude film, *Das Latein, das du liest*, before C1's first
unit. It uses a new `suffix` beat: German cards beside the English word their own gloss
holds, one shared Latinate ending marked in both (*Universität · university*), and the
live count of such pairs among the cards. `suffixPairs` in `films/measure.ts` finds
them; nothing in the film is typed but the explanation. Five endings (-tion, -ität,
-ie, -ell, -ieren), a pattern beat for the article (-tion, -ität, -ie are *die*), a
guess (*Kreativität* against *Kreatur* and *Kreation*) and *aktuell* as the trap.

**Why.** The A1 prelude shows the Germanic words English shares. At C1 the shared
words are the Latin and French ones, and their endings carry over almost unchanged.
Naming that turns a wall of long abstract nouns into words the learner can already
half read. It was the C1 companion proposed in LEARNING-WEB.

**Caught on the way.** The first matcher paired *Appell* with *appeal* and *Chemie*
with *chemistry*, and counted *das Musizieren* as an -ieren verb. It now needs a long
shared stem, a near-equal length and, for -ieren, a verb. `films.test.ts` keeps those
three wrong and asserts every term's stress falls on the ending, from its IPA. On the
phone the first layout broke long words mid-word and pushed the count under *Weiter*;
each pair is now one row that wraps whole.

**Checks.** Typecheck, 2,474 tests in 116 files, build, `budget.ts` (entry 282.7 of
285 KB, boot set 792.1 of 860 KB) and `corpus:validate --strict` pass. All ten beats
played on the iPhone 17 Pro simulator with the `a1` seed. Deployed as 76d68ce (built 2026-11-21T22:33Z).

### 2026-11-21 · what an English speaker already owns: the transfer line, a first film, word pages, a release, the keyboard

**What shipped.** The first four proposals of `docs/LEARNING-WEB.md`, and the first
slice of the fifth:

- **The transfer line** (VISION, *The transfer line*). `public/data/transfer.json`,
  written by `npm run corpus:transfer -- --write`, says what 897 cards have to do with
  English. 446 are related to an English word the gloss already shows (*Wasser ·
  water*), 281 were borrowed from English (*das Team*), and 170 are related to one it
  does not show (*klein · clean*). Ten sound patterns hold over 12 or more shipped
  pairs, and each is named with three of its pairs (*German ss, ß is often English t:
  essen · eat*). The line sits on the Üben reveal, the full entry and the word pages,
  never on a card's front, where it would give the answer away. It reaches 21.7% of A1
  cards and 1.7% of C2. `corpus:validate` fails on a row for a card that is gone.
- **The course opens with a prelude film**, *Was du schon kannst* (A1, before unit 1).
  It uses a new `shift` beat: German and English side by side, the changed letters
  marked, and the live count of pairs. A prelude has no unit, so the course is still 52
  units with 52 films. `films.test.ts` holds every shift pair to `transfer.json`.
- **Word links and word pages.** `#/w/<id>` opens a word's entry over the feed, and
  the service worker treats `/wort/` as documents. `npm run build` writes 11,153 static
  pages to `dist/wort/`, each under 2 KB gzipped. They have no script and are
  `noindex` until `LEXI_PUBLIC_ORIGIN` is set. `scripts/pages/published.txt` and
  `redirects.json` mean a published slug never 404s.
- **The corpus as a dataset.** `npm run corpus:release` writes a versioned folder
  (JSON Lines, TSV, the transfer rules, README with counted numbers, NOTICE,
  CITATION.cff, SHA-256 sums). Nothing is published: hosting and a DOI are the owner's.
- **The feed takes a keyboard.** ↑↓ move between words, ← opens the entry, → opens
  practice, B saves, ↵ speaks, and the opposite arrow closes the layer. A legend shows
  on fine pointers until the first key is pressed. The search sheet became its own
  chunk to pay for it.

**Why.** Lexi's learners already know thousands of German words through English and
were never shown which ones. That was the widest gap between Lexi and the best
learning sites, and closing it needed no new kind of fact: every line is a Wiktionary
etymology, gated.

**Caught on the way.** Eleven wrong lines came out of the gate before it shipped,
from *Enkel · ankle* to *Schlager · hit* (LESSONS, Class 3). On the phone, a word
link's entry survived a tab switch because `go()` did not know about it (LESSONS).

**Checks.** Typecheck, 2,469 tests in 116 files, build, `budget.ts` (entry 282.7 of
285 KB, boot set 792.1 of 860 KB) and `corpus:validate --strict` all pass. Driven
on the iPhone 17 Pro simulator with the `a1` seed: the prelude film, the shift beats,
the guess, two word links and the entry's English line.

**Deployed as 83adc29**, not 1934d5e. Vercel's build of 1934d5e failed: `npm run build`
now runs `scripts/pages/build.ts`, and `.vercelignore` drops `scripts/`. Production
stayed on 119c5a6 until 83adc29 re-included the page builder, with a test that reads
the build command and fails on the old ignore file (LESSONS, *CI builds from git*).
Production read 83adc29, built 2026-11-21T18:14:46Z.

### 2026-11-21 · the web is the product: a ruling, and a plan for a page per headword

**What shipped.** No app change. VISION's settled decisions now rule that a native
shell only wraps the web build and never forks it. `docs/PAGES.md` plans a static,
crawlable page per headword, and `npm run pages:measure` (`scripts/pages/measure.ts`)
is the instrument behind its numbers.

**Why.** Every route is a `#/…` fragment, so a search engine can find none of the
cards, and the backlog was drifting toward surfaces only a shell can have. The ruling
records what the web costs today (Hören when the phone locks, reminders, Safari's
eviction) and what it owes, in order: the domain, storage proven on a real iPhone, then
the pages.

**Deployed** 2026-11-21 by `git push` as 119c5a6 over 482f2d5 (`version.json` builtAt
2026-11-21T15:59:32Z). Typecheck, 2,424 tests, build, `budget.ts` and
`corpus:validate --strict` all passed before the push.

### 2026-11-21 · the boot set loses 62 KB: frequency ranks by position

**What shipped.** `freq.json` was an id → rank map, 89.0 KB gzipped and fetched
before first paint. Nearly all of its bytes were the 10,880 card ids, which
`cards.json` already carries in the same boot fetch. It is now the ranks alone, in
`cards.json` order (0 for unranked), with the count and a hash of the id order they
were written against: 26.6 KB gzipped. The boot set goes from 855.5 to 793.4 KB of
its 860 KB ceiling, so the corpus has room to grow again.

- **It could not simply load later.** The feed's first screen is sorted by it
  (`Feed.tsx`), so deferring it would show the first words in corpus order and then
  reshuffle them.
- **A stale file is refused, not misread.** By position, a file written against
  another card order would put every rank on the wrong card. `decodeFreq` checks the
  count and the hash, and on a mismatch the app falls back to corpus order, as it
  already did for a failed fetch. `corpus:validate --strict` and `freq.test.ts` fail
  on the shipped pair before such a file can ship.
- **The old map still decodes,** so a service-worker cache holding the old file
  cannot break a boot of the new app during the deploy, or the reverse.

Checked: all 11,330 positions carry the same rank as the old map. In the browser, the
app primes 10,880 ranks (*sein* 4, *grillen* 8,451) with no warning. 2,422 tests pass;
`validate --strict` PASS; budget PASS.

**Deployed** 2026-11-21 by `git push` as 482f2d5 over 469ef23 (`version.json` builtAt 2026-11-21T12:41:00Z). Production's `cards.json` hashes to the `freq.json` hash (`e086e59d`), and no mismatch warning is logged.

### 2026-11-21 · 21 more verbs show, and are asked, the preposition they take

**What shipped.** Each of these cards had no example using its verb with its
preposition, so the drill could not ask it: *beginnen mit, danken für, glauben an,
halten von, leben von, riechen nach, sich bedanken für/bei, sich erholen von, sterben
an, zählen zu, sich ernähren von, führen zu, sich fürchten vor, investieren in, sich
richten nach/an, sich entschließen zu, sich irren in, sich unterscheiden von, sich
verabreden mit, warnen vor, sich beklagen über*. One example on each was replaced
(`batches/government-examples-2026-11-21.json`, 25 rows), always the weakest one:

- duplicates: *Wie viel / Wieviel hast du investiert?*, *Ich bedanke mich / bedankte
  mich*;
- a fragment: «Die Kunst des Lebens» on *leben*;
- sentences that are not the verb at all: *richten*'s «Richte ihn hin!» and «Richte
  dich auf.» are *hinrichten* and *aufrichten*;
- one that is not German: «Tom ernährt sich veganisch».

Every new example passed the headword gate. `GOVERNMENT` grows from 61 rows to 82, and
`ALSO_TAKES` from 37 lemmas to 48 (*leben in/mit/für/bei/auf*, *halten an/für/zu*,
*führen nach/in* …). *halten* and *beklagen* also got glosses that cover the senses
their examples show; *beklagen* was "to pity, to lament" on two examples of
*complain*.

Four candidates were left out because the preposition belongs to a sense the card
does not teach: *fehlen an*, *ausgehen von*, *handeln von*, *sich verlassen auf*.

2,418 tests pass; `validate --strict` PASS; `ownership` 0 moved; budget PASS.

**Deployed** 2026-11-21 by `git push` as 469ef23 over 8f4880b (`version.json` builtAt 2026-11-21T12:07:45Z).

### 2026-11-21 · Hören: one loudness, and the voices' tap protects the progress

**What shipped.** PANEL-2026-10-04 items 3 and 6.

- **Every clip is scaled to one speech level** (`lib/loudness.ts`, about -16 dBFS RMS
  over the voiced 10 ms frames). Piper's German and English voices came out at
  different levels, and one voice varied from word to word, so a listener rode the
  volume, and on earbuds the quiet clips were lost. Silence at either end is not
  counted, so a short word is not boosted more than a long sentence. The gain stops
  at a 0.98 peak and at 8×, so a near-silent render fault is not raised into noise.
  It is idempotent, so clips cached before today are normalised on every read and
  new ones are cached normalised.
- **The tap that downloads 138 MB of voices also asks for durable storage.** The
  voices land in the same origin as the learner's only copy of their progress, and a
  browser short of space evicts an origin whole. With no backup in 14 days, the
  consent step offers *Save a backup* first.
- **The sheet describes the order it now plays**, including that a word due for
  review waits for Üben (the previous entry).

Four tests on the loudness maths; 2,417 tests pass; budget PASS. The consent step was
read in the browser pane (DOM text, `?seed=b1`), not seen on the phone, and the
loudness has not been heard on a device.

**Deployed** 2026-11-21 by `git push` as 8f4880b over 9745ccb (`version.json` builtAt 2026-11-21T12:04:36Z).

### 2026-11-21 · Hören no longer plays the answer before Üben asks

**What shipped.** Hören built its programme from the briefing as it stood: saved
words, then the day's *due* reviews, then fresh words. A learner who listened over
breakfast heard «der Tisch · the table» minutes before Üben asked for it, and FSRS
credited the borrowed memory with a longer interval (PANEL-2026-10-04, item 2).

`listenOrder` in `lib/listen.ts` is the order now: saved words, the day's fresh
words, the words reviewed today, then the feed's order. A word is held while any of
its cards is due, its own or a drill's. «der Tisch» answers the gender drill as surely
as the meaning. It comes back the moment it is reviewed. When everything at the
learner's level is held, the programme says *Today's words are waiting in Üben*
instead of *No words at your level*.

Four new tests cover `listenOrder`. 2,411 tests pass; budget PASS. The queue's wiring
to the store (`dueGymIds`, `last_review`) is typed, not driven: Hören was not played
on the simulator for this change.

**Why.** Hören records nothing so that it cannot corrupt the schedule. Playing due
words corrupted it anyway, from the other side.

**Deployed** 2026-11-21 by `git push` as 9745ccb over af4fccc (`version.json` builtAt 2026-11-21T11:54:16Z).

### 2026-11-21 · the preposition drill stops marking German wrong, and 21 more verbs

**What shipped.**

- **A preposition the word also takes is never offered as the wrong answer.** The
  drill draws three distractors from fifteen prepositions and skipped only those the
  corpus attests for that word. So *kämpfen* (*für*) could be offered *gegen* as
  wrong, *schützen* (*vor*) *gegen*, *sprechen* (*über*) *mit*, and *warten auf*
  *mit*. All four are correct German. `ALSO_TAKES` in `data/government.ts` rules 57
  second prepositions across 37 lemmas, and `prepsFor` excludes them.

  This table is not held to the card's examples the way a `GOVERNMENT` row is,
  because it is never asked. Leaving an option out can only make an item easier, so
  it can never mark German wrong. The new test fails with the `prepsFor` line removed.
- **`GOVERNMENT` grows from 40 rows to 61.** The 21 new verbs are *appellieren an,
  arbeiten an, befassen mit, bekennen zu, beruhen auf, beziehen auf, einladen zu*
  (and *auf*), *erkranken an, neigen zu, sich abfinden mit, sich anpassen an, sich
  auseinandersetzen mit, sich engagieren für, sich schämen für, sich spezialisieren
  auf, sich wehren gegen, staunen über, übereinstimmen mit, überreden zu, verhandeln
  über, verstoßen gegen*. Each one's own examples already show it, and each example
  was read by eye.

  Five candidates passed the test's token check and were left out:
  - *fragen*: the *nach* is *nachfragen*'s particle;
  - *passen*: «zu klein» is an adverb;
  - *schmecken*: the *nach* belongs to *fragen*;
  - *sich verständigen*: «auf Englisch» is the language, not *sich auf etwas
    verständigen*;
  - *durchsetzen gegen*: a collocation, not government.

  *sich beteiligen* already has its headword twin, *sich beteiligen an*.

2,407 tests pass; budget PASS; `validate --strict` PASS.

**Why.** A drill that marks correct German wrong teaches the learner to distrust the
answer they were right about. That is worse than not asking.

**Deployed** 2026-11-21 by `git push` as af4fccc over 36b65d1 (`version.json` builtAt 2026-11-21T11:50:01Z).

### 2026-11-21 · *schaffen* has two pasts, and the gate that found three more

**What shipped.**

- **`conjugate('schaffen')` is the card's verb now.** The A2 card means *manage*
  (*schaffte, hat geschafft*). The irregular table gave *create* (*schuf, hat
  geschaffen*). The strong forms moved to the matcher's `EXTRA_VERB_FORMS`, so
  «Arbeitsplätze geschaffen» still resolves before the attested tables load.
- **The card's other fields now match its sense.** Its `def` and all four synonyms
  were *create*, so the synonym drill asked for *erschaffen*. Now *hinkriegen,
  bewältigen, erschaffen*. The two examples were near-duplicates («Wir schaffen es.»,
  «Wir schaffen das!»). They are now a minimal pair of the two pasts: «Ich habe die
  Prüfung geschafft!» and «Die Firma hat hundert neue Arbeitsplätze geschaffen.»
  (`batches/schaffen-senses-2026-11-21.json`).
- **`corpus:conjugate-check` lists every verb whose table holds two pasts.** Each one
  needs a ruling in `TWO_PASTS` on which form its card means. It found 12. Nine are
  right for their card: *hängen, abhängen, wachsen, wiegen, weichen, schmelzen*
  (strong), and *schaffen, schalten, falten* (weak). Three were wrong:
  - *hauen* came out «gehaut» and *mahlen* «gemahlt». They are mixed verbs (*haute,
    gehauen*; *mahlte, gemahlen*) and now have irregular-table rows.
  - *abhauen* came out «hat abgehaut». It is now *ist abgehauen*.

  As a side effect, «Frisch gemahlener Pfeffer» now resolves *gemahlener* to *mahlen*.
- **Two more cards had the same sense split.** *hauen* was glossed with the weapon
  sense, "to thrust, slash" (past *hieb*), but both examples are *haute* (hit, bang).
  *abhauen*'s `def` led with "to cut off", and its synonyms included *abschlagen* and
  *abpaschen*. Both are fixed in `batches/hauen-senses-2026-11-21.json`, and one
  *abhauen* example now shows the *sein* Perfekt.

`corpus:conjugate-check`: 1,828 checked, 1 disagreement (ruled), 9 with two pasts (all
ruled). Golden: 4 verbs and 1 annotated line changed. 2,405 tests pass; `validate
--strict` PASS; budget PASS.

**Deployed** 2026-11-21 by `git push` as 36b65d1 over a790ff4 (`version.json` builtAt 2026-11-21T11:43:50Z).

**Why.** The first check asked whether the generated form *is in* the table. A table
that lists the regional form beside the standard one, or two verbs' forms side by
side, attests both answers, so a wrong answer passes. The new gate makes a person
decide which answer the card means.

**Correction.** The backlog said *schaffen* "drills *schuf*". No drill asks the
Präteritum: `ConjugateItem` asks only the present. The defect a learner met was the
synonym drill and the definition.

### 2026-11-21 · the persona pass's leftovers, and the corpus senses the films exposed

**What shipped.** The five items the 2026-11-20 persona pass left open, and three
corpus lists from the backlog.

- **The conjugator: 33 verbs it called reliable were wrong, now 0.**
  `npm run corpus:conjugate-check` compares each reliable verb's 3rd-person Präteritum
  and Partizip II with the card's attested table (1,828 verbs checked). The 33 had
  four causes:
  - strong roots missing from the gate: *lügen, bergen, blasen, melken, schwingen,
    schlingen, schmeißen, zeihen, spalten, flechten*;
  - separable first elements missing from the prefix list: *weh, hoch, sicher, fertig,
    nahe, da, dazu, zuvor, schief*, so *wehtun* came out «wehtute»;
  - prefixes scanned in list order, not longest first, so *voraussetzen* came out
    «vorgeaussetzt»;
  - a separable prefix on an inseparable verb went unseen, so *mitbekommen* came out
    «bekommte mit» and *beibehalten* «behaltete bei».

  *beschaffen* and *abschaffen* were built on the strong *schaffen*, giving «beschuf»;
  *recyceln* took a ge-. All 36 verbs whose recorded output moved were read in the
  golden diff. 18 went from wrong to right and 15 from wrong to gated. *zubereiten*
  went from gated to right. *anschaffen* and *verschaffen* keep the same forms, now
  built by the weak generator. None went from right to wrong. The matcher now reads *tut …
  weh* as *wehtun* and *setzt … voraus* as *voraussetzen*, in 62 recorded sentences.
  `conjugate-check.test.ts` keeps the count at zero. It has one ruling: *überkochen*'s
  table is the inseparable homograph's. The test was shown failing with *lügen* taken
  back out of the gate.
- **The blind-spot log, the attempt log and the visit days merge across tabs.** They
  were written whole, so each tab's write dropped the other's entries. They now append
  inside one `idbUpdate`, as the card map does since 2026-11-20. The new test passed on
  the old code at first, because the storage mock handed both tabs the same array
  (LESSONS). With the mock fixed, it fails on the old code and passes on the new.
- **A due gap drill no longer renders a blank Üben.** For a card alone in its part of
  speech at its level (*jedermann, jawohl, irgendein, derjenige*), the distractors came
  from that level only, so there were none. They now fall back to any level, as
  `ReverseItem`'s do. `canAsk` asks the same `clozeOptions`, so the two cannot disagree.
- **`#/tuer/100%` no longer blanks the app at boot.** `parseGateHash` decoded the slug
  unguarded, the same bug `parseHash` had. Checked in the browser: the door opens for
  "100%".
- **Corpus, 34 rows through `fix-authored`** (`batches/backlog-fix-2026-11-21.json`):
  - *die Gerade* → plural *die Geraden* (de.wiktionary, read through the gate's fetcher);
  - the nine senses the films exposed: *mal, darum, deswegen, darauf, die Strafe, die
    Ausgabe, die Vermieterin, verbleiben, scheinbar*;
  - the eleven glosses that were grammar notes ("agent noun of backen" is now
    *baker*);
  - six `def`s that were only «takes the dative», now a definition with the case
    kept in the second clause.

  `corpus:validate --strict` PASS; `corpus:ownership` 0 moved.

**Deployed** 2026-11-21 by `git push` as a790ff4 over df89ca0 (`version.json` builtAt 2026-11-21T10:00:53Z).

**Why.** The conjugator's `reliable` flag is its own opinion of itself. The only outside
check of that opinion was the golden test, which records what the conjugator does, not
whether it is right. The attested tables were already in the repo, unread for this.

### 2026-11-21 · no faded ink

**What shipped.** Ten fades on text were dropped. Seven sites fell below DESIGN §2's 4.5:1:
- the offline pack's "· about 1.5 MB" on the primary key, 3.76 in both themes;
- a saved story chip's "×N", 3.76;
- the word map's counts on four of ten fills, 3.59–4.28;
- the speaking drill's heard-text in light, 3.94, behind Focus;
- a story's photo credit in light, about 4.15;
- the pace sublabel, 2.90–4.29, behind Focus.

The other three passed narrowly or were not text: the topic chip's count (4.70),
the secondary key's "· about 4.5 MB" (5.36) and the feed's "no voice" icon. Each
line keeps its quieter cue in size, weight or face. `design-rules.test.ts` refuses a
fade on ink, allows three with a reason each, and was shown failing on the eight
files before the fix. After the change the map's counts measured 5.01–8.52 in the
browser (dark theme); the lowest light fill computes at 4.61.

**Why.** The idea came from impeccable's `low-contrast` rule, from reading its rule
catalogue rather than running its CLI. `palette.test.ts` holds every token pair, and a
fade is a pair it never sees: the ink is the token, so the token passed. Its other
source-checkable rules found nothing to change. The answer face's green edge rule
(§ the flip), the flip's overshoot and the recap's and placement's springs are
recorded choices, not defects.

### 2026-11-20 · the matcher is recorded, and four workflows are skills

**What shipped.** `src/lib/golden/` holds what `buildMatcher` and `conjugate` do over
the whole corpus: every token of 26,443 example sentences and 11,330 headwords, and the
full conjugation of 2,036 verbs. `golden.test.ts` replays the recording and fails with
the sentences whose tokens moved. `npm run golden:record` reports the diff, and
`-- --write` accepts it. The inputs (`inputs.json.gz`, a corpus snapshot from
`6afb9c9`) are frozen, so only a code change can move the outputs, and a corpus batch
never does. The outputs are plain text, one line per input, so a re-record reviews as a
git diff. Its first catch was real: the persona pass's governed-infinitive rule moved
six lines (*nachdenken* now resolves to *nachdenken über + A*), and they were
re-recorded with it.

Also four project skills in `.claude/skills/`: corpus edit, deploy, persona drive and
film authoring. Each loads only when its task comes up, so those procedures no longer
have to sit in context on every turn. `.gitignore` now tracks `.claude/skills/` and
still ignores the rest of `.claude/`.

**Why.** The authoring gate, the reader, the scanner and coverage all stand on the
matcher, and its unit tests pinned a few dozen hand-picked cases. A refactor could
pass all of them and still move thousands of tokens. The idea is borrowed from
rust-anything's record and replay. Its Rust half was declined: Lexi's limit is bytes on
first load, not CPU, and a wasm module would spend the boot budget that is already
nearly full.

### 2026-11-20 · a persona pass: fifty defects, each now a test

**What shipped.** Six persona audits (restore, typing, hostile pastes, time zones, the
news reader, keyboard and VoiceOver) and a pass on the iPhone simulator. Every fix has
a regression test, and each data-loss test was shown to fail against the old code.

- **Progress is no longer lost.** A tab writes only the cards it changed, merged into
  what is stored inside one IndexedDB transaction, so a second tab cannot overwrite
  the first, and an idle tab closing cannot undo a restore. A restore is all or
  nothing: the settings go first and roll back on failure, the progress lands in one
  transaction, and a failed restore leaves the tab saving. A file that is not a Lexi
  backup (a photo, a Trello export, `{"cards":{}}`) is refused with a plain message,
  and a backup cannot be taken before progress has loaded. IndexedDB writes now settle
  on `abort`.
- **No crash from the clock or a link.** A card graded while the device clock ran
  ahead no longer throws in FSRS. A stray `%` in the URL no longer blanks the app, and a
  link to a deck that no longer exists lands on Themen instead of an empty deck.
- **Grading is right both ways.** «die Butter» is no longer forgiven as a typo for
  «die Mutter» (the guard looked up the article). NFD umlauts, a curly apostrophe and
  a missing comma are accepted. *kümmern (sich um)* accepts «sich kümmern um» and no
  longer accepts bare «kümmern». Two-gender nouns are out of the gender drill, and the
  eleven plurals spelled exactly as their headword are out of the plural drill. A held
  key or a fast double tap can no longer grade a card unseen.
- **The text scanner reads real pastes.** Word lists went quadratic (3.3 s at 40 KB,
  now 7 ms) and handed bare verbs to pattern cards; Mac and PDF text is normalised, soft
  hyphens and line-break hyphens are joined. "Note the N" never evicts earlier notes and
  carries the sentence each word was met in. The dictionary answers NFD input and the
  word *constructor*.
- **Days are local days** in session resume, Stats, the reminder, the goal date and the
  due forecast (which also buckets correctly across DST). The backlog burn-down bar,
  orphaned since Today.tsx went, records its peak again. Blind-spot drills come after
  their word and are no longer wasted on words the weave already drills.
- **Keyboard and VoiceOver.** The skip link moves focus instead of routing to the feed.
  Escape closes only the top layer, and layers beneath are inert. The film keeps focus
  through a guess, announces each beat, keeps Back on its last beat, and ignores keys
  meant for a sheet above it. A failed course chunk takes only the course band with it.
- **The reader on a bad connection.** Fetches time out after 8 s and fall back to the
  cache; an empty 200 keeps the last good list; one bad entity no longer drops a whole
  feed; DW episodes are no longer merged; "Stop reading" stops a paragraph still being
  synthesised.

**Why.** The suite was green and none of these were in it. See LESSONS, *Six personas
found fifty bugs a green suite could not*.

### 2026-11-20 · der Türsteher, phase 0

**What shipped.** A door in front of a distracting app, with no native code.
`#/tuer/<app>` shows the next three cards of today’s Üben (reviews first, then the
queue’s own order; never a drill whose flip it did not show), grades them through the
same `review()` as Üben, and then runs the *Lexi Pass* shortcut, which saves a
15-minute pass and reopens the app. `#/tuer` is the setup guide for the two shortcuts
and the per-app automations, linked from Settings. It renders instead of the app, from
its own chunk (`main.tsx`), so the boot set does not grow. Skip and *Close Reddit* are
always on screen, and the door opens on trying, never on being right.

**Why this way.** iOS has no “another app opened” event (Apple DTS, July 2026), so a
Shortcuts automation is the only door that needs no App Store build. Phase 0 tests the
habit before the platform: after two weeks, did the owner study on more days? The
review log and study days already answer that; `lexi.tuer.v1` counts doors, skips and
closes beside them, outside the backup because it describes a prototype.

**Ruling it leans on.** Answers at the door write to FSRS: each is a deliberate press on
a property of the word, which the vocabulary ruling allows. The plan lists this as a
decision for Phase 1; it is revisited then with two weeks of data.

**Known limits.** The door opens Lexi in Safari, whose storage is separate from the Home
Screen app, so progress moves over by backup. Checked in the browser pane (three cards,
the end screen, the close screen and the tally; the review log shows three reviews). The
shortcuts themselves have not been run on a phone.

---

### 2026-11-20 · the copy pass

**What shipped.** Every sentence in the app that leaned on an em-dash aside was
rewritten by hand: 167 in the surfaces, 171 in the film narration, plus the page
title, link-preview text, install name and the README pitch. Closers that sounded
generated went with them (*“that’s the whole system”*, *“showing up is the whole
trick”*, *“Worth a look:”*, *“offered rather than owed”*). The feed and the full
entry no longer print *(noun)* before a noun’s gloss; the article in gender ink
already says it. Fortschritt says *at your levels* instead of *in scope*.

**What stayed.** En dashes in ranges (*A1–C2*, *60–75%*), a lone dash for an empty
value, the German *Gedankenstrich* inside two film prompts (correct German), the
*AI-drawn* caption on pictograms (the legal review asked for it where they are met),
and the Claude/Anthropic disclosure in the tutor’s consent text.

**Why.** The owner read the app and saw a machine’s habits in it. The rewrite is two
reviewable scripts, `scripts/copy/dashes-2026-11-19.mjs` and
`scripts/copy/films-2026-11-19.mjs`, each refusing to write unless every target
matches exactly once. Three tests pinned the old wording and were updated with it.

---

### 2026-11-19 — a film for every unit

**What shipped.** The 23 course units that had no film now have one: **52 units, 52
films**, every one held to the contract in `films.test.ts` (73 tests, up from 50 — one
`it.each` case per film). Each film is one idea the unit's situation needs, in eight or
nine beats: A1 compounds (*Mittag + Essen*), *ein, eine, mein, kein*, *gern* and
*können*; A2 flat-ad compounds (*Kaltmiete, Nebenkosten*), verbs with their preposition
(*sich freuen auf* / *über*), *be-, ver-, er-* against splitting prefixes; B1 noun–verb
collocations (*Erfahrungen sammeln*), word families, one verb with many prefixes (with
the *spenden* trap); B2 *um* and *auf* for change, three openings for an opinion and what
each does to word order, compounds for ideas (*Klimaschutz* against *Lärmschutz*),
*darauf* / *worauf*; C1 the university's words, the formal letter, negotiating in the
Konjunktiv, structuring a talk, abstract nouns (*-keit*, *-enz*, *-ik*, counted), hedging;
C2 *Recht* and *Gesetz*, the register of finance, precision words (*scheinbar* /
*anscheinend*, *nachweisen* / *beweisen*), verbs of saying. C1 stays one line: no film
mentions a track to choose.

**Found by the films, fixed in the corpus** (guarded batch `film-senses-02.json`,
`corpus:validate --strict` PASS, three cards touched): *das Menü*'s examples used it as
the menu card — the very false friend the A1 film warns against — and now show set
meals; *die Klausur* was glossed "a state of enclosure, especially that of monks, nuns"
over two exam examples, and is now "written exam (at university)" (its "verpaßt" is now
"verpasst"); *scheinbar* was glossed and exemplified in the colloquial sense of
*anscheinend*, which the C2 film sets against it, and now teaches "seemingly (but not in
fact)" with examples in that sense.

**Found by playing the films on the iPhone simulator, fixed** (in every film, not only
the new ones): a gender reveal read "dasAbendessen" — the space after the article sat
inside an inline-block and collapsed; a trap beat set "das Menü" one letter per line —
its button shrink-wrapped the fitted headword's size container to zero; and an order
beat's sentences wrapped to three lines a row, now shortened.

**Found by reading what each film resolves to:** a `pair` item that is exactly a card's
term is drafted into the unit's session. The B2 film's column of *da-* words would have
taught *darauf* with the gloss "after"; the column is now phrases (*darauf warten*).

**Instruments:** `scripts/probe/course-survey.ts` prints a unit's assigned cards with
every example, so a film's examples are chosen by sense; `scripts/course-plan.ts --write`
regenerates the COURSE.md plan table from `course.ts`, which until now was copied by hand.

**Measured:** the Kurs chunk is 32.5 KB of its 64 KB (gzip -9, `node scripts/budget.ts`);
the boot set is 849.2 KB, exactly what the commit before this pass builds to. Its
ceiling, which `main` had failed in CI since at least 2026-11-14, was raised from 820 to
860 KB in a separate commit, with the reason in `scripts/budget.ts`; cutting the set is
in BACKLOG.

**Not done.** Six of the 23 new films were played on the simulator, to the end or to
their longest beat; the other 17 are in BACKLOG, with the corpus senses this pass found
and left.

---

### 2026-11-19 — the course, and films that explain

**What shipped.** A course of **52 units**, A1 → C2 (eight a level, twelve at C1), under
Themen at `#/words/kurs/<level>` — [COURSE.md](COURSE.md) has the plan and the
principles. **29 units have a film**: a learner-paced, animated explainer of one idea
(the article, the plural, the accusative, questions, the Perfekt, modal verbs, false
friends, connectors, *sich*, relative clauses, endings that decide gender, compounds,
nominalisation, the passive, Konjunktiv II, Funktionsverbgefüge, *zwar … aber*,
describing a chart, academic hedging, idioms, register, *-bar*/*-los*, modal particles).
Themen opens with a band pointing at the next unit; Fortschritt's level card links to
the level's course.

**Why.** It reverses the 2026-09-05 refusal to teach grammar, narrowed rather than
dropped: rules may be **explained** in films; no drill tests one. The argument is in
VISION, Settled decisions, *The course returns, as films*.

**How it stays honest.** Films are data (`src/films/films.ts`), not video: 17 beat
kinds rendered by `components/film/FilmPlayer.tsx`, a few KB each, themeable, offline,
readable by a screen reader, and interactive — gender and choice beats hold the film
until the learner guesses. A film never grades (the player imports nothing from the
store but `markFilmSeen`). Every word it shows is a card; every pattern it claims is
counted over the corpus as it plays; `films.test.ts` (50 tests) fails the suite if a
card, an example, a plural or a pattern stops agreeing.

**C1 integrates Beruf and Hochschule** in one line: Kern units, then the two settings
in turn, with bridge units teaching one skill in both. A track switch was built and
removed the same day at the owner's direction (VISION records why).

**Unit words are assigned, not listed** (`unitCards`): named cards first, then the
unit's sectors at its levels, commonest first; no card is taught by two units unless
one names it; a film's scaffolding (*Haus* in *Haustür*) is shown but not taught.

**Found by the films, fixed in the corpus** (guarded `authoring:fix` batches
`verfuegung-fix.json` and `film-senses-01.json`, `corpus:validate --strict` PASS):
*die Verfügung* taught "Sie stehen noch **zu** Verfügung"; *steigen*'s examples were
*aussteigen* ("Ich steige aus" — glossed "I fold"); *halt* had "Halt!" (stop) for the
particle; *wohl* had "Lebe wohl" for *probably*; *sinken* gained a sentence in the sense
charts use.

**Found by playing the films on the iPhone simulator, fixed:** a pair of clauses
printed over each other (one baseline-aligned grid did not grow its rows on WebKit —
rows are now their own top-aligned grids, phrases set in the text face); *Weiter* fell
under the tab bar on a long beat, then floated 80pt above it once made sticky (iOS
Safari measured the offset inside the scroller's padding, doubling the clearance — a
`footer` slot on `Layer` now positions controls against the layer box); and a tap during
any layer's slide-in froze it a third of the way across (drag stopped the entrance;
layers are now draggable only once arrived). The layer's screen-reader hint said "back to
the word" over every layer; it now names where back goes.

**Not done.** 23 units have no film yet (BACKLOG). The boot-set budget fails — 849.2 KB
against 820 — and was already failing at a360957 (848.2 KB, measured this session from a
build of that commit); this change adds 1.0 KB. The course itself is a 22.9 KB lazy
chunk.

---

### 2026-11-15 — the design pass, everywhere the last one did not reach

*Driven on the iPhone 17e simulator, light and dark: the feed, a word's entry and its
practice sheet, a whole Üben session to its recap, the empty state, Fortschritt top to
bottom, Themen to a deck and its word map, search, the news slot and placement. Not
deployed at the time of writing.*

**A headword shrinks before it breaks.** `break-words` kept a long word inside its card
by cutting it at whichever letter ran out of room — *der Bundespräsiden / t* on the
session card. Measured on a 390pt phone at the iOS default text size
(`scripts/probe/headword-fit.js`, Fraunces at the sizes the app sets it): **758**
headwords broke mid-word in the feed, **410** on the session card, **138** in the entry,
**30** as a drill prompt. `.hw-fit` (index.css) now sets each one smaller until its
widest unbreakable run fits, down to 72% of its size, and past that hyphenates at a
syllable (*Geschwindigkeitsbe-/schränkung*). CSS cannot measure a word, so
`lib/fit.ts` carries the face's advance widths and hands it one number. The first
version of that table was measured at 100px and was 16–17% too narrow: the face has an
optical-size axis (LESSONS, *a ruler held at the wrong size*). Used by the feed, the
entry, the session card, the drill prompts and placement.

**Fixes found by driving it**

- **Every page opened where the last one had been scrolled to.** `<main>` is the
  scroller and nothing remounted it; a comment in `App.tsx` said a route change did.
  Fortschritt at 1500px → *Themen* opened at its own bottom. Offsets are now kept per
  place: a tab press opens at the top, *back* returns where you were.
- **The practice sheet printed the answer above the question** — the headword over
  *Find it*, *In a sentence* and *Recall*, whose answer is the headword. Fixed twice
  before by removing one field (the article, the preposition); `headerTerm` now asks
  the step, and a test holds it.
- **The cloze kept its gap after it was answered.** It now fills with the word, right
  or wrong — the one moment the sentence can be read whole.
- **A double tap zoomed the session to 1.6×.** *Show answer* and *Knew it* share a
  place; `touch-action: manipulation` was on buttons only, and a tap landing on a key
  that had just gone inert hit the page. Now on the root.
- **The "why this card" line stacked its icon above its text** on every viewport under
  700pt tall: `line-clamp` was on the flex row and replaced its `display`.
- **A drag across *Dein Deutsch* selected a star** (`pointerdown`) and opened its panel
  mid-scroll. Selection is on `click`; the panel's close is a 44pt control.
- **The word map's labels ran across their circles** and the box left 100pt empty above
  the map. Nodes are sized to their words, rings packed by the room each node takes,
  the viewBox cut to the drawing.
- **Sector counts were the file's, not the corpus's.** 215 of 274 in `sectors.json` were
  stale (the picker offered *Communication (156)* for 228 words, and deck levels left
  out the newer C1 cards). Derived at load now; a deck's levels are those of the cards
  it counts.
- **Search returned nothing for *Geschwindigkeitsbeschraenkung*.** It folded *ä* to *a*
  but had no answer for *ae*, which is how an English keyboard writes it. Each word
  now carries both keys, built once instead of per keystroke; the dictionary retries
  once with umlauts restored.
- **Gender ink on the article, everywhere.** Search, saved words and the reader's word
  sheet coloured the whole noun; every other surface inks only *der/die/das*.
- **Smaller:** the recap's numbers align under a wrapping label and its dividers no
  longer hang below the box mid-spring; "1 of those were drills" is singular; the
  empty state no longer says *streak safe* (the loss framing the recap dropped in
  September); decks lost their box-in-a-box on a phone and name the theme only when
  the list spans several; Fortschritt's chart captions are sentences, not four lines
  of tracked caps, and paired charts share a baseline; an unmeasured blind spot's bar
  is visible on its track; example speakers wrap with their last word; placement
  sets the tested word in the headword face; **eleven labels** still set in tracked
  mono caps are sans, as DESIGN §4 has said since 2026-10-11.

**Kept by tests.** `lib/design-rules.test.ts` refuses a label in mono caps and a
`line-clamp` on a flex or grid element, and proves it can see both. `fit.test.ts` holds
the width table to the browser's measurements and to every character in the corpus;
`search.test.ts` fails if the digraph key is removed (checked by removing it).
2,165 tests pass; build 284 kB gzipped.

**Not done:** eleven cards whose English gloss is a grammar note (*der Bäcker* =
"agent noun of backen") — corpus work, filed in BACKLOG. The news reader was opened
only as far as the topic slot; a story depends on a live fetch.

### 2026-11-14 — the owner's own word lists; the scanner takes a list; a lemma really does win

*Driven on the iPhone 17e simulator: a class list typed into the scanner, saved,
slips accepted, the rest noted. Not deployed at the time of writing.*

**Where it came from.** The owner exported their Claude chats. Across four of them
they had listed **224 German words** they did not know — after a telc B2 paper, and
from a C1 class — and asked for them to become Lexi cards. **157 already were** (70%).
They had been pasted into a chat rather than into Lexi because Lexi's scanner called
a third of them *not in the corpus*: they were typed on a US keyboard.

- **85 new cards**, 11,220 in all. 66 from the batch a cloud session wrote on
  2026-11-02 and never applied (`2026-11-02-class-list.json`), 19 authored here
  (`2026-11-14-owner-lists.json`). Idioms among them: *aus einer Mücke einen Elefanten
  machen*, *die Kirche im Dorf lassen*. **Refused by the gate and not written:**
  *minderbemittelt, phrasenhaft, der Volkswirt, das Nebenfach, herauskitzeln, die
  Nervenstärke, das Verlegenheitsargument, das Anwerbeabkommen, der Anwerbestopp, die
  Preisminderung, der Leitpunkt* (no de.wiktionary page) and *der/die Vermisste* (only
  one gender attested).
- **The scanner takes a word list** (`views/TextGaps.tsx`). *Save all N new words*
  bookmarks every card in the text for Üben; *Note the N Lexi doesn't teach* files the
  rest; and the field no longer lets iOS autocorrect rewrite German as it is typed
  (*betrachte* had become «Berra the»).
- **Words typed without umlauts are read** (`respell` in `lib/coverage.ts`):
  *verfugung* → *die Verfügung*, *uberrumpelt* → *überrumpeln*, *gross* → *groß*. Only
  for a token nothing could read as written, only when one card fits, and the screen
  says what it assumed. On the owner's two class lists: **228 of 290** tokens read, 14
  of them only this way.
- **One-slip typos are offered, not assumed** (`nearHeadword`): *betreung → die
  Betreuung* as a chip to tap. 18 offered across the two lists; one of them wrong
  (*festellen → bestellen*), which is why it is a suggestion.
- **A headword now outranks another card's plural in either corpus order.** The
  matcher's comment said so; the loop did it only within one card, so *Der Zeuge*
  resolved to *das Zeug*. 34 tokens changed owner across every example sentence, all
  read: 33 right, one wrong before and after. Verb headwords and nominalised
  infinitives are left to the rules that already existed for them — the wider change
  sent *Fragen*, *Steuern* and five compounds the wrong way, and *Reisen* is the plural
  of *die Reise* more often than it is *das Reisen*.
- **Two corrections to 2026-11-10, both mine.** *das Zeug* was set to `nur Singular`
  to work around that matcher bug, against a dictionary page that says *Zeuge*; it is
  restored. And *der Totschlag* was given a plural from memory with a `src` naming a
  page that says `kPl.`; corrected. LESSONS has both.
- **A saved word outranks the level filter.** `buildBriefing` looked for saved words
  only inside the filter, and a custom session dropped out-of-level ids, so a learner
  placed at B1 who saved C1 words was never taught them. A bookmark, or a word from a
  text the learner pasted, is now in scope whatever its level; a list nobody chose is
  still filtered. LESSONS.
- **The offline download, checked against a real service worker** (`npm run preview`):
  after one press Cache Storage holds all six detail levels, the inflections,
  provenance, the dictionary index and every lazy chunk. Its two size labels were an
  estimate and are now the measured 1.5 and 4.5 MB.
- **Profile:** the goal card pointed at *Today*, a screen removed on 2026-09-05 (the
  sentence lives on Fortschritt); an unset date was an empty box on iOS; the Settings
  row still listed *pace, drills*.
- `vorweg-` is one separable prefix (*nimmt vorweg*, *vorweggenommen*).

### Shipped 2026-11-13 — the preposition a word takes; search opens what it finds

*Driven on the iPhone 17e simulator (Safari, seeded B1): search → entry → practise →
the new drill → Fortschritt's blind-spot row → a run of twenty. Deployed.*

- **A tenth drill: the preposition a word takes** (`prep`). *warten ·····* → auf. The
  word property the certificate papers test hardest, and nothing asked for it except
  typed recall. It never prints the case. **100 cards** qualify (88 at A1–B1): 60 name
  the preposition in their headword — now read in all three shapes the corpus writes
  (`warten auf + A`, `beitragen zu`, `leiden (unter)`) — and 40 plain cards get it from
  `src/data/government.ts`, a **ruled** table held to the corpus: a row is refused
  unless the card's own examples use the verb with that preposition. A preposition the
  corpus attests for the same verb is never offered as a wrong answer. In the practice
  bank and the blind-spot run; **not** in what the scheduler weaves (VISION).
- **Every drill surface renders through `ModeItem`.** The session ended its chain in
  `: <RecallItem>`, so a due practice-sheet drill (`gym:reverse`, `gym:usage` …) came
  back as typed recall under the caption "Drill", graded onto the wrong schedule. It
  now comes back as itself, and only when it can be asked (`canAsk`). LESSONS.
- **Search opened its entry behind itself** since 2026-09-06 — tapping a taught word
  did nothing visible. The sheet now stands aside; the entry carries the feed's own
  *save* and *practise*, and the practice sheet returns to the results. LESSONS.
- **`shownTerm`**: a governed headword prints as *warten auf*, not *warten auf + A* —
  the Focus ruling the "Takes" line already obeyed. A plain card's entry now has a
  "Takes" line too (*antworten auf*).
- **Search no longer calls a taught word "a form of" another** (*warten auf* → "a form
  of *aufwarten*").
- **Offline pack**: the claim is read back from Cache Storage, so a browser that kept
  nothing says so. Two spacing defects in Settings.

### Shipped 2026-11-10 — the exam word lists, measured and filled; an offline pack

- **`npm run corpus:examcov`** — Goethe's A1, A2 and B1 Wortlisten against the corpus,
  with a part-of-speech guard. `goethe-wordlist.py` extracts the A2/B1 lists by column
  position; the lists stay gitignored. Before → after, cards at the list's level:
  **A1 95.7% → 97.1% · A2 85.8% → 97.4% · B1 81.0% → 92.7%**. B2–C2 have no published
  list; `corpus:kernwortschatz` is the proxy (88.4% of the top 5,000 taught, 70.2% of
  the top 10,000).
- **289 cards relevelled** to the level the exam names them at (`relevel-rulings.tsv`,
  id map carries every schedule): *das Klavier*, *parken*, *der Zoo* were B2.
- **186 new cards** through the gate (`2026-11-10-goethe-exam.json`) — *singen*,
  *reisen*, *das Leben*, *tief*, *der Wert*, *trotz* had no card, only same-spelled
  twins. Three sense-scoped plurals repaired by guarded fix (*der Handel*, *das Zeug*,
  *der Halt*). 11,135 word cards.
- **Not filled, on purpose:** 58 feminine *-in* forms, the Austrian/Swiss variants
  (*Billett*, *Marille*, *Velo*), stems and multi-word entries; *die Kosten*, *die
  Personalien*, *die Kosmetik*, *leidtun*, *Europa* were refused by the gate.
- **The government fold was ASCII** in four files (LESSONS): 15 `für`/`über`/bare-
  preposition cards had no frequency rank and read as missing.
- **Conjugation:** 14 strong roots gained rows (*rennen* had been «rennte, gerennt»).
  **Matcher rule 4e:** a sentence-opening imperative (*Klick bitte …*) is the verb.
- **Settings → Use Lexi offline** (`lib/offline.ts`): one tap fetches every level's
  examples, the inflections and the lazy screens, optionally the dictionary, through
  the worker's own cache, and asks for persistent storage. *(Sizes measured
  2026-11-14: 1.43 MB and 4.40 MB gzipped — this entry first said ~2 and ~29.)*

### Shipped 2026-10-17 — word families built out; the owner's discussion themes; particles where they land

**Why.** The owner asked for the gaps across the corpus filled and every word's family
built out, then sent three pages of discussion questions (climate adaptation, medical
research, space travel, cost of living, climate policy) to be covered too.

- **746 cards** (10,313 → 11,059; 10,949 word cards). `npm run corpus:families` is
  new: it applies German's productive derivations to every card (verb → *-ung*, agent
  *-er*, *-bar*, *un…bar/lich*; noun → *-lich/-ig/-isch/-los/-voll/-haft*, *-schaft*;
  adjective → *-heit/-keit/-igkeit*, *un-*, the quality noun in *-e*, *-erweise*),
  keeps only what the dictionary layer attests with that part of speech, and ranks by
  Leipzig + OpenSubtitles use. It proposes; `authoring:new` still admits. Family
  members with ≥20 uses not taught: **728 → 102**, and roughly half of the 102 are
  refused on purpose — colour nominalisations (*Grüne, Linke, Rote*), regional
  adjectives, and agent nouns that are really homographs (*Weber, Esser, Finder*).
- **The theme pages** now resolve to cards except *Mars*: *wohlhabend, das Weltall,
  die Raumfahrt, der Raumfahrer, die Raumstation, der Asteroid, der Planet, der
  Himmelskörper, die Besiedlung, experimentell, die Freisetzung, der Permafrost,
  verlangsamen, die Hitzewelle, das Treibhausgas, der Industriestaat, aufwerfen,
  gerechtfertigt, gespalten, …* and their neighbours (*die Gentechnik, die
  Stammzelle, die Sterbehilfe, der Tierversuch, die Armutsgrenze, umverteilen, der
  Kohleausstieg, die Gletscherschmelze*). Three basic words turned up missing on the
  way: **arm** (*poor* — only *der Arm* existed), **nähen**, and plain **achten**
  (*respect*; ruled `keep` beside *achten auf + A*).
- **Words de.wiktionary has no page for** (*Einstufung, Platzierung, unverzeihlich,
  Abholung, …*) are admitted on **Wikidata lexeme rulings** — class, gender and
  nominative plural, each row citing its L-id. Where every part is transcribed the
  IPA is composed (*schmerzlos, ungehörig, Sicherstellung*); where not, the card is
  in `ipa-absent.tsv` with Wikidata checked for a pronunciation first. This reverses
  the 2026-10-16 "not added" on *Positionierung*: the absence is now ruled, not a
  reason to leave the word out.
- **The gate**: a `der/die` card whose feminine page is a stub with no gender line
  (*Anwesende*) may take the feminine half from a ruling — only the silent half.

**The matcher** — every change measured as token ownership over all example sentences:

- **Rule 4c, the lowercase half of 4b.** A lowercase token is never a noun: where an
  adjective reading exists it wins (*alte* had been *das Alter* ×121), and where a
  verb does it wins (*er macht* had been *die Macht* ×88, *sucht* *die Sucht* ×40).
  Spelled both ways (*reifen*, *bekannte*), a capital next decides: an inflected
  adjective stands before its noun. Separable particles (*viel los*, *nehmen teil*)
  are excluded.
- **4d, the sentence-initial half.** *Moderne Geräte*, *Leere Flaschen*, *Alte
  Möbel* opened on the quality nouns; a capitalised next token now picks the
  adjective (18 owners, all correct).
- **The dative-plural fallback** no longer turns a lowercase adjective into a noun
  (*einer armen Familie* was *der Arm*; *schweren Zeiten* had become *die Schwere* the
  moment that card shipped).
- **A separable particle must close its clause** — the last token before a comma or
  the end, or directly before *und/oder/aber/als/wie/bis*. *Ich komme aus Spanien*
  was `auskommen`, *Ich gehe nach Hause* `nachgehen`, *Es gibt ein Restaurant*
  `eingeben`: **706 owners changed, 29 cards gained their own word, none lost one.**
  The same rule now holds for governed separable verbs, which claimed their stems
  bare (*Zur Arbeit trägt er ein Hemd* was `beitragen zu + D`).
- **Pronominal adverbs** count as the governed preposition: *davon profitieren*,
  *darauf achten*, *woran denkt ihr*.
- *wen / wem / wessen* resolve to *wer*.

**Frequency.** `corpus:freq` gains a third tier: a card neither the Kernwortschatz
nor provenance ranks takes its Leipzig news rank, offset past the reference like
provenance's. Ranked share 74.5% → 96.9%, A1 85.2% → 95.5% (*sieben, zehn, die
Haltestelle* were unranked and sorted last in their band). `freq.json` 195 → 275 KB.

---

### Shipped 2026-10-16 — der/die/das at large text; the owner's word list and its families

**Why.** The der/die/das keys broke at accessibility text sizes, and the owner sent a
list of words to make sure Lexi teaches — with their word families.

- **der/die/das** stack into one column from the `lg` text band up (`.gender-keys`);
  three across holds at 21px and overflowed at 28px (77px keys for a 35px "der").
  Keys that can grow use `rounded-key` (28px) instead of `rounded-full`, so a tall key
  is a rounded rectangle, not a circle its word runs past.
- **The study word stays on the card:** `.hw-front` / `.hw-answer` cap the headword in
  px (46px / 40px on phones). At an accessibility size *die Erlaubnis* broke after its
  article and the noun sat below the card's fold. Card padding is capped in px too
  (one `--face-pad` variable read by the face and by `.face-end`), and the status dot
  is placed in px.
- **37 cards** (10,276 → 10,313) from the list and its families: *der/die Verdächtige,
  der Verrat, positionieren, sich freikaufen, entschleunigen, die Entschleunigung, die
  Beschleunigung, der Betrug, betrügerisch, entmieten, die Laus, außer wenn,
  unvermeidlich, vermeidbar, der Rettungsschwimmer, der Rettungsdienst, der
  Bademeister, der Eifer, der Eiferer, sich ereifern, sich hingeben, der/die
  Gleichgesinnte, gleichgesinnt, der/die Ehrenamtliche, umgestalten, sich wappnen, das
  Wappen, kriegstüchtig, tüchtig, der Neid, die Sucht, das Urinsekt, das Machtgefälle,
  erproben, erprobt, widerstandsfähig, schattig*. The rest of the list was already in.
- **Glosses corrected:** *unheimlich* (also "incredibly"), *verraten* (also "give
  away"), *betrügen* (also "cheat on, defraud"), *sich bewähren*, *die Bewährung*
  ("probation", not "parole"), *der Widerstand* (also "resistor").
- **Not added:** *Positionierung*, *Entmietung* and *Zeitwahrnehmung* — no attested
  pronunciation anywhere, and CI requires one; *Zeitwahrnehmung* still reads as
  *Zeit* + *Wahrnehmung*. *Elektrowiderstand* is in no dictionary; *Widerstand* now
  carries the electrical sense.
- **Gate:** a `der/die` noun reads both de.wiktionary pages (*Verdächtige* is filed
  feminine, *Verdächtiger* masculine). *umgestalten* gets a conjugation row — the
  generator had it inseparable while reporting itself reliable.
- **Reader, rule 4b:** a capitalised token after the first word of a sentence is a
  noun, so *die Verdächtigen* is no longer the verb *verdächtigen*, *am Morgen* no
  longer the adverb, *das Essen* no longer the verb. Except after a singular article
  or an `-es` adjective (*beim Spielen*, *Langes Sitzen*), where it is a nominalised
  verb. Measured over all 24,409 example sentences: 325 tokens change owner, 24 now
  resolve to the card they illustrate, none stop. Known misses with no article to go
  on: *Hier ist Parken erlaubt*, *Rauchen verboten*.

### Shipped 2026-10-14 — Small phones and large text

**Why.** A friend's first session on an iPhone 13 mini put the grade keys under the
tab bar. She uses Extra-Extra Large text (measured from her screenshot); reproduced on
a 13 mini simulator, then checked on an SE and at accessibility sizes.

- **The card's floor is capped by the screen:** `min(16.25rem, 32svh)`. The rem floor
  alone scaled with her text to ~340pt and overflowed a 375×812 phone.
- **The answers are always reachable.** When an item mounts or grows (a choice drill's
  *Next →*), the session scrolls its end above the tab bar; `#main` carries
  `scroll-padding-bottom` for the capsule. The header scrolls away first.
- **Less chrome on short screens** (`short:` = under 700pt tall): the caught-up notice
  is one compact line and shows only on the first card; the card's label row and the
  hint under the keys truncate instead of wrapping; drill options, gaps and the
  why-this-card line tighten.
- **Smoother drag on older GPUs:** the swipe wash was `mix-blend-mode` over the whole
  viewport, re-compositing everything under both frosted bars on every frame. It is
  now a plain layer behind the session; only its opacity animates.
- Checked: 13 mini at default, Extra Large and Extra-Extra Large; SE; 17 Pro at default
  (unchanged) and at an accessibility size. Needs iOS 16.4+ (Tailwind 4), which every
  iPhone from the 8 onward can run.

### Shipped 2026-10-12 — Two attachments, every word: 88 cards, and three matcher fixes

**Why.** The owner handed over a course-book page (*Grammatik-Rückschau*: Konnektoren,
trennbare und untrennbare Verben) and a careers article, plus a list of words to check.
"Make sure every word is in Lexi."

- **The instrument first: `npm run corpus:textcov`.** Running text through the app's
  own matcher, every token in one bucket (card · compound · function · entity · dark),
  plus `--lemmas=` for word lists and verb tables. The inputs are copyrighted and stay
  out of the repo; the tool is committed.
- **88 cards** (10,188 → 10,276), all through the gate: the page's 36 missing
  headwords (Konnektor, Hauptsatz, Vorsilbe, trennbar, *es sei denn*, 26 prefix verbs),
  the article's 43, and 9 from the owner's list (*nach wie vor*, *zum Einsatz kommen*,
  *derjenige*, *reinlich*, *anschrauben*, *wegdösen*, *Rekrutierung*…). Six facts are
  ruled from Wikidata lexemes; four compound IPAs are composed from their parts.
- **Corrections:** `wiederholen` (A1) was glossed "to bring back" — the *separable*
  verb — on the card that teaches *to repeat*. *Aktualität*'s plural belonged to the
  other sense. Four uncountables now say *nur Singular*.
- **25 verbs into the conjugation table** from their de.wiktionary summary boxes. The
  generator had *widerhallen* as "widerhallt" and *wiederaufnehmen* as "wiederaufnehmt"
  while reporting itself reliable.
- **The gate caught a new class:** on a page holding a separable and an inseparable
  verb it took the first IPA, so *übertreten* ("violate") was about to ship with the
  separable stress. It now withholds IPA there unless stated, and checks a stated one
  against the page.
- **Matcher:** `der/die` nouns (*Vorgesetzter*, *Angestellter*) matched only their
  plural; reflexive and governed verbs had **no** attested forms at all (*erwies*,
  *hinzuweisen* were dark). Both fixed — and the second fix's first draft moved 287
  tokens between cards, so it is scoped and measured (LESSONS, *A headword is not a
  lemma*).
- **Not added, on purpose:** proper nouns and English (*Salesforce*, *Tools*,
  *Mentoring*), *Großbritannien* (a country takes no article; the gate cannot express
  that yet), and seven transparent compounds no dictionary attests — they still read
  as their parts. *sich vertraut machen* lights up as *vertraut* + *machen*.
- **Store screenshots** retaken in the card-box look, same three frames.

### Shipped 2026-10-11 — The card box: a new visual identity

**Why.** The owner asked for Lexi to look closer to two references
(`reference/karteto`, `reference/lexi inspopics`). The full reasoning, including what
was deliberately *not* taken, is DESIGN §1.

- **Palette** (`index.css`). Cream ground `#faf6e6`, white card, charcoal ink
  `#2b2b2b`, and two tabs — teal `#93c1c1` and coral `#f39483` — as the only colour.
  The accent ink is the teal deepened to `#2c6b6b`; the tab itself is a fill (`key`)
  that only ever carries `key-ink`. Dark is neutral charcoal with the cream as ink.
  The coverage ramp is teal. The Atlas's map grid and the dark theme's blue glow are
  gone. Every pair was scripted against the guards first, then pinned in
  `palette.test.ts` (dim/panel2 5.38 → 5.86, accent/panel2 4.62 → 5.08, key 7.17).
- **The key** (`.key`). One material for everything you press: a hard charcoal edge
  and a lip that goes away under the thumb. `Button` primary/secondary, drill
  options, gender choices, placement, the CTA pills and the Themen tiles all wear it.
  Buttons are pills now.
- **Themen is a grid of keys**, each with its emblem in charcoal on a teal disc
  over a coral halftone pad (`.pad`). It was a hairline list.
- **Üben.** The whole room washes green or salmon as the card travels (`multiply`
  in light, `screen` in dark, so ink stays ink and the card stays white). The two
  grade keys wear the same two colours. The progress track is an inset charcoal
  ruler.
- **Kickers are sans**, tracked caps. They were mono, which the type rules reserve
  for data.
- **The mark** is charcoal with a teal L and a coral tab; every icon PNG was rebuilt
  with `npm run icons`, and the splash, `theme-color`, manifest and legal page follow
  the new grounds. The pre-paint script changed, so its CSP hash in `vercel.json` did
  too.

### Shipped 2026-10-11 — The swipe, fixed; a tour for every screen

**Why.** The owner's screen recording showed the swipe as twitchy. Separately, a
brand-new learner met four tabs with no account of what any of them was for.

- **The swipe follows the thumb 1:1.** The cause was elastic against a zero
  constraint (see LESSONS, *A swipe that passed on the simulator*). Now the drag is
  free, commits at 80px or on a 320px/s flick, and throws the card off-screen. The
  card rotates about a point below it, like a card held in the hand. The grade still
  commits on a timer (`THROW_MS`) and never waits on the animation, and the next
  card rises from the stack (`card-rise`).
- **First-visit tours** (`components/Tour.tsx`, `lib/hints.ts`). Each tab has a
  few bubbles pointing at real controls over a dimmed screen: Wörter 5, Üben 3,
  Themen 2, Fortschritt 3. On the swipe steps the word or card performs its own
  gesture (`useSwipeDemo`), labels lit, so the learner sees it rather than reads
  about it.
  - **They replace the two one-line coach marks** (`SwipeHint`, `CoachMarks`). They
    are overlays, so unlike the inline coach block (BACKLOG #32, B2) they can never
    push the grade buttons under the tab bar.
  - Settings → **Tips** brings them back. They are not in the backup, since nothing
    in them is the learner's.
  - Dev personas other than `cold` and `day2` are seeded with the tours already seen.

### Shipped 2026-10-11 — Two verdicts, swipe to grade, and sound

**Why.** The owner's ruling: four grade buttons asked for a calibration nobody wanted
to make on every card, and a swipe that only turned the card felt like a wasted
gesture in a deck.

- **Hard and Easy are gone from Üben** (`SCALE` in `views/Review.tsx`). Only *Didn't
  know* and *Knew it* (*Still learning* / *Got it* on a first sight) remain. FSRS
  schedules from Again/Good. Placement still writes `Rating.Easy`, and existing Hard
  and Easy rows in the ledger are untouched.
- **Tap turns the card; a swipe grades it.** Right is *Knew it*, left is *Didn't
  know*, from either face. A label names the verdict as you drag. ←/→ grade the same
  way; 1/2 follow the buttons and turn an unturned card first. This **reverses the
  2026-09-25 panel**, which made the swipe flip so it would match the feed's
  right-drag-opens-the-entry. The two surfaces now knowingly use different gestures.
  `review-structure.test.ts` guards the new rule.
- **Sound** (`tick()` in `lib/ui.ts`, gated on the existing sound setting). The cues
  are a soft card-turn on a flip, a noise sweep on a swipe, a two-note lift on a
  right grade, and a very quiet page tick when a new word slot arrives in Wörter.
  The physical sounds are band-passed noise, not pitch, so they never sound like a
  verdict. The feed's tick skips the slot it opens on.

### Shipped 2026-10-04 — The tutor, behind Lexi's server

**Why.** Asked whether this is the app Anthropic would launch, the review named two
security defects in the optional tutor, and the owner said to fix both.

- **The provider key was in the browser.** It sat in localStorage, and the browser
  called Anthropic or OpenRouter through the SDK's `dangerouslyAllowBrowser` switch.
  Anything that ran script on the page could read the key and spend it anywhere.
- **Article text went into the prompt unmarked** (`lib/ai.ts`), so a story's own words
  could pose as instructions to the model.

**What changed.**

- **`api/tutor.ts`, Lexi's first server code.** It is one stateless Vercel function
  that holds the key in its environment.
  - **Not a relay.** It accepts two task shapes (explain, correct), with length limits
    and a 16 KB body cap, and writes every prompt itself.
  - **Article and learner text are data.** They enter inside tags, with their angle
    brackets defused so they can't close one, under a rule that text in the tags is
    never an instruction.
  - **The reply is checked.** A chunk it claims to quote but that isn't in the sentence
    is dropped, and every field is length-bounded.
  - **It stores nothing and logs no learner text.**
  - **Refusals** fall back to the default model.
  - **Configuration.** The model is `TUTOR_MODEL` (default `claude-opus-5-5`).
- **The browser holds only an access code.** Settings asks for the code; there is no
  key, provider or model field. *Save and test* is a ping that sends no learner text.
  On first load, the stored BYOK key (`lexi.ai.key.v1`) and its config (`lexi.ai.v1`)
  are deleted. Consent names the new flow, so an old yes doesn't carry over.
- **The CSP drops `api.anthropic.com` and `openrouter.ai`.** A test now pins that the
  page can reach no model provider. The Anthropic SDK is gone from the browser bundle
  (0 chunks contain it).
- **The legal page** describes the server flow, and its walk-mode row now covers
  Hören.

**Verified.**
- 1,889 tests pass, including 18 new server tests: injection-shaped input stays inside
  its tags; a smuggled `system` field goes nowhere; a fabricated quote is dropped.
- Both guards were mutation-checked: disabling the defusing or the quote check fails
  two tests each.
- Build passes; budget PASS (entry 263.9 KB).

**Owner setup** is in BACKLOG. Until it's done, the tutor answers "not set up on this
server".

---

### Shipped 2026-10-02 — Focus, and Hören

**Why.** The owner asked three things in one message. Was Lexi what somebody who moved
to Germany needs? It should be simpler: "focus on expanding vocabulary — hide all
grammar-related config — excel at one thing before expanding to others". And walk mode
was the wrong framing: "I'm more looking for the audio to just run in the background
while I do other things … without having to have my headphones in or clicking anything."
The honest answer to the first is in [TRAILS.md](TRAILS.md), a proposal that is not
built. The other two shipped.

**Focus** (`src/lib/focus.ts`, VISION *Focus*). Four flags, all off.

- **`grammar`** hides the drills that test a rule of the language:
  - *verb forms* and *comparison* leave `practiceModes`;
  - the session's nine drill toggles go;
  - a verb's governed case is no longer printed. `warten auf` stays; `+ Akkusativ` goes.
- **`speaking`** hides *Sag es*.
- **`writing`** hides story write-back. The tutor's *explain* stays.
- **`tuning`** hides daily pace and review intensity.

**Gender and plural stay.** In German they are part of a noun, and the owner chose to
keep them.

**Hidden means the defaults apply, and nothing stored is touched.**

- `modeEnabled` answers with the visible modes.
- `pace()` is *steady* and `retention()` is 90%.
- The stored mutes, pace and target wait in localStorage.
- Every `gym:*` schedule is kept.
- Blind spots list only drills that can still be opened.

`src/focus.test.ts` pins the flags and checks that the filter really removed something.
It was mutation-checked: making `visibleMode` always true fails two of its six tests.
The four suites that cover the hidden machinery now run with every flag on, which is the
app as it will be the day a flag is flipped back.

**Hören** (`lib/listen.ts`, `lib/hoeren.ts`, `lib/player.ts`, `lib/clipCache.ts`,
`components/ListenBar.tsx`, `components/ListenSheet.tsx`).

- **One tap in the top bar** on every surface.
- **What plays.** Each word plays German · English · German · a sentence. It comes back
  about 1, 4, 10 and 20 minutes later in German only, so the support fades. Through the
  speaker, looping when it ends.
- **What it records: nothing.** No grade, and no dwell exposure either: playback is not
  interest, and counting it would corrupt "you kept stopping on this", the one
  inference the scheduler names.
- **The mini-player** shows the word being heard, with save, pause, skip and stop. It
  sits with the bars at `z-50`, and `--bar-b` grows by its height.
- **Lock screen.** Next skips a word and previous replays it. These are not walk mode's
  knew/didn't.
- **Other audio.** A speaker tap, a human recording or an article read aloud pauses
  Hören and hands it back when it ends (`player.interrupt`).
- **One programme at a time.** Hören and Practise aloud stop each other
  (`claimAudio`). A deploy or chunk reload waits until neither is playing.
- **iOS gestures.** The audio element is unlocked inside the tap, before any await, so
  the programme can start by itself a minute later. If it cannot, the player's Play
  button is the fallback.
- **First run.** One consent before the voices download, sized live. On 2026-10-02,
  `node scripts/costs.ts --live` measured the runtime at 11.4 MB and the voices at
  63.2 and 63.5 MB: 138.1 MB in all, or 63.5 MB with the HD voice already present.
- **The clip cache.** Synthesised clips are kept in their own IndexedDB database, so
  each day's wait shrinks. Cache Storage was ruled out because `sw.js` deletes every
  cache it does not own. The cache is PCM16 at 16 kHz with LRU at 60 MB, and walk
  mode uses it too.

**Synthesis no longer leaks a voice per clip** (`lib/tts.ts`).

- **The bug.** The voice library's `predict()` builds a new 63 MB ONNX session on every
  call and never releases it.
- **How it showed.** On the simulator, Hören's first programme died part-way with
  *"failed to allocate a buffer of size 63531379"*.
- **The fix.** `synthesize()` now uses the library's own pinned parts with one session
  per voice, kept, and one synthesis at a time. The HD voice's speaker taps go the same
  way; they had been leaking too, more slowly.
- **The result.** A 60-word programme renders in about half a minute on the simulator.
- See LESSONS, *A function that looks stateless can be holding a gigabyte*.

**Walk mode is now Practise aloud.** It is reached from Hören's sheet, and its grading is
unchanged.

**Entry points moved.**

- The feed's ready slot now offers "or play them in the background".
- The saved-words sheet offers *Listen*.
- The home-screen shortcut is *Listen* (`./?listen`). `?walk` still opens Practise
  aloud for shortcuts already pinned.

**Datasets the owner found.**

- `coral-nlp/german-commons` is useful at build time as licence-tagged text, for example
  sentences and collocations (BACKLOG).
- `sarannair/de_audios_new` is not usable: no licence, an empty card, film dialogue.

**Also.**

- `npm run corpus:domains` re-measured migrant survival vocabulary: **86 of 90 taught**.
  BACKLOG said 52.
- `scripts/costs.ts` §5 was found modelling `.vercelignore` wrongly (LESSONS).

**Verified:**

- `npm run typecheck`
- `npm test`: 1,864 passed
- `npm run build`
- `node scripts/budget.ts` PASS (entry 263.1 of 280 KB)
- `grep -c devseed dist/assets/*.js` → 0
- **Driven on the iPhone 17 Pro simulator:**
  - first-run consent sized live at 138.1 MB;
  - the programme started on its own after preparing;
  - skip moved to the next word;
  - with the screen locked, the Now Playing card followed the words, and *deutsch* came
    back about a minute after its first hearing;
  - Settings shows no drill, pace or intensity cards, and Themen has no *Sag es*.
- **Calibrated from the simulator run.** "30 min" first rendered 21 min of audio, so the
  per-word estimates are now 7 s and 4 s.

**Locked-phone playback on a real iPhone, the silent switch and the speaker are still
the owner's checks.**

---

### Shipped 2026-09-25 — Panel review

**How this was made.** The owner asked for ten reviewers — a Germanist, product design,
UI/UX, engagement, mobile, legal, marketing, finance, app stores and go-to-market — to
critique Lexi, argue their critiques out with each other, and implement the result. Each
wrote an independent critique from the code, the docs and eleven phone screenshots of
seeded learners; each then read the other nine and wrote a reply (co-sign, object,
revised top five); the consensus became one plan with file ownership per reviewer, and
each built their rows on a branch that was merged here. Where they disagreed the plan
records who won and why — see `docs/PANEL-2026-09-25.md`. The bullets below are grouped
by reviewer; the lead engineer's own work comes first.

**Lead engineer — walk mode, pictograms, the rebalance, and the one bug everyone ranked
first.**

- **Progress could be overwritten by a shorter copy** (`store.ts`, co-signed as the first
  fix in all ten reviewers' second rounds). Three routine paths wrote the card map before it had been
  read or after it stopped being true: a `pagehide` during boot (the post-deploy reload),
  a boot that could not open IndexedDB, and the reload after a restore. Writes now wait for
  `hydrate`, go to localStorage only after a degraded boot, stop at a restore, and never
  write a map smaller than the one loaded. Five tests, each mutation-checked.
- **Walk mode** (`lib/walk.ts`, `lib/walkAudio.ts`, `components/WalkLayer.tsx`). The
  owner's request: a 5–60 minute walk or run with the phone in a pocket, hearing the cards
  and saying them back, counting toward progress. English prompt → a cue tone → a pause to
  say the German aloud → the German twice. New words are taught first and tested ~40 s,
  2 min and 5 min later. **Only a deliberate press grades** — headphone *next track* (AirPods
  double-press) = knew it, *previous* = didn't; one FSRS write per card per walk; silence
  grades nothing, and speech is never machine-marked, as VISION refuses. Leftover time is a
  listening lane that never grades; a press there saves the word. The whole walk is rendered
  **on the phone** with the in-browser Piper voices into one WAV, because a file already
  playing is the one thing a locked phone lets continue — and pre-rendered audio for the
  corpus would not fit the host (194.7–710.2 MB, `docs/COSTS.md`). Opened from the Saved
  sheet, the feed's ready slot, or `?walk` (a home-screen shortcut). Driven on the iPhone
  simulator; **locked-screen playback on a real iPhone is untested**.
- **Pictograms, pilot 01** (`lib/picto.ts`, `components/Picto.tsx`,
  `scripts/corpus/picto-build.ts`, `docs/PICTOGRAMS.md`). The owner wanted a visual of the
  word, like Karteto's, with no art style chosen. The reviewers converged on single-colour
  SVG pictograms on a strict grid, drawn by a language model and gated like a gloss — free
  image generation turned out not to exist (below). 67 cards → **51 shipped, 7.2 KB**: a
  validator (the same one runs again before render, as the security boundary) plus **blind
  recognition** — a vision model that never saw the word had to name it. Nouns 38 of 41
  after one redraw, verbs 5 of 5, contrast-pair adjectives 3 of 8: that recipe does not
  carry meaning on its own and needs another design before adjectives scale.
- **A1/A2 rebalance.** 30 cards promoted — 4 by the Goethe A1 list, 26 ruled one by one by
  the Germanist (countries to A1; *verlieren, teilen, damals, stehlen, schaffen…* to A2) —
  after a mechanical rule (promote everything ranked ≤ 1,500) was measured and refused: it
  would have been wrong about 85% of the time. `scripts/corpus/relevel-cards.ts` moves an id
  in all four places that hold it (vocab, provenance, the id map, form rulings). 30 missing
  beginner words (*denn, seit, als, ob, sondern, dir, die Lehrerin…*) and **25 fixed
  phrases** (*Wie spät ist es?, Stimmt so., Gern geschehen.*) through a new gated phrase
  path: every word must have a de.wiktionary page, the IPA is the words' own transcriptions
  joined, and each example must contain the phrase verbatim.
- **The gate's "homograph clashes" were a cache bug.** de.wiktionary pages were cached under
  the page title on a case-insensitive filesystem, so *Elend* and *elend* shared one file
  and a noun was checked against an adjective's page. The cache is now case-safe and only
  reuses a legacy file whose own heading proves which page it is.
- **Derived data rebuilt.** `inflections.json` had not been rebuilt since before the
  10k push (now 8,855 of 10,078 cards matched); phrases get a frequency rank from their
  rarest word (7,644 of 10,078 ranked).
- **What the free models could do** (the owner's OpenRouter key; free tier). OpenRouter's
  free catalogue has no image or speech models — 22 free text/vision LLMs, 50 requests a
  day, frequently rate-limited upstream. They were useful for exactly one job here, blind
  recognition of the pictograms, batched ten images a request. Audio came from Piper (open
  voices, run on the phone); images from the model drawing SVG. OpenRouter raises the free
  daily limit for accounts that hold credit, which would make corpus-wide QA passes practical.

**Germanist (01) — recall grading, several plurals, the sein-auxiliary.**

- **Recall accepts correct German** (`views/drills.tsx`). It accepted only
  `word.term`, and 66 recall-eligible headwords carry a dictionary's notation rather
  than German, so *verzichten auf* was marked wrong for `verzichten auf + A`, and
  *der Bekannte* was marked wrong for `der/die Bekannte`. `recallAnswers` strips the
  government marker and the sense label and splits two-gender nouns, and the
  written form stays first on the miss screen. `recallSynonyms` accepts a card the
  syn relation names, of the same part of speech, with the note *Also right. This
  card is …*: the gloss gate proves no other card shares the *gloss*, which is not
  the same as no other card being right. `reflexiveMiss` names a missing *sich* the
  way `articleMiss` names an article, and sentence punctuation no longer counts as a
  typo.
- **A noun can state several plurals**, `die Pizzas / die Pizzen`. The plural drill
  asks for the first and never offers another as a distractor. `matcher.pluralForms`
  indexes every form, in the matcher, the surface index and the cloze.
- **The gate stores them** (`verify.ts`, `taughtPlurals`). Where de.wiktionary
  listed two plurals, the gate left the field empty, which took exactly the plurals
  worth teaching out of the drill. It now reads the page the way a learner's
  dictionary prints the entry:
  - only the section for the card's gender;
  - only the forms the Worttrennung line gives unqualified;
  - minus any plural an Anmerkung restricts;
  - and no answer at all when a sense line binds a plural or two homograph
    sections disagree (*Stare/Stars*).

  `fetch-plurals`' Countries shortcut now needs a Toponym page, because it had
  proposed *nur Singular* for *der Pole* and *die Ranch*.
- **Every plural-less noun is resolved** (`plural-lookup-07`, 299 rows): 87 get one
  plural, 44 get several, and 168 are *nur Singular*. 77 rows carry a ruling in
  `src`, for one of two reasons. A variant that is rare, regional, or reads as
  another word is not taught (*Hecke*, *Tablette*). A sense-bound page is resolved
  from the card's gloss (*der Star → die Stars*, *der Ton → die Töne*).
  `corpus:validate`'s noun-without-plural warnings went 299 → 0. Three new form
  collisions were ruled keep: *Polen*, *die Akte*, *die Zinsen*.
- **Perfekt auxiliary** (`conjugate.ts`). The weak generator gave every regular verb
  *haben* while flagged reliable, so *hat gereist* and *hat passiert* were what any
  Perfekt surface would have taught. 32 verbs of motion or change of state are now
  *sein*. Verbs Duden gives both ways (*joggen, surfen, starten*) stay on *haben*
  rather than being guessed. The long-tail test's *abbiegen → haben* was corrected.
- **Not done:** the Stammformen and Rektion drills and the degree/cloze redraw from
  the panel critique. All of them build on these.

#### Legal (06) — one legal page, a consent gate, and licences GitHub can read

**Why.** A German operator of a public site owes a privacy notice (Art. 13 GDPR — Vercel
logs IPs) and a name-and-address notice (§ 18(1) MStV), and Lexi had neither. The CC
BY-SA and CC BY credits `ATTRIBUTIONS.md` records so carefully appeared nowhere in the
running app, `creditFor()` had no caller, and GitHub reported the licence as "Other".
Not legal advice; the operator's lawyer signs off.

- **`public/legal.html`** — static, so it opens without the bundle (store listings, a
  lawyer's browser). In short · Impressum · privacy notice · every feature that contacts
  a third party and what it sends · the tutor · rights · credits and licences · content
  written with AI. Linked from Settings → Your data and from Profile.
  `src/lib/legal-page.test.ts` fails when a network host appears in `src/` that the page
  does not name — the promise cannot go stale by a new `fetch`.
- **The Impressum is never invented.** It renders from `public/legal.json`, which only
  the operator fills; until name, street, postcode, city and email are all set, the page
  says **"Impressum: pending"**.
- **The tutor asks once, per provider, before any text leaves** (`lib/ai.ts`,
  `AiConsent.tsx`). The gate is in the transport, so no caller can skip it; Settings and
  the prompt show one disclosure (`aiDisclosure`) naming the text and the company; the
  yes is forgotten with the key and never rides the backup. Apple 5.1.2(i) needs it for
  a store build, and it is the honest default on the web.
- **Recordings are credited by name** — in the card's *Where this came from* and, from
  `audio.json`, on the legal page.
- **`LICENSE` is the plain MIT text**; the corpus licence moved to `LICENSE-DATA.md`
  and ships beside the data as `public/data/NOTICE.txt`.
- **`sw.js`** (the mobile row's file, one branch): a navigation to any `.html` other
  than `index.html` is served as itself. Before, it got the shell, and the revalidation
  stored the fetched page *as* the shell — opening `legal.html` once from an installed
  app would have replaced the app on the next launch. `sw.test.ts` proves it on the old
  worker.
- **`ATTRIBUTIONS.md` corrected**: Tatoeba no longer supplies "the primary example on
  each new card" (authored cards' examples are written); the brain map is marked
  retired; "CORS is not a licence" is written down; the HD voice's three hosts, Tatoeba
  audio and browser speech recognition join the runtime table; a *Written with AI*
  section sets the rules for generated audio and pictograms before the first file.
- **Measured, with the instrument committed** (`node scripts/corpus/tatoeba-credit.ts`):
  4,610 of 24,159 shipped example sentences (in 2,685 of 10,078 word cards) are exact
  Tatoeba sentences, and 1,885 carry a per-sentence link.

**Left open — the operator's:** fill `public/legal.json` and have a lawyer confirm the
page; quote SRF, DW and heise terms or ask them for permission, and keep stories out of
any store build until then; clear the name "Lexi" (DPMA/EUIPO/TMview, classes 9/41/42)
before a store listing or a domain. **Left open — code:** a credit pass giving the
2,725 uncited Tatoeba sentences their links (`tatoeba-credit.ts --list` is its input);
an overlap check of authored examples against the local course-book texts; the CSP
(mobile row) must allow `cdnjs.cloudflare.com` and `huggingface.co` as well as jsDelivr,
or the HD voice breaks.

---

**Mobile (05) — boot, deploy and durability.** *Why:* the review found every way a
phone could lose the app or the learner's copy of their work that did not need a
bug report to be real: a splash with no way out, a cache that held the shell but not
what it named, a chunk that a deploy removed, a policy-free page holding an API key,
and a storage refusal nobody was told about.

- **The splash can end.** An inline watchdog in `index.html` replaces the splash after
  20 s if `main.tsx` never ran, with *Reload* and *Reload without the cache* (the second
  clears the worker and Cache Storage, never progress). The lexicon-failure screen uses
  tokens — it was light-theme-illegible hex from the retired dark console — and offers
  the same reset. Checked in a browser with the bundle removed.
- **A deploy no longer strands a long-lived tab.** `vite:preloadError` reloads once,
  never twice within a minute and never offline (`lib/chunkReload.ts`), and `sw.js`
  drops the cached shell when a hashed file 404s, so that reload lands on the live build.
  Settings — where Backup lives — is one of those lazy chunks.
- **The service worker keeps one whole build.** Install and every new shell fetch the
  entry script, stylesheet, its fonts and `cards/sectors/freq.json` (the first offline
  launch used to find a shell naming files nobody had kept), and everything under
  `assets/` the new build does not name is deleted (`CACHE` is never bumped, so every
  build ever launched used to stay).
- **A CSP, tested against the code.** `vercel.json` pins scripts to this origin, the
  inline block's hash, jsDelivr and cdnjs (the Piper voice), `wasm-unsafe-eval`; and
  `connect-src` to the hosts the app fetches (four publishers, Wiktionary, Tatoeba,
  Anthropic, OpenRouter, the voice's CDNs, huggingface and `*.hf.co`). Media and images
  stay `https:`/`blob:`/`data:` — walk mode plays a `blob:` WAV. `src/lib/csp.test.ts`
  fails when the inline script's hash or a new destination drifts. Verified under the
  real header: clean boot, the Piper voice spoke, news and Wiktionary passed, an unlisted
  host and an unlisted CDN were refused. `/assets/*` is now `immutable` for a year.
- **Durability you can see.** Fortschritt gains *On this device*: whether the browser
  granted persistent storage (`main.tsx` asked on every boot and discarded the answer),
  the last backup, *Save a backup*, and a deliberate *Ask the browser to keep it*. It
  never says *protected* unless the browser did (`durability.test.ts`).
- **Backups carry the history.** `exportBackup` adds the attempt log and the review
  ledger; a restore replaces the ledger in one transaction, in exported order, only when
  the file has one. The backup nudge asks after 3 days and 20 words (it waited 7 and 100
  — longer than Safari's seven-day window) and saves the file itself; the install nudge
  stops promising the browser will *never* clear an installed app, recognises iPadOS, and
  sends in-app browsers (Instagram, TikTok…) to the real browser.
- **CI has a size budget** (`scripts/budget.ts`): ceilings on the entry script, CSS, each
  lazy chunk, `cards.json` and the pre-paint boot set, plus the devseed-absence grep.
- **Reviewed, not changed:** the card-map write guard (`writable`/`localOnly`/`floor`,
  commit 824dfce) covers the three paths the review named.
- **Not done here:** device checks that no browser pane can make — Safari's seven-day
  eviction and standalone lock-screen audio on a real iPhone; the service worker could
  not register in the browser pane, so precache and prune are proved by `sw.test.ts` only.

#### Engagement (panelist 04)

**Why.** Everything *inside* a session was honest; the things *between* sessions were
not. The streak rewarded opening the app rather than studying, the new-word budget
was wrong in both directions at once, a miss never came back inside the session it
was missed in, and the recap's "waiting tomorrow" counted cards nothing would ever
serve.

- **One new-word budget per day** (`store.freshBudget`, `buildBriefing`). It was
  `min(pace, 20 − due)` recomputed on every tap of Üben: it reset each time (a second
  sitting served up to twenty more new words, a third twenty more), and it stalled
  from twenty due upward — no new words at all, not even saved ones. Now the pace's
  `fresh` is spent across the whole day, counted from today's first sights of a word
  (`introducedToday`, an id list so an undo gives back exactly its word; an **Easy**
  first sight — placement's "I already know this" — spends nothing). A backlog of more
  than two days of the pace's due serving closes the day to everything except up to
  `SAVED_BYPASS` (5) saved words. **Saved words now lead the whole queue**, as VISION
  says they do; behind the reviews, `SESSION_CEILING` sliced them off every day.
  The "All clear — new-card budget spent" state is reachable for the first time.
- **The streak counts study days** — a grade or a save — not visits. A stranger's
  first screen no longer carries a flame (it is hidden at zero), and scrolling the feed
  no longer keeps a streak alive while the reviews pile up. Nobody loses a streak to
  the change: on the first boot without the new key every *earlier* visit is carried
  over once; only today onwards has to be earned. An unsave or undo that leaves a day
  with nothing deliberate takes the day back out. The recap says "Studied today · N
  days running" instead of "streak secured" beside a springing flame — copy that only
  made sense if the streak had been in danger. `lexi.studydays.v1` rides the backup.
- **Once more, from memory** (`session.withRetry`). A flip graded *Didn't know*, or a
  first sight not marked Easy, comes back once, `RETRY_GAP` (6) cards later, at most
  `MAX_RETRIES` (10) per session, with its own reason line. FSRS's learning step had
  always said "10 min" on the button and the session never served it; the first
  session was ten introductions and no retrieval. It now ends with the learner
  recalling the words it introduced — and its recap no longer promises they come back
  "tomorrow", which the scheduler never said. Undo takes the second showing out with
  the grade; an interrupted session resumes with it.
- **The forecast counts only what a session can serve** (`dueForecast`). It walked the
  whole card map, so the recap and the Stats forecast counted the retired `gex:*` /
  `gram:*` schedules (kept, inert — for a learner of the old syllabus "waiting" could
  never reach zero), words outside the level filter, and muted drills. Past
  `SESSION_CEILING` the recap now says what tomorrow will serve first ("Tomorrow serves
  40. N are waiting in all — the rest keep"), instead of reintroducing the mountain one
  screen after the return notice promised the day was bounded.
- **Settings says what the pace does**: "up to 24 new a day", and that the budget is
  for the whole day.
- **Touched outside this row, minimally:** `Review.tsx` (the queue grows by the second
  showing; undo removes it; one first-run copy line), `TopBar.tsx` (flame hidden at
  zero), `WhyThisCard.tsx` (the retry reason line), and `Feed.tsx` — `feedOrder` now
  puts every unseen word before words already met, because with a closed day a
  backlog learner's overflow reviews had been landing among the unseen and the feed
  opened on a word marked *known*.
- `store-budget.test.ts` pins all four; the streak tests now drive a save or a grade.
  `npx vitest run`: 1,588 pass; the 3 failures (`inflections.test.ts` ×2,
  `rulings.test.ts` §5) fail identically on the `panel` base without these changes.

**UI/UX & accessibility (panel 03).**
- **The Üben card: one swipe grammar.** A horizontal swipe now *turns* the card, in
  either direction, and never grades. On the feed the same drag opens a word's entry
  ("show me more"); here it used to write `Rating.Good` — the scheduler's strongest
  signal from the gesture the feed trains as the weakest.
- **Grades on the back.** A reviewed card shows one *Show answer* until it is turned; the
  four verdicts, with their intervals, appear with the answer. First-sight cards keep
  their two grades on the front, because that front already shows the meaning. Both
  states share one grid cell, so the card never changes height on the flip; a grade key
  on an unturned card turns it rather than grading blind.
- **The card is readable to VoiceOver.** It was `role="button"` with an `aria-label`,
  which replaced the German headword with "Flashcard — activate to flip" and nested
  the speakers inside a button. It is a group named by its headword; the turned-away
  face is `aria-hidden` and `inert` (both faces used to be read).
- **Room for the card.** The header fits one row (flag moved to the back face, where it
  is a judgement made after reading), the stray hairline under the tab capsule is gone,
  and the acknowledgment moved onto the caption line. The card's `flex-1` had never had
  space to grow into — two content-sized ancestors (see LESSONS) — so it sat on its
  260pt floor; it now fills what is left (~258 → ~296pt on an iPhone 17 Pro in Safari,
  simulator-measured) and an overflowing face fades at the bottom instead of cutting a
  line in half.
- **Contrast, guarded where it was not.** `palette.test.ts` checked txt/dim/accent only.
  Light `green` (4.32 on bg, 3.98 on panel2), `der`/`das` on panel2 (4.34/4.20 — search's
  dictionary headwords) and `a2` (4.47) are darkened on the same hues, and every status,
  gender and CEFR ink is now tested on every ground, plus green/green-d and
  red-txt/red-d.
- **IPA in one face.** Plex Mono's `unicode-range` stops before the IPA block, so ə ʁ ː
  rendered from a fallback font glyph by glyph. `.ipa` uses the system sans, draws the
  slashes once for every surface, and is `aria-hidden` (a screen reader spells IPA as
  glyph names; the speaker is the accessible pronunciation).
- **Layers give focus back** to what opened them, and `#main` is `inert` while a layer
  covers it. **Bilingual names** are built from content with an inline `lang="de"`, so
  the German word in "Hear *Erlaubnis*" is no longer read in an English voice.
  **Reduced motion:** `MotionConfig reducedMotion="user"` at the root; the recap's
  numbers and the typed-answer correction no longer enter from `opacity: 0`.
- *Left for later:* `Placement.tsx` still has five opacity-0 entrances (named in the
  guard); the search sheet's nested speaker spans (36/32px, `aria-hidden`) and the
  feed swipe hint's 28px × are unchanged.

**Product design & IA (02).** *Why:* the loop is *browse → save → Üben teaches what you
chose*, and the screens carried only the first two thirds of it — saving said "Next
session will teach this" and offered no way in; the logo labelled *home* went to Üben;
every scoped session's Back went to Themen whatever had opened it.

- **A ready slot in the feed** (`lib/feedSlots.ts`, `Feed.tsx`). "N words ready · about
  M min" — saved words first, then due reviews, from the day's briefing and capped at
  the session ceiling — starts a session of exactly those, with "or listen on a walk"
  beside it. It is a slot, not a room: it grades nothing, carries no `data-word`, and
  the app still opens on a word. Placed at `READY_AT` when something is waiting, or two
  slots ahead once the day's save goal is met; it never moves while it could be on
  screen and never unmounts once placed, because either would shift the feed under a
  thumb.
- **The feed keeps its place** for the page's lifetime, anchored by word id, so leaving
  for a session, a deck or a sheet returns to the same word. Re-tapping *Wörter* (or
  the logo) goes to the top. A new visit still opens on a new word.
- **One root.** The logo goes to the feed; the guided first run ends on the feed rather
  than in a second session.
- **Back returns to origin.** A scoped session's arrow names and returns to the surface
  that opened it (Wörter, Themen with its deck, Fortschritt), instead of "Back to
  Wortschatz".
- **The news-topics question waits for a reader**: A2 placement or 300 known words (a
  judgement, stated in the code). Topics stay choosable in Profile at any level.

**GTM (panel 10): reports reach somebody, and arrivals are countable without telemetry.**

- **Why.** A vocabulary app's quality system is its card reports, and every one of
  Lexi's ended in a drawer: the flag lived only in the Üben header, stored
  `{id, term, at}` on the device, and Profile said "send it on" without naming anyone.
  The repository had never received an issue. And the only honest launch measure a
  no-telemetry app has is the host's own request log — which needs a way to tell one
  post's arrivals from another's without the tag travelling anywhere.
- **The report path** (`lib/report.ts`, `components/ReportFlag.tsx`). The word's entry
  sheet — what the feed's ⓘ, search and the reader open — ends in *Something wrong with
  this card?*: it flags the card locally (as before, so it still rides the backup) and
  offers one chip per problem, each a link to a prefilled GitHub issue (card id,
  headword, what looks wrong, build sha). Two issue forms in `.github/ISSUE_TEMPLATE/`;
  `report.test.ts` reads them and fails if a prefilled key is not a declared field.
  *Cards you flagged* gains *Report on GitHub* for the list and per row; *Words Lexi
  didn't have* gains *Suggest on GitHub*, carrying the sentence each word was met in
  and never promising it will be added. URLs are capped under GitHub's length limit,
  dropping from the least-asked end with an "…and N more" line.
- **Deliberately not done.** No `mailto:` fallback: the repo publishes no contact
  address, and choosing one is the owner's call. The Üben back face is not touched here
  (panel 03 owns `Review.tsx`); its flag reaches GitHub through Profile's list, and
  swapping it for `<ReportFlag word={item.word} />` is one line at merge.
- **`?ref=`** (`lib/ref.ts`). A link tagged `?ref=r-german` is counted by the host's
  request log and nowhere else: the tag is removed from the address bar on arrival
  (`replaceState`, so Back does not return to it), never stored, never sent, and so
  never bookmarked, installed or re-shared under the wrong channel.

**App stores (panel 09): store-ready without submitting anything.** *Why:* the plan
the panel converged on is web first, a Play TWA next, and iOS (Capacitor, with the
bundle inside it) only under stated conditions (`docs/STORES.md`). Each of those needs
the same groundwork: one mark, a complete manifest, a way to build a copy that carries
only what a store may carry, and listing text nobody has to trust by eye.
- **One mark, derived.** The PNGs iOS puts on the home screen, and that link previews
  unfurl, were still the amber L of the terminal identity retired on 2026-07-28, under
  a cyan-on-navy `icon.svg`. `npm run icons` (`scripts/icons/`) now renders every PNG
  from the SVG. It is a signed-distance rasteriser for the four rounded rects the mark
  is made of, with no new dependency, and it throws on any element it cannot draw.
  The set:
  - a full-bleed opaque apple-touch-icon (iOS masks it, and transparency shows black)
  - `any` 192/512
  - maskable 192/512
  - an opaque 1024 for the App Store

  `raster.test.ts` compares every file's *pixels* with a fresh render, checks the
  maskable mark sits inside the 80% safe zone, and checks the 1024 has no alpha.
- **The manifest, completed.**
  - `id` is pinned to the identity existing installs already have. With no `id`, a
    browser keys the app on `start_url`, and any other value would make every
    installed Lexi a different app.
  - `purpose` is on every icon.
  - Three labelled narrow screenshots, for Chrome's richer install sheet. They are
    cropped from the panel's simulator shots, with no Safari chrome.
  - A **Start a walk** shortcut to `/?walk`, pinned against `App.tsx` by a test.
- **Store copies** (`lib/platform.ts`, `VITE_STORE_BUILD=1`).
  - What a store copy leaves out:
    - Stories, until a publisher grants permission in writing (App Store 5.2.2 asks
      for proof).
    - The tutor, which has no surface without stories.
    - The support heart, which reads as a donation ask (3.1.1).
  - A bundled build takes relative asset URLs; its `index.html` references
    `./assets/…`.
  - A Play TWA *is* the website, so it is recognised at runtime by the
    `android-app://` referrer of its first navigation, remembered for the session.
  - The checks sit at three entry points only: the feed's story loader and topic
    question, Settings' topics and tutor sections, and Profile's link. The web app
    loses nothing, and no stored choice is touched.
- **Listing text under test** (`store/listing.json`). `listing.test.ts` fails on:
  - a field over its store's limit
  - a keyword repeating the name or subtitle
  - a competitor or exam brand
  - any mention of stories or the tutor
  - "offline" in the Play copy (a TWA's dictionary shards arrive on first use)
  - any number that is not a floor the corpus in this tree meets

  Measured today: 10,078 taught words and 93,046 dictionary entries. A store build is
  40.4 MB on disk, 29 MB of it the dictionary shards.
- **Caught while building:** the first draft said a store bundle would not *contain*
  the story code. A build showed the minifier keeps it: the checks are calls, and
  calls are not inlined. The code is unreachable, not absent (LESSONS).
- **Left for the owner** (`docs/STORES.md`):
  - the domain and name, before any packaging
  - the store accounts (US$99 a year, US$25 once) and Play's 14-day, 12-tester closed
    test
  - `assetlinks.json` with the signing fingerprint
  - the privacy and age-rating questionnaires
  - store screenshots at 6.9", recaptured after the Üben rebuild
  - publisher permission letters

#### Finance (08) — what Lexi costs, measured, and two money claims that were guesses

**Why.** Lexi had no statement of what it costs or who pays, a "Support Lexi's
development" link that opened the repo front page, and two numbers about money on screen
that nothing had measured: the tutor's "a day's reading and writing costs cents", and an
HD voice that "downloads once (~25 MB)". A local-first app's costs are almost all borne
by someone other than the owner — the learner's key, the learner's data plan, public
services — and the page that says so has to be as honest as the app's other numbers.

- **`scripts/costs.ts`**, the instrument, committed first: the first-visit payload (asset
  and data lists parsed from the build and from the code that fetches), on-demand shards,
  change-days from `git log`, the deploy upload against Vercel Hobby's CLI limits, and two
  labelled models. `--live <url>` measures the wire from the host and from the voice CDNs,
  reading every voice URL out of `lib/tts.ts`.
- **`docs/COSTS.md`** — who pays for what; 884 KB on the wire before the first word;
  5.1 MB a month for a learner who opens Lexi daily (modelled), ~19,500 of them inside the
  free tier; why walk mode renders on the phone (every clip pre-rendered is 194.7–710.2 MB
  against a deploy with 61 MB of headroom); what would change the bill (any payment
  needs Vercel Pro; donations do not); the Prototype Fund window (1 Oct – 30 Nov 2026);
  how to help; the owner's checklist before taking money.
- **The tutor no longer promises "cents"** (`AiSettings.tsx`); it says the provider bills
  the key per request and shows the spend. Showing tokens per call needs `ai.ts` to keep
  `usage` — listed as a gap, not done here.
- **The HD voice says ~75 MB** (`VoiceOffer.tsx`, `Settings.tsx`): 74.6 MB measured on the
  wire, a 63.2 MB model plus runtime. Walk mode's English voice is another 63.5 MB. The
  five-minute download timeout (`useHdVoice.ts`) was sized for 25 MB and is flagged in
  place, not changed.
- **The support link says where it goes** — "What Lexi costs, and how to help", to
  `docs/COSTS.md` — and `.github/FUNDING.yml` is a commented placeholder, so GitHub shows
  no Sponsor button until an account exists behind it.
- **A correction to the panel's own review, in LESSONS.** It counted 28 `cards.json`
  commits as 28 re-downloads; they fell on 4 days, and a learner re-fetches once per
  deploy, not per commit. The review's ceiling for the free tier (3,000–8,000 daily learners)
  was low by two to six times.

**Marketing (panel 07): what a stranger reads first is true, current, and leads back.**

- **Why.** Everything a person meets before opening Lexi described an older product.
  The meta description said *6,500 words* on a corpus of 10,023, typed by hand and
  never re-read; the link preview was the app icon — the amber terminal mark retired in
  July — at a relative URL most unfurlers drop, with alt text describing a third mark;
  the share card drew the retired treemap in the retired palette under a retired
  tagline and carried no link at all; and the README, which is what a search for Lexi
  actually returns, opened on an internal ruling with no link to the app.
- **Counts stamped, not typed** (`lib/publicCopy.ts`, `scripts/marketing/publicCopyPlugin.ts`).
  `index.html` carries `LEXI_*` tokens a Vite plugin fills at build from the shipped
  data — word cards minus the filtered grammar cards, and the dictionary manifest's
  `n` — rounded *down* to the thousand with a `+` (*10,000+*), which is exactly true
  and survives every batch until the next thousand. An unknown token fails the build.
  The origin comes from one constant, `PUBLIC_ORIGIN`, still the Vercel URL:
  `og:image`/`og:url` are absolute, the card is `summary_large_image`, and there is a
  canonical link. Tests fail if a count is typed back into the meta tags, if the
  README's headline counts drift from what the data says, or if the copy claims
  *nothing leaves your device* — false once stories, the tutor and lookups exist; the
  claim is now *no account, your progress stays on your device*.
- **The link preview is the sky** (`public/og.jpg`, `npm run og:image`). Every word
  Lexi teaches, sown with `lib/sky.ts`'s phyllotaxis in frequency order, brightness by
  commonness — the caption says so, because there is no learner in a link preview —
  beside the tagline and the address. No count is drawn into it, so it cannot go stale.
  Colours are read from `index.css`'s dark block; rasterised with macOS `sips`. JPEG
  (138 KB), because the PNG was 760 KB and previews are commonly dropped above ~300 KB.
- **The share card is the learner's sky, at night, with the way back on it**
  (`lib/sharecard.ts`). WordSky's own model and painter (`paintSky` gains an optional
  colour resolver; default unchanged), every word known across *all* levels — a
  filter must not shrink a brag — the recall count as its own line, the tagline and the
  address; the share payload carries text and `?ref=share`, which GTM's `lib/ref.ts`
  strips on arrival. No CEFR letter: a brag card cannot carry PathCard's *this is not
  an exam result*. Closing the share sheet no longer falls through to a download.
  Shareable from Fortschritt too (*Share your sky*, under the legend), not only the recap.
- **README and the welcome slot.** The README now opens on the tagline, the two counts,
  the live link and the sky; says who Lexi is for (English speakers living with German,
  A2–B2, beside a course rather than instead of one); makes six claims each sized to
  the code; and compares itself to Duolingo, Anki and LingQ including what each does
  better. The welcome slot says the feed tests nothing until asked, glosses *Üben* the
  first time it appears, and makes the privacy promise at its true size.
- **Owner decisions, not made here.** The name and the domain. "Lexi" is crowded in
  exactly this category (panel 06, 07, 09), and in a local-first app the origin *is* the
  learner's account — IndexedDB does not follow a move — so it is cheapest to decide
  before any public post. When it is decided it is `PUBLIC_ORIGIN` (or
  `LEXI_PUBLIC_ORIGIN`), `npm run og:image`, and the README link. Phone screenshots for
  the README and the stores need a real device or the simulator in standalone mode
  (panel 09's storyboard); the ones from this review show Safari's address bar.

### Shipped 2026-09-25 — Ten thousand words

**Why.** The owner asked for the corpus to reach 10,000 cards, filled from what they
actually read and write rather than from a generic list: "review my Claude history …
or look through my laptop files for the sort of content I consume and the lexicon I am
trying to convert."

- **6,844 → 10,023 word cards** (6,954 → 10,133 in all), in 18 gated batches
  (`scripts/authoring/batches/2026-09-25-tenk-*.json`). Every card went through
  `authoring:new`; gender, plural, part of speech and IPA are de.wiktionary's, and
  every example contains a real inflection of its headword by the app's matcher.
  New cards by level: A1 5 · A2 138 · B1 427 · B2 896 · C1 1,662 · C2 51. By part of
  speech: 1,814 nouns · 674 verbs · 636 adjectives · 55 adverbs.
- **The gap miner** (`scripts/authoring/gap-candidates.ts`). Credits every token of the
  Leipzig top-120k and OpenSubtitles lists, plus any `--list name=path` word list, to a
  lemma through the dictionary shards; drops what the corpus already resolves (including
  plural-headed cards like *die Ersparnisse*); filters names, abbreviations and
  variants; writes a ranked TSV. The queue was tiered: the owner's interests first
  (motorsport, games, investing, immigration and admin, career, AI, art, Cologne), then
  words from their history, then their German documents, then an English life lexicon
  mapped through glosses, then pure frequency — which turned up real everyday holes
  (*Journalist, aufwachsen, Kita, Virus, Rucksack, Ofen, Zeitschrift, Schere, Torte,
  Umweg, Feierabend, Wortschatz, Aussprache*).
- **Sources, and what was not used.** 636 Claude Code messages and 562 Cowork messages
  from this machine, and word *counts* from ~270 documents on the Desktop, Downloads and
  Documents. Personal documents (tax, identity, immigration) were read as aggregate
  counts only; **no text from them is in any card**, which matters because the corpus is
  open source. **claude.ai web chats are not stored locally** — an account data export
  (claude.ai → Settings → Privacy → Export data) can be fed to the same miner as a
  `--list`.
- **Follow-ups in the same pass.** 39 mass nouns whose Wiktionary plural is technical or
  misleading (*die Schachs, die Hardwares, die Sekte* for Sekt) are `nur Singular`;
  `freq.json` re-ranked (7,534 of 10,023 cards, 75.2%; A1 86.4%); *Gift* joined the false
  friends now that it has a card; one form ruling (*der Pole* / *der Pol*).
- **Not done.** The level mix is the opposite of what backlog #6 asks for: the A1/A2
  bands were already nearly full, so the new cards are mostly B2/C1. The per-level
  done-when was not re-measured.

### Shipped 2026-09-25 — Dein Deutsch: progress you can see

**Why.** The owner asked for the app to be far more beautiful and animated, and for a
picture that lets a learner *experience* their progress and the process of learning.
Fortschritt answered "how am I doing?" with a number, a treemap and a table — all true,
none of them looking like a language being learned.

- **The sky** (`components/WordSky.tsx`, `lib/sky.ts`, `components/skyPaint.ts`).
  Every word Lexi teaches — 6,844 today — is a point, sown like sunflower seeds
  (golden angle, radius ∝ √i) in order of frequency, so the centre is the German in
  every sentence and the rim is the German met once a year. A studied word is lit.
  In the memory lens a known word is **as bright as FSRS says you'd recall it today**
  and **as large as how long it will last** (stability, log-scaled to a year); words
  below the retention target breathe, and "Relight the N fading words" studies them.
  Words reviewed in the last day glint. Level and der·die·das lenses recolour it — the
  gender lens shows, honestly, that the commonest German is not nouns.
- **Coverage rings.** The 100 · 500 · 1k · 3k commonest words are rings, each with an
  arc that closes as its words are lit and a label (`1k · 91%`) — the number a reader
  actually cares about, drawn where it lives. Floored, so 99.6% never says 100.
- **Replay.** Your review history as a seven-second time-lapse: each word lights on
  the day you first met it, the camera starts close on your first words and pulls back
  as the vocabulary widens (framed on the 92nd-percentile radius, so one rare word met
  early does not throw it out), and it ends on the whole sky, dark part included.
  Plays once a day on its own, when the sky is first on screen; a tap skips it.
- **One word's memory.** Tap a star: its gloss, rank, recall today, and the sawtooth —
  its memory curve rebuilt from your own reviews, falling between them, jumping back
  at each, each fall slower than the last. That is the spacing effect, drawn from the
  learner's own data. The axis runs from 100% to just under the lowest point reached,
  labelled, because on a 0–100 axis FSRS's ~90% reviews make the whole thing a flat line.
- **The recap sky** (`components/MiniSky.tsx`). The session recap now shows the same
  sky, small, with every word from the session ringed; each flares in the order met,
  then they glint. The study loop and the progress picture finally touch.

**Held to DESIGN §7.** Nothing animates content into view: every frame is a correct
sky, flares and glints are additive, the replay is timestamp-driven with a timer
backstop, and all of it is still under reduced motion. The finished sky is cached, so
idle frames are a blit plus a few hundred arcs; a full repaint measured 17 ms at
560 px / 2× DPR and 8.5 ms at phone size.

### Shipped 2026-09-24 — Stories in the feed

**Why.** The owner reached B1 and stopped opening the app. The feed made meeting words
effortless and it was still German *as a subject*; what the owner reads about anyway —
economy, tech, politics, immigration, motorsport, games, art, work — was nowhere in it.
VISION records the decision and what changed; this records what was built. *(The first
version of this work was built on a stale `main` and briefly deployed over the glass
production build — see LESSONS, "The tree you were handed", and its 2026-09-24
addendum. This entry is the port onto the real product.)*

- **A story every five words** (`components/reader/StorySlot.tsx`, `views/Feed.tsx`).
  Full-viewport, like a word: the publisher's photograph behind a glass card with the
  headline in the headword serif, a slow push-in that is off under reduced motion, and
  — once the text is on the device and the learner knows at least half of it — how much
  of it they know. Stories are round-robin across the learner's topics, each filed
  under its *most specific* topic, so three stories about one war do not arrive in a
  row and a citizenship story arrives as Immigration rather than Politics. They carry
  no `data-word`, so the dwell observer never sees them: **the feed still never grades.**
- **Topics are chosen in the feed**, in a slot after the fourth word (`TopicSlot`), and
  edited in Settings (`NewsTopicsSettings`). Eleven: economy, politics, immigration,
  work & careers, tech & AI, motorsport, video games, art & culture, science, sport,
  and DW's slow news with audio.
- **Sources** (`lib/news/`): tagesschau's API (full text), SRF (RSS + article pages,
  full text, the motorsport coverage), DW *Langsam gesprochene Nachrichten* (transcript
  + mp3) and heise (teasers) — the publishers whose endpoints a browser may read.
  Everything is fetched by the learner's browser and cached on their device; nothing is
  in the repo or the build. Tagesschau's 60-requests-an-hour limit is enforced at 45.
  Parsers are tested on hand-written fixtures in each source's shape — a publisher's
  text in a public repo would be publishing it.
- **The reader is a layer over the feed** (`ArticleLayer.tsx`), so closing it lands on
  the slot you left. The meter (known %, what Lexi can teach you, what to look up,
  names not counted), read-aloud (HD voice when on; DW's own audio when there is one),
  and the text with every word tappable — a roving tabindex, so the keyboard can do
  what a finger can.
- **Tap a word** (`WordSheet.tsx`), and DICTIONARY.md's rule decides the answer. A
  **card**: Save (a bookmark whose provenance is kept — Üben's reason line now reads
  *You saved this from „headline“*), Practise (the word drill), Entry (the word
  detail). An **entry** from the offline lexicon, visibly not a card: *Note this word*,
  which now keeps the sentence it was met in and the article it came from, for
  whoever authors it. A **compound** the matcher could only decompose is named as one
  and looked up whole — it never borrows its head's gloss.
- **Write back** (`Respond.tsx`): *Was denkst du?* — two to four sentences, typed or
  dictated (asking first, because the browser's recogniser sends audio to its maker),
  with up to three content words from the article to try. Kept in a journal.
- **The optional tutor** (`lib/ai.ts`, `components/AiSettings.tsx`): bring-your-own-key,
  Anthropic (official SDK in browser mode, a lazy chunk) or OpenRouter. Explains a
  sentence; corrects a write-back with minimal edits, each named, a natural version and
  one thing to practise. No score, no FSRS effect, never a card field. Verified end to
  end with an invalid key on both providers; **not yet exercised with a live key**.
- **Names leave the meter when the dictionary says so** (`lib/wiktionary.ts`,
  `lib/news/names.ts`): de.wiktionary categories, 50 titles a request, cached forever;
  a token with no page counts unless it is short, has no noun suffix and contains no
  word the corpus knows. Measured on 11 live articles, the first version called eight
  real nouns names; the rule now errs toward counting.
- **The matcher, on news German** — diffed token by token against the previous version
  on 25 Tagesschau articles, every change read: *hoch*'s *hoh-* forms; Partizip I
  (*steigende*, *führenden*), which the compound rule had been reading as *das Ende*;
  compounds only for capitalised tokens (*zugreifen* is not *Zug* + *Reifen*); listed
  three-letter heads (*Wahltag*), which also fixed *Bundesamt* reading as *Bundes* +
  *Samt*; Swiss *ss* → *ß* for SRF; relative and demonstrative pronouns as function
  words. 21 tokens newly resolved, 12 wrong readings corrected, 5 wrong ones dropped.
  `npm run corpus:news` (new, committed): the top 1,000 Leipzig news forms resolve at
  **98.2%** and the top 3,000 at **96.0%**.
- **The meter** excludes web and mail address fragments, and dictionary-confirmed names.
- **Backups now carry `lexi.userwords.v1`** — every class-pack word, never exported
  before — and the reader's topics, reading log, saved-from provenance, journal and AI
  provider. Never the AI key (`store-backup.test.ts`).
- **Topic keywords match words, not fragments**: on 409 live articles the careers topic
  had matched *Hinter·gründ·e* and *Wett·bewerb*; every pattern now anchors at a word
  start, and none uses `\b` (LESSONS).

Main bundle 763.7 → 790.0 kB (228.5 → 239.2 kB gzip), measured at this branch's base
and head; the reader (23.6 kB) and the Anthropic SDK (198.6 kB) load on first use.
Tests 1,434 → 1,518.

---

### Shipped 2026-09-09 — The scheduler starts answering for itself

Three things, all found by asking what OpenAI's GPT-6 Astra release (2026-09-03) meant
for Lexi. It meant nothing directly — a frontier model is not a competitor to a German
trainer — but two ideas in it pointed at things already half-built here.

**Calibration: the ledger stops being write-only.** `logReview` has fired on every grade
since the ledger shipped, and `loadLedger` had exactly one caller in the repo — a test.
FSRS card state is a *compression* of a review history the app was keeping and never
reading. So `review()` now records what the scheduler **predicted** before it learned
the answer (`r`, plus the `s`/`d`/`e`/`st` it was computed from), and `Stats` gains a
fifth panel that compares the prediction against what happened, banded by confidence.

Recording `r` at grade time rather than recomputing it later is the whole point: a
prediction only means something as a claim made *before* the outcome, and re-deriving it
afterwards from stored stability would silently re-date it to today's parameters.

**It is the one panel on that screen that measures Lexi rather than the learner**, and
the one number in the app that studying more cannot move. Pick only easy cards and the
predicted column rises with the actual one; the gap, which is the whole reading, stays
where it was. That is the mechanical-rabbit test — see COMPETITIVE-RESEARCH §4 — pointed
at Lexi's own scheduler instead of at LingQ's counter.

> **The summary line had to be rewritten before it shipped.** It first read the *pooled*
> numbers, and on the first real data that produced *"the scheduler is calling it about
> right"* — 84% predicted against 83% actual — printed directly under a row reading 97%
> predicted against 87% actual across 120 reviews. Averaging an over-confident band
> against an under-confident one cancels them, and the cancellation is the exact failure
> the panel exists to show. It now reads the worst band, ranked by gap × reviews so it
> names the consequential band rather than the noisiest one. A summary that contradicts
> the table above it is VISION §3's "number that flatters" wearing prose.

Bands report `n` always and their rates only above 30 reviews; under that a band prints
a dash. A percentage over nine reviews is noise with a decimal point.

**The authoring gate gets a rulings file.** `verify.ts` refuses to write a card it cannot
verify, which is right — but it had no way to record a fact it *could not look up*, so a
word de.wiktionary has no page for was rejected on every run for ever and whatever a
maintainer learned about it stayed in a session transcript. `scripts/authoring/verify-rulings.tsv`
is where that goes now, in the manner of `pos-rulings.tsv` and `gender-audit.tsv`.

The boundary is the safeguard, and it is structural rather than promised: a ruling is
merged **only into a gap** — no page at all, or a page stating no gender — so it is not
possible for the file to overturn something the dictionary actually says. A contradiction
is still a hard reject, and an unreachable network still is too, because not knowing is
not the same as silence. Every row needs a citation and a date, a malformed row is an
exception rather than a skipped line, `--report` prints ruled facts as their own class so
one can never read as machine-verified, and `corpus:validate` fails on a ruling that has
drifted from the card it was written for. This does not reopen the 2026-08-11 decision;
it gives it somewhere to put what it cannot check.

**And a guard against a bug that was already fixed.** An older tree had a literal NUL
byte in three files — pasted where an escape was meant, as a Map-key separator — which
makes `grep` and `rg` classify the whole file as binary and return *no matches, exit 1*.
For as long as it was there, every repo-wide grep silently skipped the state store, and
reported clean. All three are clean now, which is precisely when the check is worth
writing: `src/lib/text-files.test.ts` walks `git ls-files` and fails on any control byte
outside tab, newline and CR. Proved by injection before being trusted.

**Corrected while checking, and worth its own line:** BACKLOG's parked AI-tutor entry
claimed `lib/ai.ts`, an OpenAI-compatible client and four `store.ts` accessors survive
for build-time enrichment. None of them exist, and `enrich-llm.ts` / `polish-llm.ts` were
0-byte files with no npm script pointing at them (now deleted). **Lexi ships no LLM code
at all** — the refusal is enforced by absence, and the generator is a Claude session
following `card-authoring.md`. So the quality floor is set by `verify.ts` and not by the
model, which is why a better frontier model raises batch yield and cannot lower the bar.

### Shipped 2026-09-09 — Sag es, a pronunciation game, and the ruling it had to survive

From a meme: a word arrives, you say it, and whatever the recogniser heard is printed
**over the top of the word**. `JUNE` across `JANUARY` is the joke and it is also the
whole of the feedback — the app shows what the machine heard and lets the learner
judge it. There is no tick, no cross and no score.

It had to survive the ruling made hours earlier in the same day. VISION open decision
8: *speech is not scored*, because a pronunciation score a machine cannot stand behind
is the pretence commitment 3 forbids. The game does not reopen it. **A miss says the
word was not caught, never that the learner mispronounced it** — the users are
non-native speakers and the recogniser is the less reliable party in that exchange —
and no FSRS card is ever written, exactly as the feed writes none.

**It is also the app's first exception to local-first.** Web Speech runs on Apple's or
Google's servers; there is no in-browser option. So it is a place you go rather than
something you meet: entered from the session recap, never woven into a session, and
disclosed in Lexi's own words *before* the microphone opens. iOS then shows two prompts
of its own — Speech Recognition, then Microphone — and Lexi's line is the one that
comes first.

#### Revised the same day: a word never expires

The first cut gave every word a deadline and let it go past. That is the meme's shape
and the wrong shape for this app — **a word that expires is the recogniser's failure
charged to the learner**, which is the one thing the game exists not to do. So the
pressure moved up a level: **the run has a clock, a word does not.** One minute, the
score is words cleared, and a word that will not be caught costs time rather than a
mark. You race a clock; you never fail a word. Skip is free and clears nothing, because
charging for a skip charges the learner for the recogniser refusing a word.

And the word now **fills up as the recogniser closes in** — the only feedback while a
word is live, painted with `background-clip: text` over a double-width gradient so the
fill is a background-*position* and can be transitioned (animating a gradient stop does
not interpolate). It is a high-water mark: a gauge that falls back when you say a
second thing is reporting noise as failure. A hit fills it completely whatever the
string distance says, because `alternative` and `phonetic` hits can land under the
fuzzy floor and a word that counted must not read as three-quarters right.

**And it is reachable.** It was offered from the session recap alone — behind the most
expensive door in the app. It is now in **Themen**, under the text scanner, on the
surface that lists things you can do.

#### Built as four pieces so three of them need no microphone

`asr-match.ts` (normalisation, Kölner Phonetik, Levenshtein, one `verdict`),
`asr.ts` (the recogniser behind one door), `sages.ts` (the round as a pure reducer) and
`SagEs.tsx`. Only the second touches audio, which is why the game could be built while
three of its four empirical gates were still unmeasured — see `docs/SPEAKING.md`.

#### What the phone found, and nothing else could have

**The clock ran through the permission dialogs.** iOS shows two system prompts between
Start and audio arriving, and the first version started its track at `listen()`. Driven
on the Simulator, a twelve-word run was **on word 8 by the time the second dialog was
answered** — seven words missed, none of them by the learner, from Lexi's own clock.
The exact failure the game exists never to produce, arriving from the one place nobody
was watching. The track now holds until `onaudiostart`, armed once per run rather than
per session, with two fallbacks for engines that never fire it.

**Pattern cards were in the word pool** — the lookahead was showing *Ich kann lange
schlafen.* A sentence fails the overlay, which prints one transcript across one word,
and the deadline, which is sized for one utterance.

#### The playable set is not a CEFR band

The handover's plan was to filter the corpus by what the recogniser can catch. That is
backwards: it would let Apple's and Google's language models choose Lexi's curriculum.
The filter is a property of the *word* — **one content word of two or more syllables** —
because **313 of 1,170 A1 cards are monosyllabic and 129 are function words**, and `so`
said alone is a coin flip for any recogniser. That leaves **5,576 of 6,844 cards**
playable, A1 783 and C2 158.

#### And the probe that decides the rest

`npm run probe:asr` measures latency, substitution and the n-best list on a real
device. It is served on **localhost only**, because the speech API is *absent* rather
than blocked outside a secure origin — so a Mac's LAN address makes the page look
broken instead of refused, and the iOS Simulator sharing the host's network stack is
what makes a real iOS Safari able to reach it. Gate 0 is answered: iOS Safari 26.5 has
`webkitSpeechRecognition`. Gates 1–3 need a human and are marked as unmeasured
throughout rather than guessed.

---

### Shipped 2026-09-09 — six questions ruled, and the two that turned out to be engineering

Round 4's Track E was six questions the anchor document had to answer. Each arrived as
a question with an assertion inside it. **Each premise was measured before it was
argued, and three of the six were already false** — which is the reason this entry
exists at all, because two of those three would have produced work against a defect
that no longer existed.

The rulings are in [VISION.md](VISION.md) under *Six questions, ruled*. What follows is
what changed in the app.

#### The teaching order was sorting on a signal that was not there

`firstRunIds` and `buildBriefing` order fresh picks by CEFR band, then by frequency
rank. Correct, and it could not work: `freq.json` was projected from
`provenance.json`, which carries a rank only for cards that were **discovered
through** a frequency list — a rank for the cards that needed one least. It covered
**87 of 1,170 A1 cards**, and not one of `sein`, `haben`, `werden`, `gehen`, `Zeit`,
`Kind`, `nicht`, `ich`, `gut`.

`byFrequency` sorts unranked cards last, so all of those fell into a tail ordered by
nothing but position in the build, and `grillen` was introduced **70th** against `sein`
at **118th** — the Round 4 persona complaint, surviving the fix written for it.

The ranking that fixes it was already in the repo. `npm run corpus:freq` now projects
the **Datengeleiteter Kernwortschatz Deutsch** reference that `corpus:kernwortschatz`
has measured coverage against all along: **80.0% of the corpus and 86.3% of A1**, up
from 29% and 7.4%, with `sein` at 4 and `grillen` at 8,451.

- **`gesamt`, not a blend.** The reference is four register rankings and their
  disagreements are the point of having four; averaging them would invent a fifth that
  nobody validated. The scale-mixing that remains is bounded by use — the sort is band
  first, so a rank is only ever compared against cards of the same level.
- **The tail is offset, not merged.** 171 cards carry a provenance rank and no
  reference rank, and printing them says what they are: `der Berliner` (521), `der
  Wiener`, `der Hamburger`, `die Bundespolizei`, `der Schiedsrichter`. Demonyms and
  newswire — the same class `corpus:candidates` now filters out of the authoring
  queue. They keep their rank *behind* the reference rather than ahead of the core.
- **44 KB gzipped instead of 16**, fetched in parallel with `cards.json` on the boot
  path. A real cost against a track that spent itself buying bytes back, and the right
  trade: the alternative is a scheduler that teaches `so` before `sein`.
- **First shipping use of that reference**, so `ATTRIBUTIONS.md` §6 changes from *"what
  ships: nothing"*. Obligation already met — CC BY-SA 4.0 into a corpus that is already
  CC BY-SA 4.0 — and named out loud because a ranking is somebody's work even when it
  is closer to fact than to expression.

#### Frequency rank and drillability are different properties

With the ranking fixed, straight rank gave a first twenty of `sie · auf · sein · aus ·
auch · stehen · so · sollen · sagen · er …` — correct German, correctly ordered, and
**no noun until position 22**. Two of the scheduler's three drills are properties of
nouns, so `eligibleModes` was empty for every card in the opening session: the app
could ask exactly one kind of question on the day it most needs to show what it is.

A hand-picked first ten would rebuild the syllabus deleted on 2026-09-05, so nothing
picks a card. `firstRunIds` states a property the **session** must have — *it must be
able to ask every question this app asks* — and fills it from the same frequency list.
A third of the opening, and only the opening. One tiebreak rides along on the same
grounds: a gender the session does not have yet beats one it does, because rank alone
reserved `das Ende` (25), `das Jahr` (43) and `das Geld` (55), and a first gender drill
whose answer is always *das* teaches *das*.

The opening is now `sie · auf · sein · aus · auch · stehen · so · das Ende · die Arbeit
· der Tag` — three genders, three plurals, and every card chosen by its rank.

#### A signal the scheduler acts on is a signal it names

The feed infers interest from 1200 ms of dwell and ranks the next fresh word by it.
The separation from grading was never in question and has its own tests. What was
wrong is that the app acted on the inference and said nothing — and it failed twice:

- `buildBriefing` distinguished *your saved words*, *words you kept stopping on* and
  the weak sector, wrote them into `Briefing.weakSectors`, and **nothing in `src/` read
  that field**.
- Every fresh card reached the queue as a bare `{kind:'fresh'}`, and `whyLine` returned
  `null` for it — while every other reason in the union spoke up.

`SessionReason` now carries *which* fresh, and the card says **"You saved this one"**
or **"You kept stopping on this in the feed"**. The line reports an observation and
never an inference about knowing or wanting, because the observation is all the app
has — and saying it is the only thing that makes the guess falsifiable by the one
person who can falsify it.

#### Lexi does not answer *am I ready?*, and now says so

The exam room was deleted on 2026-09-05 and nothing replaced the question it answered.
Rebuilding an answer would rebuild exam prep, so `PathCard` ends with one line instead:
these letters count the words you have studied here, they are not an exam result, and
Goethe's and telc's free *Modellsätze* are what can tell you. Silence was the worse
option — the app shows a CEFR letter and a lit-up level path, so it has made the claim
whether or not it means to.

#### Three refusals, on the record

- **A wrong answer is not explained.** 434 of 1,174 verb cards decompose onto another
  card, and it splits almost in half: 216 separable (`anrufen` = an- + `rufen`, true)
  against 167 inseparable, where the same rule says something false — `bekommen` "to
  get" is not be- + `kommen`, `erzählen` "to tell" is not er- + `zählen`. A check on
  the orthography cannot tell them apart, it is a rule of the language, and generating
  it would break commitment 5.
- **Distractors stay as they are.** The objection was that a four-option question is
  free. Swept over 2,282 cards, a reader who knows no German scores **24.4%** picking
  the longest option, 16.1% picking the one with the most words and 20.7% picking the
  shortest, against **25.0%** chance. Every shape strategy is at or below chance.
- **Speech is not scored.** Typed `recall` is the production this app can grade
  honestly; a pronunciation score a machine cannot stand behind is worse than none.

#### The file that makes a ruling inspectable

`src/rulings.test.ts` pins the properties the six decisions turn on. It began as the
*premises* of six open questions and caught its own subject moving twice in one day —
first when the premises were measured, then when the fixes landed. A question, and
then a ruling, is only as good as the state of the app it was made about.

---

### Shipped 2026-09-06 — the strip, the bank, and the boxes

Four days of work in one session, driven almost entirely by *sitting in the app as
ten personas and then on an actual iPhone*. Most of what follows was found that
way and could not have been found any other way.

#### One horizontal axis, with the word at the centre

    [ the entry ]        [ THE WORD ]        [ practice ]
                          the feed

Drag the strip toward what you want; **the opposite drag always takes you back**,
because the word never moved. That property is the whole point and it fell out of
choosing the geometry rather than bolting a dismiss gesture onto a sheet.

A word's entry and its practice used to be `fixed inset-0 z-[200]` portals to
`document.body` — opening either took away the search, the streak, the tab bar and
any sense of where you were, to show one page of text on a screen with room to
spare. They are layers inside the shell now (`#layer-root`, `z-40`, under the bars
at `z-50`). The frame never moves, which is most of what makes four surfaces feel
like one app.

The × became an arrow pointing at the word. A cross says "destroy this"; nothing is
being destroyed.

**Two fixes that only a phone could have surfaced.** The drag surface wrapped the
*content column* — capped at 560px and only as tall as the headword, its gloss and
the icon row — so a drag beginning in the empty space above or below hit the
section behind and did nothing. And the panels entered from 40px away and left by
*unmounting*: there was no exit animation to be twitchy, there was no exit
animation at all. `AnimatePresence` in the caller is what makes one possible.

#### `Card` now has exactly one job

It was the default wrapper for everything, which is why every surface looked like
every other surface and none of them looked like the feed. It keeps the study
surface — where "card" is the literal metaphor — and everything that was only ever
*grouping* moved to `components/ui/Band`: full-bleed rows separated by hairlines,
the negative margin cancelling the page gutter so a rule runs edge to edge while
the text still lines up with the heading above it.

Themen, Fortschritt and Üben all lost their boxes. Removing the session chrome's
box alone recovered ~80 vertical points, which on an iPhone was most of the
difference between the grade buttons being on screen and being under the tab bar.

#### Depth: one exercise became four, from a bank of nine

Most words offered a *single* multiple-choice question, because the drill list only
knew gender, plural and recall — and a verb has none of them until it is known.
Five more, each testing a property of **the word**: `reverse`, `cloze`, `usage`,
`conjugate`, `degree`, `synonym`.

The VISION ruling holds rather than bends. Adjective declension and Kasus stay
retired because they are identical for every word; conjugation lands inside because
*which* verb is strong is a fact about that verb and nothing else.

Three findings changed the design:

- **Merging the banks flooded the session.** `reverse` and `cloze` apply to every
  card, so weaving them into `buildMixedSession` grew a drill onto every flip.
  `practiceModes` is now separate from `eligibleModes`.
- **The run slice cut off `recall`.** `[...first, ...middle, ...last].slice(0, RUN)`
  removes the pinned end first. Trim the middle.
- **212 cards cannot have a sentence gap** — phrases and separable verbs whose
  headword is not one contiguous token (*aus Holz*, *sich abwechseln*). `usage`
  exists for them, and is what makes the floor of three universal rather than 97%.

#### Seven fixes from driving the personas

- **A session is bounded.** `DAILY_DUE_CAP` bounds the flips at 60 and the builder
  weaves drills on top, so an uncapped day was however many items 60 words happened
  to generate: day two 30, three weeks in 35, and the learner returning from a month
  away — 189 due — was served **70**. The largest session in the app was landing on
  the person most likely to close it. `SESSION_CEILING` is 40. Pricing it in minutes
  was the first attempt and bounded nothing: the per-item estimates work out at ten
  seconds, so even 25 minutes allowed 150.
- **Coming back after a month says something.** It said nothing — 189 due, a 70-item
  session, and a "1-day streak" where a 30-day one used to be. `lastGapDays()` had
  been in the store with no caller. The copy for this lived on `Today.tsx`, deleted
  in the vocabulary refocus, so this is ground that was dropped rather than new.
- **Caught up is a state the app can say.** With nothing due, the learner was served
  29 fresh cards indistinguishable from owed reviews. `EmptyState` only appears once
  the *fresh* words run out too — inside a 6,700-word corpus, never.
- **Narrowing a level filter no longer looks like data loss.** Studying B2–C1, the
  C1 persona read "Words you know **0** of 1,659 · **0 seen**" beside a 120-day
  streak and an A1 bar at 39%. All true, and together nonsense.
- **The feed leads with words you have not met**, and no longer opens on the same
  one. It opened on *so* every time. Shuffling the briefing's fresh picks fixed
  nothing: once the due slice reaches `MIN_DAILY` the briefing returns **zero** fresh
  words and the feed falls to `rest[0]` — the most frequent unseen word, forever.
  `rest` is shuffled within bands of twenty; across bands the ranking is untouched.
- **One swipe grammar per surface.** The session coach marks taught "swipe … to
  grade" as a global rule while the feed one screen away uses right for the entry.
- **Six hearted words are reachable again.** Removing the ♡ preserved the rows, as it
  should; nothing told the learner they were still there.

#### The bookmark, justified

`savedWords()` had **exactly one caller in the whole app and it was inside the
store**. You saved a word, an icon filled, a counter moved, and the word vanished
into an invisible reordering of a session you had not opened. A mechanic whose only
feedback is a promise about the future is one nobody can evaluate — which is the
honest reason it felt like decoration, not the concept.

The counter is a button now and it opens the list, which ends in a session made of
exactly those words. That is why the graduation cap is not a substitute: the cap
means "teach me this now", which is the wrong answer on a bus.

#### The corpus and its two new layers

- **Phase 0 — the lookup layer.** 93,046 headwords across 232 shards of ~81 KB,
  nothing loaded at boot, one file per lookup. 68.9% of the Wiktionary extract is
  not a word — 253,151 inflected forms against 93,046 lemmas — so the forms became
  arrows taken from the structured `form_of` field.
- **Phase 2 — attested inflections.** 21,998 forms for 5,214 cards, 370 KB fetched
  after first paint. Coverage 87.5% → **88.4%** lit up without adding a card;
  `hab`, `hause` and `jungs` left the top-25 dark list.
- **Phase 1 — 180 new cards**, 6,520 → **6,700**, every one through `authoring:new`.
  A new `corpus:candidates` ranks what to author next by *news* frequency, because
  ranking on the merged list put a dubbing studio's vocabulary at the top.

`npm test` 662 passed · 51 files.

### Shipped 2026-09-05 — Lexi is a vocabulary app

The largest single deletion in the project's history, and the reason for it fits in one
line: **Lexi had become seven products sharing a scheduler**, and they competed with
each other for the twenty minutes a day anybody actually has. `docs/VISION.md` carries
the ruling; this is what it cost and what it bought.

#### The ruling

> **A drill earns its place if it tests a property of the word. It goes if it tests a
> rule of the language.**

Not a compromise and not "grammar is unimportant": in German a noun without its gender
and plural is a *half-learned word*, so `der Tisch → die Tische` is vocabulary. Kasus,
word order, the Perfekt and the Konjunktiv II are the language's rules, and teaching them
well is a different product.

**Kept:** gender · plural · recall (English→German, typed) · dictation.
**Cut:** conj · cloze · word order · transform · Kasus · separable · reflexive.

`recall` — the only drill that asks the learner to *produce* German — went from one of
eleven modes to one of four. PEDAGOGY's standing headline was that the app "measures the
receptive half of what it has already built the machinery to measure"; this is the pass
that acted on it.

#### What was removed

| | |
|---|---|
| The grammar room | `Practice.tsx`, `GrammarDrill.tsx`, `lib/grammar.ts`, `RulePanel.tsx`, `data/gexmap.ts`, `lib/redemittel.ts`, `public/data/grammar.json` (2.3 MB) |
| The exam room | `Exam.tsx` + 6 surfaces, 12 certificate papers, `lib/exam*.ts`, `lib/quiz.ts`, `lib/readiness.ts` |
| The observatory | `BrainRoom.tsx`, `components/Brain/*`, `lib/brain/*`, `public/data/brain-mesh.bin` (934 KB), `scripts/brain/*`, the `three` dependency |
| The rest | the typing race, the worksheet printer, class packs, the reading list, the tense-focus setting |

`views/Fundamentals.tsx` (1,504 lines, eleven modes) became `views/drills.tsx` (four
modes), absorbing the typed-answer widget and its grading from the deleted grammar drill
so the two surviving typed drills keep their umlaut folding, their guarded typo
tolerance and their hint ladder.

#### And the front door is a feed

*The reference apps' lesson — Monkey Taps' **Vocabulary**, and the Goethe-Institut's
**Vokabeltrainer** — and the sharper half of the pass.*

**Heute** was a greeting, a date, a streak, a placement nudge, a level strip, a goal
line, a backlog burn-down, a queued count, three short-session budgets, a preview of the
scheduler's reasoning and a Start button. Every one of those was true. Together they were
**a page whose entire job was to get you to a card** — so it was deleted by going there.

But not to a card. To **`views/Feed.tsx`**: one German word per screen, scrolled, with
the headword (article inked by gender), the IPA as a pressable pill, the meaning and one
example all present. The flip card is the right shape for a *test* and the wrong shape
for a *front door* — it demands a verdict from somebody who has not yet decided to study.

- **The feed does not grade.** Scrolling is not evidence, and a feed that marked words
  *seen* would hand the scheduler its strongest signal from the app's weakest event.
  Nothing in the feed writes an FSRS card.
- **Bookmark is the instruction.** `buildBriefing` now serves saved words ahead of its
  own weakest-sector picks — bounded by the same daily budget, so saving twenty words
  buys the front of the queue, not a longer one. Six tests pin it.
- **Favourites are separate and inert.** A list you curate for pleasure stops being
  pleasant the moment it starts assigning you homework.
- **The order is the scheduler's**: due, then unseen from your thinnest topics, then the
  rest of the level-filtered lexicon by frequency. The reference app shuffles; Lexi does
  not have to.
- **The welcome is the feed's first slot**, not a page in front of it. Scroll past it and
  it is gone.
- The numbers went to **Fortschritt** (level path, goal, backlog, placement nudge); the
  nudges went to the **end-of-session recap**.
- **There is no Start button anywhere in the app.**
- Five destinations → four, named in German in both bars: **Wörter · Themen · Üben ·
  Fortschritt**. *Wörter* and *Üben* are two halves of one loop and deliberately not one
  tab — browsing asks nothing and testing asks everything.
- This retired DESIGN §8's *two rooms* — the session as a full-bleed early return with no
  navigation. Right about density, wrong about chrome: **a room the app can drop you into
  cannot be a room you have to know how to leave.** §8 is now *Two moods, one room*.

#### Diktat went too

Same rule, one notch finer. Hear a sentence, type it — the only drill whose unit was a
**sentence** rather than a word, and the only one that failed silently on a device whose
speech synthesis was unavailable. `dictatable` and `TypeItem` stay (the thresholds are
the only written-down definition of a dictatable sentence, and recall types into the same
widget), so its return is one item component and one line in three lists.

#### Liquid Glass

*Apple's iOS 26 material, on an iPhone 16 Pro Max.* DESIGN §8·1 carries the full rule;
the short version is **glass is for chrome, paper is for content** — the floating layer
is translucent, the layer you read is not.

- **`.glass`**, one utility: a `color-mix` of `--color-panel` with transparency,
  `backdrop-filter: blur(22px) saturate(180%)`, and a specular rim (`inset 0 1px 0` of
  light plus a soft shadow). No new colour — a transparency of a token that existed.
- **The bars became overlays**, and that is the load-bearing half. They were flex
  siblings of the content, so there was nothing behind them to refract: a translucent bar
  over nothing is a grey rectangle. `absolute` now, with `--bar-t` / `--bar-b` on the
  shell paying for them in scroll padding, so a headword passes *under* the glass.
- **The tab bar is a floating capsule**, inset from all three edges, with the home
  indicator pushing it up rather than stretching 34px of dead glass along its bottom. Its
  selected state moved from a 2px rule across the top edge — a capsule has no top edge —
  to a recessed capsule under the active tab, which is the honest signal anyway: *a place
  you are*, not a boundary.
- **`--radius-xl` (22px)**, the container step. A floating bar wants a radius that reads
  as an object resting on the page; 16px at 430px wide does not. Nested controls are
  concentric.
- **Two alphas, both measured** — light 78%, dark 82%, because a dark ground has less
  luminance to lend and the same alpha reads as a smear. `palette.test.ts` composites
  each over both grounds a bar sits on and asserts `dim`, `txt` and `accent` clear AA on
  all four. **The alpha is a contrast decision wearing a taste decision's clothes.**
- **Two fallbacks:** no `backdrop-filter` → opaque; `prefers-reduced-transparency:
  reduce` → opaque. A translucent panel with nothing blurring behind it is not a weaker
  glass, it is unreadable type over a moving word.

#### A boot that could never finish

Found by running the app in an embedded browser that denies IndexedDB by policy:
`indexedDB.open` returned a request that fired **no event at all**, so `open()` awaited
forever, `idbGet` awaited `open()`, `hydrate()` awaited `idbGet`, and `main.tsx`'s
`Promise.all` never settled. The app sat on its boot splash indefinitely — no error, no
timeout, no reload prompt — while the localStorage fallback three lines away was the
correct answer the whole time and was never reached.

`open()` now races a 2s timeout, handles `onblocked`, catches the synchronous
`SecurityError` some denied contexts throw, and does not memoise a failed open (the tab
holding the old version may close). Two tests, both driving a fake `indexedDB` that never
settles. **A local-first app that cannot start is worse than one that starts without its
history** — the history is still on disk, and the learner can at least see something is
wrong.

#### Four defects found by driving it, not by the type checker

Each is the same shape — *a thing that was correct only because of something that no
longer exists* — and all four are in LESSONS with the rule each produced.

1. **The drill lost its name.** The mode pill was suppressed on a first encounter
   because the rule panel above already named the system. The rule panel went; the
   suppression stayed. A Diktat opened as a speaker button and an empty text box on the
   one card where the learner has never seen the exercise.
2. **A caption describing a different exercise.** The drill why-line ended "— now produce
   it" on all four modes. False on a Diktat, wrong about a gender item. Now per-mode,
   with a test that all four tails differ.
3. **`workingEdge`.** `store.studyLevel` exists because "highest level in the filter"
   resolves to **C2** for an unplaced learner. It reached `PathCard` and never reached
   `LevelProgress`, which renders the sentence — so an unplaced beginner's first view of
   Fortschritt was *"C2 means being able to…"* over six 0% bars. The working edge is now
   the highest focused level with any progress, falling back to the placement, clamped
   into the focus set. Five tests.
4. **Four files hold one colour, three had drifted.** The ground moved to warm paper on
   2026-08-26 in `index.css` alone, so the mobile status bar sat at the retired cool grey
   above a warm page and the installed PWA's splash was still **terminal black** — the
   identity §1 retired in July. All four now say `#eeeae3` / `#101619`.

#### Two more things went because their premise did

`SessionWhy` rendered *"what Lexi picked for you"* — the scheduler's reasoning, in the
scheduler's own words, **before you pressed Start**. There is no "before" any more. The
per-card `whyLine` it shared copy with is untouched and still the strongest sentence in
the app; it just says it in context now instead of twice.

`Reveal.Derivation` and `Reveal.Paradigm` — a formula for how a form is built, and the
six-person conjugation table shown on a miss — were the reveal layer of the tense, Kasus
and separable drills. Nothing left in the app has six persons to show.

#### What was deliberately *not* done

- **The corpus was not edited.** Its 110 `kind: 'grammar'` cards are filtered at load in
  one line of `data/index.ts`. The corpus stays canonical; reversing the decision is one
  line.
- **No learner's FSRS rows were deleted.** The `gex:*` and `gram:*` schedules are left in
  place, inert. The *migration walk* that carried them across an id change was removed;
  the data was not. Deleting a learner's schedules because a feature moved is the
  betrayal commitment 2 forbids.
- **Every retired hash still lands somewhere true.** `#/today` → the card (where its
  Start button always went); `#/read` → the text scanner (what survived of it);
  `#/practice`, `#/exam`, `#/print`, `#/brain`, `#/library`, `#/games` → Fortschritt,
  which is where the app now says what you keep getting wrong. Tested.

#### What survived because it was never about grammar

**The text scanner** — paste German you want to read, see what fraction you know, which
words are in the way, and study them — moved out of the deleted reading room into
Wortschatz as *„Wörter aus einem Text"*. It is not a reading feature: it is the app's
best answer to *which words should I learn next*, asked by the learner rather than the
scheduler. `lib/reader.ts` split: the i+1 sentence picker went with the room, the surface
index became `lib/surface.ts`, which is what keeps the typo guard from forgiving a real
German word.

#### Ten seeded learners on a real iPhone

*The same day, in Mobile Safari on an iPhone 17 Pro Max simulator — the closest
available to the 16 Pro Max this is built for.* `src/lib/devseed.ts` (dev-only,
`?seed=<persona>`, provably absent from the production bundle) constructs ten
learner states from a cold visitor to a C1 with a narrow filter, because the
surfaces that only exist in those states — the backlog burn-down, blind spots,
the recall track, "All clear" — are two thousand grades away by hand and had
never been *looked at*.

Six defects, none of which any desktop check would have found. All fixed, all in
LESSONS with the rule each produced.

1. **The grade buttons were under the tab bar.** The session card was
   `clamp(340px, 52vh, 460px)`, and `vh` does not know about floating chrome —
   1,008px of page in a 956pt viewport, primary action below the fold. Now sized
   against `100dvh - var(--bar-t) - var(--bar-b)` minus the measured 470px of
   everything-that-is-not-the-card.
2. **The flip card's front face clipped its own content**, top *and* bottom —
   `overflow-y-auto` with `justify-center`, the exact defect the back face's
   comment records and fixes. Now `.justify-safe-center`.
3. **…and the first fix for that silently did nothing.**
   `justify-[safe_center]` does not compile; the browser dropped it and fell back
   to `normal`, which stopped the clipping by accident and looked like a fix.
   Caught by reading `getComputedStyle`. It is a real class in `index.css` now.
4. **`9/5`.** The daily goal pill printed a fraction past its own goal, over a
   full bar. Past the goal it is `✓ 9` — the goal is not raised to meet the count
   and the count is not capped to meet the goal; both would be lies.
5. **A one-point chart drew a solid green slab.** `Bars` sets column width to
   `100 / n`, and "Known growth" accrues one point per study day — so **every
   learner's first study day** got the most confident-looking chart in the app,
   drawn from one number. Two points is now the floor, with a `MIN_COLUMNS` grid
   so a short series reads as short rather than enormous.
6. **A restore restored the cards and not the scope.** `importData` wrote the
   CEFR filter to storage while `levelFilter` stayed on the value it was
   initialised with at import time. Invisible because Settings reloads
   immediately afterwards — correct only if the caller reloads. It now re-reads
   its own settings, with two tests.

Auditing (6) turned up **four keys that were never in the backup at all**: the
feed's saved and favourite lists, the muted drills, and `lexi.texts.v1` — **the
passages the learner pasted into the text scanner**, the most obviously *theirs*
thing in the app. Commitment 2: the backup is the only copy.

And two guards that came out of the harness wedging Safari's storage: `initData`
and `hydrate` are now both **budgeted**, so a store that never answers produces
the app or an error screen rather than a boot splash forever. The error screen
has a Reload button, which it did not.

#### Search became a door, not a room

"What does this word mean?" is asked in the middle of a book, a chat, a lecture —
from wherever you already are. Lexi could only answer it from inside one tab,
which is a tap too many against a translator that is one tap from everywhere, and
losing that race loses the moment the learner was most curious.

- A **magnifier in the top bar on every surface**, opening a sheet rather than a
  route: you asked from wherever you were, and closing it puts you back exactly
  there — mid-scroll in the feed, mid-card in a session.
- `lib/search.ts` is now the one ranking, called by both doors. It used to live
  inside `views/Words.tsx`.
- **It took the Start button's old slot**, and passes the test Start failed: an
  action that is asked from everywhere cannot be a destination.

**The interesting case is the miss.** A learner who looks something up and gets
nothing has told us what no analytics package could: that word was worth
interrupting themselves for, and the corpus does not carry it. `noteWanted`
records it, Profile lists it ranked by how often it was asked for, and it exports
on its own — like flags, so reporting a gap never means handing over your
history. The export feeds `authoring:new`, which is machine-gated. **The copy
says the word was *noted*, never that it will be added**: whether it becomes a
card is decided by a de.wiktionary lookup, not by wanting it.

#### The declutter pass

Measured before and after, in screens of scroll at 440×956:

| | before | after |
|---|---|---|
| Profile | **3.7 screens · 14 headings** | **1.5 · 4** |
| Fortschritt | 3.1 | 2.7 |
| Themen | 1.6 | 1.5 |

- **Settings left Profile.** It rendered *inline*, so one tab held the profile and
  the entire settings surface indistinguishably — "Your goal" and "Daily pace" at
  the same level, fourteen headings deep. It is its own page now, reached by one
  row. Settings are things you go and change, not things you read on the way past.
- **Themen lost its search field.** With a magnifier in the bar on every surface,
  two entry points to one search on one screen is the definition of what this pass
  removes. The page is now what its tab says: themes.
- **The trend charts are two-up at every width.** One column on a phone turned four
  120px sparklines into a screen and a half; the whole point of a trend section is
  that it reads in one look.

#### The boot splash

`.mark` (56px) and `.bar` (132px) are **block** elements inside a
`text-align: center` box, and text-align does not centre a block — both sat flush
against the left edge of a box sized by the widest line. The mark read as
off-centre under the wordmark and the bar visibly hung left. A flex column does
what the old rule was trying to say. The ground was also still `#e7ecee` — the
*cool* grey the palette left behind when it went to warm paper in August — so
every launch flashed cool and resolved warm.

#### Compare with the previous version

A Vercel deployment URL is immutable, so "let me see how it used to work" needs a
link, not a feature flag, two UIs in one bundle, or a rollback. Settings → Version
now opens the last production build from **before** this redesign.

The caveat is stated rather than discovered: it is a different origin, so browser
storage does not follow and that build opens **empty**. It is a place to compare
the *experience*; Backup and Restore, a few centimetres above it, is how to
compare with real data.

#### Measured

`npm run build`, `npm test`, `git diff --stat`:

| | before | after |
|---|---|---|
| main bundle | 863 KB (261 KB gz) | **714 KB (212 KB gz)** |
| separate chunks | +487 KB `three`, +440 KB papers | — |
| data not shipped | — | **3.2 MB** (`grammar.json`, `brain-mesh.bin`) |
| `src/` | 41,960 lines · 183 files | **21,062 lines · 115 files** |
| tests | 1,052 | **600** — every removed test covered a removed feature |

Docs: `VISION.md` rewritten around the ruling; `DESIGN.md` §8 and §8a rewritten;
`BRAIN.md` and `SCHOOL-PITCH.md` deleted with the features they documented (the school
offer's whole mechanism was print, class packs and exam papers); `README.md` and
`CLAUDE.md` rewritten; four entries appended to `LESSONS.md`.

---

### Shipped 2026-08-27 — the last of the trading floor

A visual pass over all five primary surfaces, done by looking at them. Almost
everything it found was the **market-terminal identity that §1 retired on
2026-07-28** still running, because §8 of the same document promised the instrument
*"the terminal: mono, cool, hairlines, nav, ticker"* and nothing reconciled the two.
The contradiction was load-bearing — two features survived a month by pointing at
the section that still endorsed them.

- **The ticker is gone.** A strip of group-coverage percentages scrolled across the
  top of every instrument screen, forever. Its own header said it streamed symbols
  *"the way a market terminal"* does. It truncated every label to six characters, so
  it displayed **SOCIET, EDUCAT, BUILDI** — a ticker symbol is a designed
  abbreviation, and `.slice(0, 6)` is not one. Its eighteen buttons were clickable
  but `aria-hidden` with `tabIndex={-1}`, so the shortcut existed for mice and for
  nothing else. On a 375px screen it spent ~70px to show three and a half words, one
  cut mid-number. And it duplicated the Progress heatmap. Backlog #28 asked for the
  clipping to be fixed; fixing the clipping would have kept all the rest.
- **`Markt` → `Karte`.** The treemap view was "die Wörterbörse" — the dictionary
  *exchange* — and its file, component and visible toggle all said so. A treemap of
  what you know is a map, and this app is an atlas.
- **The path card stopped contradicting itself.** It read `A2 · 0% of words` directly
  above a strip with A1, A2 *and* B1 lit, and a paragraph starting "B1 means being
  able to…". Three true facts — placed level, study scope, working edge — rendered as
  one undifferentiated row. The placed level is already in the top bar; what nothing
  explained was why three tiles are lit, so the kicker now reads **Studying A1–B1**.
- **Progress is `Fortschritt`.** Four of the five primary surfaces were titled in
  German — §9's own rule — and Progress alone was not. Each now carries its English
  nav label as a kicker above the German title, so a learner is *taught* the pairing
  instead of having to infer that Words and Wortschatz are the same place.
- **The speaker button sits inline again.** `Reveal.tsx` set `grid` where its own
  comment said the icon "sits inline beside a sentence", so a block-level grid box
  broke to its own line and every near-miss sentence in Lesen carried an orphaned
  speaker on a line of its own. `inline-grid` — which is also what the `align-middle`
  beside it had been waiting for.
- **A changelog note had leaked into the product.** Words described itself as
  offering "a search box, which this app went a year without."

**Three more found by loading production rather than the dev server**, which boots
before its splash can paint:

- The boot screen — the first thing anyone sees — said **GERMAN VOCAB TERMINAL**,
  under a blinking console cursor after the wordmark, while the `<title>` two lines
  above it said *an atlas of your German*. Now **AN ATLAS OF YOUR GERMAN**, no cursor.
- `manifest.webmanifest` named the app **"Lexi — German Vocab Terminal"**. That is the
  name on the home screen of anyone who installs it. Every `<meta>` and `og:` tag had
  already been moved to the atlas; the manifest was the one file missed, and it is the
  one that names the app on the device.

Verified in light, dark, 1280px and 375px. §8 and BACKLOG #28 updated to match.

---

### Shipped 2026-08-27 — the corpus stops warning about correct German

`corpus:validate` emitted **273 warnings** and **0 errors**, and had for long enough
that the number was furniture. CI never ran it, so nothing pushed back. Triaged the
whole pile; almost none of it was a defect in the corpus, and most of it was a defect
in something else.

- **The proper-noun exemption was wired to the wrong check.** A comment above the
  plural warning explains that 50 country cards — *Deutschland*, *Österreich* — carry a
  warning nobody can ever clear. That is evidence about **gender**, and gender went on
  warning about all 50 anyway. Applied to both. 51 → 1.
- **The lookups were asking the wrong question.** `fetch-plurals` and `fetch-ipa` built
  their de.wiktionary URL out of `term`, which carries the sense disambiguator, so
  `die Decke (Bett)` was fetched as `Decke (Bett)` — a 404, filed as *"no entry in the
  source"*. `fetch-ipa` was worse: it skips terms containing a space, and the
  parenthetical is a space, so those cards were never attempted. One badly-shaped key
  starved two fields and **both failures reported as missing data rather than as
  errors**. Now a shared `lookupLemma`, with tests.
- **A dash is an assertion, not a gap.** `plural: "–"` in a Flexionstabelle means *this
  noun has no plural*; it was being reported as malformed source data.
- **199 plural rulings.** The abstract-suffix guard had refused 111 correct plurals on
  the strength of two real counter-examples (see LESSONS). Ruled every one by hand on
  the actual question — does the plural mean more than one of what the gloss names —
  and the answer split near evenly, which is why no regex could have found it.
- **`nur Plural` could not be written.** `fix-authored` accepted `nur Singular` and `—`
  but not `nur Plural`, though the corpus carries it on 12 cards. A pluraletantum was
  the one shape the tool could not record.
- **Six compounds got a transcription without one being invented.** `Einbauschrank`,
  `Skijacke`, `reinkommen` and three more have no wiktionary entry, because
  dictionaries do not list every compound a language can form. `compose-ipa.ts` derives
  each from parts that *are* attested, under a stress rule read off Lexi's own data
  (`ˈkʁaŋkn̩ˌhaʊ̯s`, `ˈʁaʊ̯sˌkɔmən`), and refuses any split that does not spell its
  headword exactly. Facts still never generated.
- **Two warnings were correct silence.** `morgen`/`der Morgen` and five other pairs are
  two words, not one word twice — the near-duplicate check now keys on part of speech.
  `der/die Angestellte` has no single gender to record and says so in its own term.

**273 → 0**, errors 0 throughout. `corpus:validate --strict` passes for the first time,
so CI now runs it: the next warning to appear will be a real one and will stop the
build, instead of joining a pile nobody reads.

---

### Shipped 2026-08-26 — everything the drill is willing to print

A sweep of what the app *generates* as German, rather than what it stores. Three defects,
each one only reachable by fixing the one before it.

**A pattern card is not an infinitive.** 47 verb cards carry notation in the headword —
`gelten als + N`, `verzichten auf + A`, `ansprechen (Person)`. Forty-six came out
unreliable *by accident*, through a bad ending or a strong core, which is not the same as
being refused. `gelten als + N` did not: `reliable: true`, generating «du gelten als + st»,
which `conjDrillable` would have accepted and shown to a learner. Now refused on the shape
of the string.

**And so is a two-word verb.** The first version of that guard deliberately allowed spaces,
reasoning that «Rad fahren» and «spazieren gehen» are real verbs and refusing them would be
a different bug. Measuring settled it the other way: the generator appends endings to the
whole string, so «spazieren gehen» becomes «ich spazieren gehe» and «gespazieren geht» —
reliable, and not German. Refusing them is not a lost feature; it is the difference between
skipping a card and printing something that does not exist.

**`rad` was my own bad fix, and removing it was not the answer either.** Yesterday's prefix
batch included `rad` so that `radfahren` would conjugate. It did — as «ich fahre rad», lower
case, because the generator treats a prefix as a particle. *Rad* is a **noun**; `kennen` and
`wahr` fuse into one word, a noun object never does. Taking `rad` out restored the original
`geradfahrt`, which meant the fault was never in the prefix list at all: **the card carried
a pre-1996 spelling.**

Re-carding it to «Rad fahren» through `authoring:recard` then failed `corpus:validate` —
because **`voc:A1:Rad fahren` already existed**. The same verb had been in the corpus twice
under two spellings, invisible to a merge tool that matches on term equality. Correcting the
spelling is what made it visible; `corpus:dupes` merged it on the next run. The id map
collapses both hops, so a learner's schedule on the A2 card lands directly on the A1 keeper.

**Also filed, not fixed:** relative clauses are taught in inverted order — B1 puts a
relative pronoun after a preposition, B2 then teaches the pronoun table. Not duplication,
which is why `corpus:dupe-points` cannot see it; moving a point between levels is a schedule
migration and needs a pedagogic ruling first. It is in the BACKLOG now, which is where I
said it belonged last time and did not put it.

**Verified:** typecheck clean · lint 0 errors · **1,038 tests** · `corpus:validate` PASS ·
build clean · full corpus sweep: **1,135 drillable verbs, zero rendering impossible German.**

---

### Shipped 2026-08-26 — a B2 homework page, and the conjugator bug it uncovered

Two pages of a B2 course book on **Vergleichssätze**. Checking whether Lexi could teach
them turned up a gap in the bank, a gap in the corpus, and a bug that had nothing to do
with either.

## The bank taught comparison as a phrase, not a clause

`A2::Vergleiche: so … wie / als` covers «Köln ist so schön wie Bonn» — a *phrase*. The
course page is entirely the **clause** form, where what follows als/wie is a full
subordinate clause with its verb at the end: «…, als wir meinen», «…, wie wir gesprochene
Sprache aufnehmen». A learner holding only the phrase rule cannot build a single sentence
on that page.

New at B2: **`Vergleichssätze mit als und wie`** — the adjective the clause hangs on,
so/genauso + Grundform + wie, Komparativ + als, `anders als` and `etwas/nichts anderes
als`, verb-final, and the limit that a comparison with no verb after it is still a phrase
and needs no comma. Ten exercises, drawn from the page's own sentences.
`B1::Zweiteilige Konjunktion: je … desto/umso` was **upgraded** (keeping its title, and
therefore its FSRS progress) with the obligatory-comparative rule, the conditional
reading, and the two-sentences-into-one transformation the workbook drills.

## A script that would have resurrected a merged point

`corpus:grammar` is append-only, which protects existing points — and means a point that
was deliberately **retired** comes straight back. Its array still carried
`C2::Passiversatzformen`, merged into `B2::Passiv-Ersatzformen` on 2026-08-25 at the cost
of a schedule migration. A `--write` for any unrelated reason would have re-created the
duplicate that merge existed to remove, silently, because adding a point is what the
script is *for*. It now refuses any title whose ids appear in `ID_MAP` — derived from the
record the merge already wrote, not a second hand-kept list that could drift.

## The conjugator printed German that does not exist

`ge` + a separable prefix + stem is not a possible word — the ge- of a separable verb goes
*inside*. **Fourteen shipped verbs produced one**, and two of them, `kennenlernen` and
`radfahren`, came back `reliable: true`, which means `conjDrillable` accepted them and the
drill would have printed **«du kennenlernst»**. VISION forbids precisely that.

The cause is the third short enumeration the SEPARABLE list has had: the colloquial
directionals (`rein`, `raus`, `davon`, `hier`), the adjective/noun first elements (`klar`,
`kaputt`, `krank`), and the verb-first compounds (`kennen`, `wahr`, `rad`). Measured
before and after, the way the app runs: **14 → 0**. Pinned by a test that also asserts the
other half — `antworten` is not `an` + `tworten` and must keep its ge-.

**My first measurement was wrong and is now LESSONS class 2.** It reported sixteen. Two
were the probe: `conjugate` splits a prefix only when the remainder is a verb it *knows*,
and it knows nothing but `SEED_ROOTS` until `setKnownVerbs()` supplies the corpus at boot.
The app makes that call; my script did not.

## Seven words the page needs

Körpersprache, Gestik, Mimik, Emotion, wahrnehmen, Allgemeinwissen, nonverbal — all seven
verified against de.wiktionary by `authoring:new`, every gender, plural and IPA looked up
rather than written. It rejected all seven on the first run (one example each where the
floor is two; a gloss repeating its term; and `wahrnehmen`, whose example the matcher
could not resolve **because of the conjugator bug above**). Corpus 6,622 → 6,631.

**Verified:** typecheck clean · lint 0 errors · **1,035 tests** · `corpus:validate` PASS ·
lessons gate 95 · dupe-points 38/38 · build clean.

---

### Shipped 2026-08-26 — the two things I kept flagging instead of fixing

Both were rulings deferred rather than made.

## The FAB, settled by an option that was never on the list

BACKLOG #31 was twice re-confirmed and twice left alone, because all four candidate
fixes traded something already decided: hiding it per-surface removes the one-tap route
to the *scheduled* session, docking it into the bottom bar is the category error
`BottomNav` rejects in its own header, shrinking the map contradicts the complaint that
produced the map, auto-hide leaves the overlap at rest.

The fifth option is **put the action where this app already says actions go.**
`TopBar`'s own rule is *places on the left, the action on the right, the person at the
end* — and it was following that rule only above `md`. Start session is now in the bar at
every width, the floating button is deleted, and the 80px phone gutter that existed only
to clear it went too.

**The problem had also outgrown the ruling.** With three destinations the float covered a
tile *label* on one surface. With five it sat over **tappable controls** on three — a
Study button on Words, a path node in the journey, a heatmap tile on Progress. A 56px
target under a 56px circle is not cosmetic. Verified at 320, 375 and 1280: the header does
not wrap, and zero controls sit under the bottom bar.

## Duplicate grammar points: measured and ruled, deliberately not merged

Writing 133 lessons made the overlap obvious. **Merging would silently destroy a
learner's schedule** — `gex` ids are keyed on the point *title*, so retiring a point
orphans every FSRS record pointing at it, there is no title→title migration, and
`gexmap.ts` is marked "do not regenerate". LESSONS is unambiguous that this class is a
schedule migration.

So `corpus:dupe-points` measures and rules instead: **38 candidate pairs, 38 hand-verified
verdicts, 17 confirmed duplicates**, recorded in `dupe-points.tsv` the way
`dupe-rulings.tsv` and `form-rulings.tsv` already do for cards. A *new* duplicate fails
the check — proven by injecting one.

**The detector was wrong before it was right, twice.**

- Its first tokeniser dropped anything under four characters, which scored **Futur I
  against Futur II at 1.00** — the roman numeral was the only thing telling them apart.
  Two different tenses reported as identical. Hand-verifying three hits before trusting
  the count is exactly what LESSONS' checklist asks for and it caught this on the first.
- Comparing summaries as well as titles then surfaced twelve more, including the two
  worst: **A1 carries `Possessivartikel` twice** under two spellings of one title, and
  **present Konjunktiv II is taught at A2, B1 and B2**.

**And two of my own verdicts were wrong in kind.** I filed
`B1::Relativsätze mit Präpositionen` against `B2::Relativsätze` as a duplicate. It is not
— the content differs, the **order** is inverted, with advanced constructions taught a
level before the basic paradigm. That is a sequencing finding, and filing it in a
duplicate table would have made the check appear to cover a problem it cannot see. Both
were removed; every ruling in the table is now a pair the detector actually raises.

**Verified:** typecheck clean · lint 0 errors · 1,032 tests · `corpus:validate` PASS ·
lessons gate clean · dupe-points 38/38 ruled · build clean.

**Left open, deliberately:** the 17 duplicates need a pedagogic ruling on which level
keeps each, plus a title→title migration before anything is retired. Neither is a script.

---

### Shipped 2026-08-26 — every grammar point in the bank is a lesson

**133 of 133.** B2, C1 and C2 finish the set: 602 sections, **35 explicit limits**, and
every node in the journey now opens something written before it opens a drill.

**B2 largely revises B1** — a finding this backlog already carried. Rather than write the
same lesson twice, each B2 page takes what B2 adds: the *Zustandspassiv* against the
*Vorgangspassiv* and the four ways German avoids the passive altogether; adjective
declension consolidated into its three types with the one idea underneath them (*the
gender is marked once, and whoever can mark it does*); the three word classes that all
mean "because" and each put the verb somewhere else.

**Three claims of mine were genuinely too flat**, all caught by the absolutes lint:

- *"Konjunktiv II is always distinct"* — the fallback rule for Konjunktiv I. **False for
  weak verbs**, where K II is identical to the Präteritum, so «sie machten» is ambiguous
  in exactly the way the rule exists to prevent. The chain goes one further to *würde*.
- *"The information is identical; only the packaging differs"* — of nominalisation. Not
  identical: a nominal phrase **drops tense, mood and the agent**. «nach Beendigung der
  Verhandlungen» does not say who ended them, and that vagueness is often why the
  construction was chosen.
- *"the single most common passive error in German"* — an empirical superlative I have no
  way to support. The claim did not need it.

**And a presentation bug the lint could not see.** The lessons were authored with
`**strong**` and `*em*`; the renderer had no notion of either, so **62 fields across 49
points shipped literal asterisks on screen**. Found by looking at a C2 lesson.

`RuleSectionBlock` now renders those two marks — as React nodes, not
`dangerouslySetInnerHTML`, because a field that grows by 133 lessons is a standing
invitation. It is deliberately **not** a markdown parser: DESIGN's `RuleSection` is built
on *structure rather than markup*, which is why `pairs` and `examples` are typed fields,
and two inline marks is the whole of the concession. `corpus:lessons` now rejects
backticks, lists, links, headings, underscores, unclosed asterisks, and any mark at all in
`pairs` or `examples` — which caught two of mine that would have printed verbatim.

**Verified:** typecheck clean · lint 0 errors · 1,032 tests · `corpus:validate` PASS ·
lessons gate clean at 95 entries · build clean · zero literal asterisks in the rendered
DOM, confirmed in the running app.

---

### Shipped 2026-08-26 — B1 complete, and an old test caught the new author

**29 more lessons. A1, A2 and B1 are all done — 108 of 133 points, 24 explicit limits.**
B1 is the level the certificate gates university admission on, and it was the largest
gap in the bank.

**A guard written months ago caught my authoring.** `grammar.test.ts` has asserted that
every section renders since it was written, and it failed on a `pairs` entry with an
empty right-hand side — the arrow column would have pointed at nothing. The test did its
job. The problem was *when*: the bad data was already written into `grammar.json` by
then. The same check now runs inside `corpus:lessons`, so a lesson that would not render
is **refused before it is applied** rather than reported after. Duplicating an assertion
is worth it when it turns a bad write into a blocked one.

**Two claims that were genuinely too flat**, both caught by the absolutes lint:

- *"One form covers every unreal statement about the past"* — not with a modal, where
  you get **hätte plus two infinitives**: «Ich hätte kommen können», not «gekonnt».
- *"German puts the preposition in front of the pronoun, always"* — true for people, but
  German actually prefers a **wo(r)- compound** for things («das Thema, worüber wir
  gesprochen haben»), and spoken northern German splits «da» from its preposition («da
  habe ich nichts von gehört»). One is standard and worth using; the other is regional
  and stays out of writing.

**Other limits worth having:** spoken German very often keeps main-clause order after
*weil* — everywhere in speech, wrong in the exam. *wegen dem Wetter* is what most Germans
say and is still marked colloquial. The synthetic Konjunktiv II is literary, **except**
*wüsste*, where «würde wissen» is the odd one. And *um … zu* requires matching subjects
while *damit* merely permits them — the rule taught as symmetrical runs one way only.

**Two duplicates in the bank, differentiated rather than repeated.** B1 carries
*Temporale Konjunktion: als* alongside A2's *Nebensätze: wenn & als*, and *Passiv Perfekt
& Präteritum* alongside its own *Passiv: Perfekt & Modalverben*. Rather than write the
same lesson twice, the B1 pages take what B1 actually adds — the three-way als/wenn/**wann**
split, and the Präteritum passive. The overlap is a corpus question, not a lesson one, and
is left for a relevel pass.

**Verified:** typecheck clean · lint 0 errors · 1,032 tests · `corpus:validate` PASS ·
lessons gate clean at 70 entries · build clean.

**Remaining: B2 12, C1 8, C2 5.**

---

### Shipped 2026-08-26 — A1 and A2 are taught, not just drilled

**53 lessons, both beginner levels complete.** 79 of 133 points now carry structure,
up from 46. Every A1 and A2 node opens something worth reading before it opens a drill.

**The gate was wrong once, and that was the important one.** It reported twelve wrong
Präteritum forms for war/hatte. The forms were correct — `checkParadigm` only ever
compared against `praesens`, so registering a past-tense table produced twelve confident
errors against good German. A gate that cries wolf gets its output skimmed, and the next
real failure rides through with it, so this was worse than a missed check. Paradigms now
declare their tense.

**And it caught a lesson contradicting itself.** The *Verben mit Vokalwechsel* intro said
the vowel changes in "only two places" while section four of the same page explains that
e→i verbs carry the change into the imperative. Nobody reading top to bottom would have
believed both.

**Two systematic false-positive classes, fixed in the lint rather than waived.** With 109
lessons still to write, an exemption per false positive is how a check ends up with more
waivers than teeth.

- **Quoted material is cited, not claimed.** `Where English says "all my friends", German
  often says «jeder»` is not an absolute about German. «…» and "…" spans are stripped
  before the test.
- **Fixed English idioms are not quantifiers.** "no article at all", "above all", "first
  of all". An explicit seven-phrase list, kept short so the hole stays legible.

Both are mutation-checked to confirm they did not blunt anything: a real quantifier still
fails, including one placed directly beside an idiom.

**Real limits that shipped**, which are the part worth having:
- *«größer wie»* is genuinely common in southern Germany and Austria in speech — and
  still marked wrong in every exam. Dialect you will hear, not a variant you may use.
- The -er comparative is regular in **form**, not universal in **use**: *tot*, *schwanger*
  and *einzig* have no comparative because there is nothing to grade.
- *un-* is not the general reverser. The opposite of *schön* is *hässlich*; *unschön*
  exists and means something else. Recognise un-, do not manufacture it.
- Konjunktiv II runs backwards from how it looks: the short form (*hätte*, *wäre*,
  *könnte*) for six verbs, *würde* for everything else, where the synthetic forms sound
  literary.

**Verified:** typecheck clean · lint 0 errors · 1,032 tests · `corpus:validate` PASS ·
lessons gate clean at 41 authored entries · build clean · walked in the running app.

**Remaining: B1 29, B2 12, C1 8, C2 5.**

---

### Shipped 2026-08-26 — ten fixes, and the gate catching its own author twice more

A pass over what was actually outstanding rather than what was next.

**The heatmap could be broken permanently by one bad row.** `loadSnaps()` validated
`Array.isArray` and nothing else, so a snapshot missing `groups` reached `groupDeltas`,
where `Object.keys(undefined)` throws — the exception leaves `<Markt>` and the **whole
Progress surface renders its error boundary instead of the map**, for good, with no way
to clear it from the UI. Lexi is local-first and holds the only copy. Reachable from a
quota-truncated write, a schema older than the field, or a hand-edited backup —
`lexi.snap.v1` is in `SETTING_KEYS`, so it travels in exports. Rows are now validated
the way `lastSeen()` twenty lines below has validated its own since it was written.
`store-snaps.test.ts` pins it: 9 tests, and reverting the guard fails 4.

**The lessons gate caught its author twice more, and the second was the worse one.** It
flagged three absolutes; I judged one a false positive and wrote an `EXEMPT` entry keyed
on the **point**. The point had five sections, and two of the others were real: *"a stem
ending in -d/-t cannot be said without an -e"* (spoken German says «Wart mal!» all day)
and *"e→i verbs never take the -e"* («siehe oben» is standard written German). Both are
precisely what the check exists to find; both were then silenced by a line written to
quiet a different one. Exemptions are now per **section**, the two claims carry their
limits, and the whole thing is LESSONS class 9: *an exemption must be as narrow as the
thing it excuses.*

**Two grammar scripts write `point.sections`** — `grammar-sections.ts` and `lessons.ts` —
and nothing stopped both claiming a point, where whichever ran second would win silently
while the loser's authoring sat in its file looking applied. Guarded, and the guard is
mutation-checked.

**`Mahle!`** — the imperative of *mahlen*, to grind — was illustrating the optional -e in
the A1 Imperativ rule. Almost certainly a slip for *malen*. Fixed through an
expect-guarded map in `lessons.ts`, so a rule someone has since rewritten is reported
rather than overwritten; the drift guard is proven to fire.

**Nine stale corpus counts across six files.** The code claimed 7,389 / 7,394 cards and
284 sectors; the corpus ships **6,622** and **274**. Every replacement was measured this
session, including the byte figures in `data/index.ts` (cards.json is 286 KB gzipped, not
308). Three `7,394`s survive on purpose — they are dated records of what a slider showed
during a past bug, not live claims.

**Also:** `nextStep` walked all 133 points twice per store change (~10,000 map lookups
after every graded card) — hoisted, so the resume card and the marked node can no longer
disagree. The chapter jump bar was an `<a href="#kapitel-A1">` into a hash **this router
owns**, so cmd-click or "open in new tab" bypassed `preventDefault` and landed on Today;
it scrolls rather than navigates, so it is a button now. A `useEffect(() => setOpen(home))`
cascading render replaced with React's own adjust-during-render pattern. And `BACKEND.md`
still listed `classlist` among the keys a future sync would carry, three commits after the
feature was deleted.

**Verified:** typecheck clean · lint 0 errors (71 → 69 warnings) · **1,032 tests in 59
files** · `corpus:validate` PASS · lessons gate clean · build clean · Imperativ walked in
the running app with both recovered limits rendering.

---

### Shipped 2026-08-26 — a node is a lesson now, and the gate that lets it be

The journey made the real gap impossible to miss: **every node promised a concept and
delivered a paragraph.** Measured — the bank's median rule is **193 characters**, 95 of
133 points have no structure at all, and *Imperativ* shipped **83 characters of
explanation against 134 exercises**. The drilling was never the thin part.

**A node now opens a lesson, and the lesson opens the drill.** Read, then practise, in
that order, with the Üben button at the bottom where finishing the reading puts you. The
rule text is untouched and still the fallback, so a point with no authored lesson renders
exactly as its `?` toggle always did — nothing lost anything on the day this shipped.

**`RuleSection.limit` is a new first-class field**, and it exists because of the one thing
this project has already been burned by. LESSONS class 6: *Mittelfeld* shipped the flat
rule "an Akkusativ noun goes after the Angaben" — true only of an **indefinite** one — so
a learner holding it marks correct German wrong and trusts the verdict. The rule that
came out of that is the rule this field enforces:

> Before shipping a teaching rule, write the sentence it would reject. If that sentence is
> good German, the rule is a default and must say so.

It renders as a set-apart **But:** block, because a caveat that reads like body text is a
caveat nobody reads.

**`npm run corpus:lessons` is the gate.** Two checks, and it is honest about which is
which:

- **Factual, and a hard reject.** A six-person paradigm is a claim about a verb, and the
  app owns an engine that can settle it. Every conjugation table is checked against
  `conjugate()`; a disagreement fails the build. Same standard `authoring:new` holds
  cards to.
- **A lint, not a proof.** A body containing *always / never / only / every / must /
  cannot* with no `limit` fails. A machine cannot tell whether a grammar claim is true.
  It can tell when a claim is *phrased* the way the one that shipped wrong was phrased.

Both halves mutation-checked: a wrong `ihr seid → seit`, a plausible-but-wrong `du
spielest`, and an unlimited absolute each fail on injection.

**The gate caught me twice, on its first two runs.** I wrote "«Ich habe Hunger» is the
**only** natural way to say you are hungry" — which is flat, and wrong: «Ich bin hungrig»
is good German. That is precisely the class-6 failure, committed by the author who had
just finished reading class 6. It now ships with a limit saying *prefer haben; do not
mark sein wrong*. The second was a stray "English cannot do this", rephrased rather than
exempted, because exemptions weaken a lint and rephrasing costs nothing.

**Eight lessons authored, deliberately — not 133.** A1's four foundational points plus
the four with the worst explanation-to-drilling ratio (Imperativ, Modalverben, Trennbare
Verben, Perfekt). Class 6's standing instruction is *spot-check a sample before writing*,
and a generator bug is four hundred bad items rather than one. The machine and the format
are proven; scaling is now an authoring decision with a gate under it rather than a
gamble.

**Worth knowing about the limits that shipped**, because they are the substance:
*Verbs of movement take sein* holds only with no direct object — «Ich bin gefahren» but
«Ich habe das Auto gefahren». Stem-changing imperatives split two ways: e→i keeps the
change (*Gib!*), a→ä loses the umlaut (*Fahr!*, never *Fähr!*). And a modal often has no
infinitive at all — «Ich muss nach Hause» — which the old one-line rule implied was
impossible.

**Verified:** typecheck clean · lint 0 errors · 1,023 tests · `corpus:validate` PASS ·
build clean · lesson → drill walked in the running app in both themes.

---

### Shipped 2026-08-26 — the syllabus is a path, and the class list is gone

**Practice's centre was six collapsed accordions**, one per CEFR level — a filing
cabinet that answers "where is Konjunktiv II" and nothing else. It opened as six closed
grey rows, one of which you were expected to know was yours.

It is now a **journey**: chapter = CEFR level, node = one grammar concept, in the order
the bank authors them. That mapping was not invented for the redesign — a level *is* the
unit a learner moves through, the concepts inside it *are* ordered, and neither fact had
ever been rendered. Each chapter carries its number, the level, the Council of Europe's
own can-do line from `candos.ts`, and an `n/N finished` count; each node carries its
state (finished · in progress · not started · **the one to resume**) and its title.

A `ContinueCard` at the top names the next step — *KAPITEL 2 · A2 · SCHRITT 1 ·
Akkusativ · [Üben]* — which is the single most useful control on the surface, because it
removes the choice on the day you do not want to make one.

**Three rules came out of building it**, all in DESIGN §8a:

- **Geometry gets one source of truth.** Nodes and connectors are computed from the same
  `nodeX/nodeY` pair, in pixels, in a ribbon that is 300px at every viewport. A
  percentage layout with an SVG overlay needs `preserveAspectRatio="none"`, which
  distorts stroke width and lets the connector disagree with the nodes at *some* widths.
- **Connectors are stubs, not a ribbon.** The first version drew one curve through every
  node centre — the obvious thing, and wrong, because Lexi's nodes carry captions and the
  curve ran through the words. Found by looking at the screen ("sein & haben" had a 3px
  line through it), not by reasoning about it. Each stub now clears the caption.
- **A node may not be unlabelled.** The reference's nodes are bare tiles and can be,
  because *its* chapters are the content. Lexi's nodes are concepts, and stripping their
  labels would undo the thing this surface exists for — its own header comment: "a
  learner arriving at A1 could be asked to choose between den/dem/der/des without the app
  ever having said what Nominativ is." Every chapter also keeps a *read the rules* list
  under its path, so reading a rule still never requires starting a drill.

**Nothing is locked**, unchanged: every node at every level is tappable, and the marked
one is a suggestion. The path is deliberately long — six chapters, ~140 nodes — because
that is the honest shape of a language's grammar. It is made navigable by a chapter jump
bar, which scrolls and deliberately does *not* also report which chapter you are scrolled
into: the scrollbar already answers that, and a second answer would lag it.

**A bug the journey surfaced, fixed.** Practice holds its drill in local state (a scoped
exercise set is not a linkable thing), so tapping *Practice* while inside a drill did
**nothing at all** — there was no way back to the syllabus except the browser's Back.
`go()` now bumps a nonce in the route container's key, so tapping the tab you are already
on returns that destination to its root. That is how a tab bar is expected to behave and
it was never true here.

**"My class list" is removed** at the user's request — the paste-your-homework box, its
`lexi.classlist.v1` key, the store API, and the pinned parser tests that came with it.
It had moved from Today to Words in the IA pass; now it is gone. **Worth knowing if it
ever comes back:** `parseList` handled six ways a worksheet gets pasted (commas,
numbering, dashes, tab-separated glosses) and those cases were pinned in `a1.test.ts`
from a real learner's report. They went with the feature; git history has them.

**Verified:** typecheck clean · lint 0 errors · 1,023 tests in 58 files · build clean ·
both themes at 375×812 and 1280×860; node → drill, the jump bar, and all four node
states walked in the running app.

---

### Shipped 2026-08-26 — paper, a running head, and an emblem per topic

The aesthetic half of the same pass, and it exists because **DESIGN.md was used to
refuse a good idea and the refusal was wrong.** Shown the reference screenshots, the
first answer was that §1 "forbids borrowing a look from another domain twice." §1
forbids *pastiche*. It has never forbidden learning how someone else solved a problem
well, and a rule quoted as a general prohibition when it was written to prevent one
specific failure is a habit, not a rule. The doc now says so in its opening, with the
three-part test an outside idea has to pass.

Everything below passes it — each one serves an identity Lexi already claims and
survives measurement.

**The ground is paper.** The light neutrals were a cool grey-blue commented "biased
toward the accent" — a screen colour, and the reason the instrument read as a
dashboard, which is the exact thing §1 spent a section retiring. Two of the three
traditions this palette descends from are ink on paper.

Not the cream the `.paper` case study rejected: that failure was a *nested scope*
carrying its own accent, swinging the brand hue 153° on entering a card. This is the
global ground, the accent is byte-identical (`#1d6a8c`, hue 198°), and no scope
overrides anything. It shipped because it **measured better**:

| pair | cool (was) | paper (is) |
|---|---|---|
| `dim` on `bg` | 5.18 | **5.85** |
| `dim` on `panel2` | 4.74 | **5.38** |

`dim` on `panel2` was the closest pair in the app to failing AA and is now the
comfortable one.

**One value in that palette exists only because a test caught it.** The first `panel2`
put *accent on panel2* at **4.49** — under AA by a hundredth, on the fill every nested
row uses. Invisible by eye; the throwaway script that designed the palette had not
tested that pair. The new guard failed on its first run and named it.

**The 4.5:1 rule is now enforced rather than asserted.** DESIGN has stated it since it
was written and checked it *by pasting JavaScript into a browser console* — so nothing
ran it, it could not fail a build, and it survived a whole palette inversion
unverified. `palette.test.ts` now covers `txt`/`dim`/`accent` against
`bg`/`panel`/`panel2`/`card` in both themes, and pins the elevation ramp as monotonic
so a card can never again sit at 1.00 against its panel. Both halves mutation-checked;
the console snippet is deleted.

**Page titles are set, not scaled.** Every `h1` was system sans at 20px — the register
of an admin panel — while §1 claimed *the printed lexicon* as a founding tradition and
a lexicon sets its running heads in its headword serif. New `.display` class: Fraunces
at `text-3xl`/`4xl`, `font-optical-sizing: auto`. The rule and its boundary: **serif is
the app speaking, sans is the app labelling** — `h1` and the German get Fraunces, `h2`
and below stay sans. It does not dilute "Fraunces means German", because §9 already
requires surfaces to carry German names: *Wortschatz*, *Üben*, *Lesen*, *Heute*,
*Drucken*, *Dein Wortschatz*.

**Every theme group has an emblem.** `GROUP_EMBLEM` was keyed on the **15 fine corpus
groups**, but `data/index.ts` coarsens those into the **9 the app displays** — so every
lookup by a displayed name fell through to `star`. Nine identical stars is not an
illustration system. The nine coarse names are mapped, and the browse index draws each
group's mark on an accent-tinted tile.

`SHOW_ILLUSTRATIONS` stays **false**. That flag governs the word card, the market and
the word map — three surfaces where an emblem decorates something that already has a
subject. A browse index is the one place it is not decoration: nine cards of identical
grey text is a list you read, nine cards with a mark each is a grid you *scan*, and
scanning is the whole job of that surface. So Words opts in on its own, through the
export the module provides for exactly this, rather than flipping a global whose other
three surfaces nobody has looked at.

**What was deliberately not taken.** The reference's isometric two-tone halftone
illustration, its cream-and-mint palette, its full-round pill buttons (which would
break §5's radius hierarchy, where 16px means *a surface you read* and 10px means *a
control you press*). Those are the costume. "Recognise a topic by a coloured mark
before reading its label" is the principle, and the principle is what shipped.

**Verified:** typecheck clean · lint 0 errors · **1,029 tests in 58 files** ·
`corpus:validate` PASS · build clean · both
themes walked at 375×812 and 1280×860; the session desk is byte-identical, which is
the point — the desk was already right.

---

### Shipped 2026-08-26 — five destinations, and a search box

The IA had four tabs and roughly twenty-four places. This closes the gap, and the
prompt for it was an outside one: a folder of screenshots of a vocabulary app whose
navigation a stranger can predict on first open. Nothing of its *aesthetic* was taken —
the Atlas stands, and DESIGN §1 forbids borrowing a look from another domain twice. What
was taken is the discipline underneath it: **five tabs, one noun each, and nothing behind
a disclosure triangle.**

**The measurement that justified it.** Not "the app feels cluttered" — a count of what a
learner had to guess:

| What | Where it was | Taps |
|---|---|---|
| The comprehension meter — the flagship, BACKLOG Now #2 | a card inside a **collapsed accordion** on Today | 3 |
| Lesen, the reading list | the same accordion | 2 |
| The lexicon — 6,622 cards, 274 decks | `#/progress/decks/<group>` | 2, via the page that measures you |
| **Looking a word up** | **did not exist** | — |
| Grammar | an accordion on Today *and* the Library tab | 2 / 1 |
| One typing game | its own tab, alone | 1 |

Today carried **twelve stacked cards**, two of them accordions hiding a whole feature
each. It now carries five blocks and fits in ~1.5 viewports where it took four.

**The set.** Today (what do I do now) · Words (what words are there) · Practice (drill me)
· Read (give me real German) · Progress (how am I doing). *Library* and *Games* merged
into Practice — a Konjunktiv II exercise and a typing race are the same answer to the same
question, and a tab holding one card is not a destination. The full argument, and the
three rules that came out of it, are in DESIGN §8a, which said *three* for a year and had
been quietly running at four since Games arrived.

**Words is new, and the reason it exists is a gap nobody had written down.** Lexi has
shipped 6,622 cards since day one and **had no way to look one up** — `Grammar.tsx`
searched 140 grammar points; the vocabulary had nothing. The search takes German or
English, folds umlauts and ß (a learner on an English keyboard cannot type *Übung*), and
ranks exact → prefix → contains with the German side first. Around it: the nine theme
groups with your coverage on each, then Decks and the Wortkarte, which moved here from
under Progress.

**Why the corpus left Progress.** `#/progress/decks/<group>` asserted that browsing is a
kind of self-assessment. It is not — a learner opening *Essen* wants to see what it
teaches. It also left Progress answering two questions under one name. Progress keeps the
heatmap, trends, blind spots and finished sectors, and gains the observatory, which had
been sitting **above the greeting on Today** — the first thing a learner saw, before being
told what to do.

**Read is a destination because the flagship was behind a triangle.** Both halves are now
visible on one surface under two headings: four sentences you can almost read, then the
meter. Four, not six — at ~225px each, six put the second heading 1,350px down, findable
only by someone who already knew it was there.

**Every retired hash is aliased, not 404'd.** `#/library` and `#/games` resolve to
Practice; `#/progress/decks/<group>` to `#/words/g/<group>`; `#/progress/map/<sector>` to
`#/words/map/<sector>`. A cold load canonicalises the URL — which the existing boot sync
already did for free — and an in-session hash edit is left alone. Bookmarks, PWA shortcuts
and shared deck links all still land.

**Two bugs found by looking, not by reading** — both now LESSONS class 9:

- The search ranked `das Haus` **fourth** for "haus", behind *Autohaus*, *Gasthaus* and
  *Gehäuse*. `term` carries the article, so `=== f` and `.startsWith(f)` were unreachable
  for every noun in the corpus and all of them fell through to "contains", then sorted
  alphabetically. The comparator was right; its input was the wrong shape. Now matches
  the article-stripped form too, and breaks ties on headword length so a base word beats
  its compounds.
- `type="search"` makes WebKit draw its own clear button, so both search fields showed
  **two ✕** — and the smaller, unlabelled, sub-44px one was the easier tap. Suppressed in
  `index.css` rather than dropping to `type="text"`, which would trade the iOS keyboard
  and the semantics to fix a paint. The grammar search had carried it since it was
  written.

**Furniture.** Five labels do not fit beside the mark, *Start session* and the avatar at
640px, so the top bar's destinations moved `sm:`→`md:` and the bottom bar took the range
back. Verified rendered at 375×812: five tabs at 75px each, no truncation on *Progress* or
*Practice*.

**Not changed, on purpose.** The Atlas identity, the two-rooms split, the token
architecture, the motion scale. The desk is still an early return with no chrome. The
bottom bar still has no embedded FAB — with five destinations that category error would
be worse, not better. And Today keeps its `week1` suppression for everything statistical;
the three doors at its foot are exempt, because orientation is the opposite of a
statistic and the learner who most needs telling that the app has more in it than one
button is the one who arrived on Tuesday.

**Verified:** `npm run typecheck` clean · `npm run lint` 0 errors · `npm test` green ·
`npm run build` clean · all five destinations plus both legacy hashes walked in the
running app at 375×812 and 1280×860. (Counts are stated once, in the entry above, so
there is one number to keep true rather than two.)

---

### Shipped 2026-08-26 — the measurements were disposable

Prompted by a question about Musk's five-step algorithm, and the answer turned out to be
about step 5 rather than the four we already follow. *Automate last* holds for **fixes** —
every tool built here was built after doing the thing by hand, and `fetch-plurals` was
narrowed four times by hand-checks. It is exactly backwards for **measurement**.

**On 2026-08-25 I wrote 17 probes and committed none of them.** The findings went into
BACKLOG; the instruments went into a scratchpad and vanished. So the items carrying that
day's numbers — 58, 70, 294, 143, 48 — cited `sense-audit.ts`, which is the *ranking*
script and not the probe that produced any of them. Nobody could re-derive them, and that
is the mechanism by which an item rots: re-measuring means rewriting the probe, so it is
expensive, so it is skipped. **Four items that day turned out to be already done.**

BACKLOG's header has said *"re-run the script before trusting it"* since August. Stating
the rule was not enough — which is this project's own signature, and its own answer:
turn the rule into a check.

**Five probes are now named checks in `corpus:audit`**, which already was the
whole-corpus sweep and already kept a ledger of checks tried and removed:
`case-band-nonnoun` (55), `example-near-twin` (70), `example-near-twin-weak` (223),
`example-same-translation` (125), `participle-adjective-pair` (48), and
`generated-tense-share` (8 points). All are **warnings** — they are reading lists, not
defect lists, and one is an invariant guard where growth is the signal. Backlog items now
cite the check rather than a bare number.

**Re-running them against yesterday's figures is what the exercise was for, and it found
a bug in one of the checks.** Four counts matched or moved for a nameable reason —
`example-same-translation` fell 143 → 125 because the du/ihr twin fixes rewrote the
examples; `generated-tense-share` fell from 10 points to 8 because six gained authored
items. But `participle-adjective-pair` came out **41 against yesterday's 48**, and the
seven missing were all `sich`-prefixed: the check tested `multiword` *before* stripping
`sich`, so every reflexive verb was excluded. `sich verletzen`'s participle is *verletzt*,
which is an adjective card, and that is the same shape. Fixed; back to 48.

That is the whole argument for this change in one number. Written down, 48 was inert. Made
re-derivable, it disagreed with itself and the disagreement was a defect.

**A fifth entry joins the ledger of checks tried and removed**: the
participle-vs-corpus-attestation probe written and discarded on 2026-08-25. It flagged 69
disagreements and every one read was a sentence with no Perfekt in it — the auxiliary test
fired on any *ist* anywhere, and the stem test was a loose substring.

The **0.80–0.90 near-twin band is labelled UNREAD** rather than described. The two bands
above it were each characterised from their first screen and the characterisation was
wrong both times.

`corpus:audit` 0 errors · 1,005 warnings (476 before; the new checks are reading lists).
1,000 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-25 — the three topics B2 was missing

The other half of the *B2 is mostly revision* 🔴. Having merged the six duplicates, what
was left was the real question: **B2 is thin in its own layer, and three topics it needs
were filed a level up.**

**`Passiv-Ersatzformen` was carded at C1 *and* C2**, under two different titles —
`Passiv-Ersatzformen` and `Passiversatzformen (sein + zu, sich lassen, -bar)` — which is
exactly why yesterday's identical-title sweep could not see it. Both teach *sich lassen*,
*sein + zu* and *-bar*. Merged into the C1 keeper, taking the C2 copy's text, which was
the better written of the two: it explains *why* formal German reaches for them rather
than just listing them. The keeper gained sections showing each substitution as a pair —
«kann gelöst werden» → «lässt sich lösen» — and the trap that *sein + zu* carries
obligation as readily as possibility.

**Then three moved to B2**: that point, `Partizipialattribute` and `Subjektive
Modalverben`. Each is on the record in `corpus:relevel`'s `MOVES` with its reason —
*sich lassen* is what B2 Schreiben is marked on; a learner who cannot parse a participle
before a noun cannot read a B2 text whatever their vocabulary; and *er soll reich sein*
is met as reading long before it is produced.

**Moving down is strictly additive**, which is the same argument the four A1 moves of
2026-08-06 rest on: the level filter is cumulative, so a C1 learner still meets
everything they met before. Only the B2 learner gains — and B2 is the certificate that
gates university admission.

**B2 20 → 23 points; C1 12 → 9.** The nine left are a defensible C1 layer: Konjunktiv I,
Funktionsverbgefüge, Nominalisierung, Konjunktiv II Vergangenheit, Genitivpräpositionen,
indem/sodass/folglich, wo(r)-/wessen, Futur II, TeKaMoLo.

`corpus:relevel` emits its id-map entries rather than writing them — deliberately, since
`idmap.ts` is a permanent record and belongs under review. They were carried in through
`carryIdMap`, which also **re-pointed the 16 entries from the merge an hour earlier**:
those pointed at `gram:C1:Passiv-Ersatzformen`, and that card had since moved to B2.
Hand-editing would have left them dangling.

**Two more same-topic pairs found and filed rather than merged** — C1
`Nominalisierung ↔ Verbalstil` against C2 `Nominalstil`, and the two C2 `Idiomatik`
points. Neither is the clear-cut "same rule restated" case the six were: the first pair
is production against comprehension, and a case can be made either way. That is a
decision, not a script.

133 points · 6,217 exercises · 1,000 tests · 0 lint errors · `corpus:validate` PASS.

---

### Shipped 2026-08-25 — n-Deklination was taught three times

BACKLOG's oldest 🔴 says *B2 is mostly revision of B1*, and it has sat there since
06 August because it reads as a judgement call. Measured, it is two claims wearing one
hat, and one of them is not a judgement at all: **six topics were carded under an
identical title at two or three levels, teaching the same rule in different words.**

`n-Deklination` existed at **A2, B1 and B2** — three points, three FSRS schedules, and
all three saying weak masculine nouns take -(e)n everywhere but the nominative, naming
the same nouns. `Präteritum` sat at A2 and B1 with **156 exercises each**. Also
`Genitiv` (B1/B2), `Komparativ & Superlativ` (A2/B1), `Zweiteilige Konnektoren` (B1/B2).

**All six merged.** `authoring:merge-points` is the fifth tool in the authoring family
and the first that touches the grammar bank: it retires a point into another level's,
absorbs the exercises the keeper does not already have by prompt, carries **both** id
families — the exercises' `gex:<level>:<title>:<xi>` and the concept card's
`gram:<level>:<title>` in `vocab.json` — and refuses to strand a pointer. The keeper is
always the lower level, because merging upward takes a point away from a learner who
has it.

**Every keeper's rule was rewritten to carry what the retired copy had and it lacked**,
which is the part a script cannot do: the B1 `Präteritum`'s register point (that the
tense is for written narration, and for *sein*/*haben*/modals in speech), the B2
`Zweiteilige Konnektoren`' *zwar…aber* and the warning that *weder…noch* is already
negative, the B1 `n-Deklination`'s *des Namens* and *den Herrn*. Three keepers crossed
the 280-character prose limit as a result and gained `sections` — the rule-length guard
catching its own consequence.

**140 → 134 points, 6,245 → 6,217 exercises** (28 generated prompts were identical
across the two `Präteritum` points and deduped). No title now appears at two levels.

**And a ⚠️ item is struck as stale.** *Grammar points can only ever be appended* warned
that `gexId` was positional, so inserting or moving a point would silently re-point
schedules. The correct fix — the first of the two it proposed — has since been done:
ids are keyed on the **title**, with `migrateGexIds()` carrying the one-time migration.
That is what made these six merges possible at all.

The judgement half of the 🔴 stays open, restated honestly: B2 still spirals a lower
level in about half its 20 points, and a spiral is how syllabi work — A1 *Perfekt* → B1
*Passiv Perfekt* is correct pedagogy, not duplication. What B2 genuinely lacks is a
short list the bank has filed higher: **Passiversatzformen** (at C1 *and* C2, and a
Sicher! B2 topic), **Partizipialattribute**, **subjektive Modalverben**.

1,000 tests, 0 lint errors, `corpus:validate` and `corpus:audit` both 0 errors.

---

### Shipped 2026-08-25 — two cards were teaching a misspelling

A fifth form-collision shape, and the smallest: **one word carded under two
spellings.** The 1996 reform kept ß only after a long vowel or a diphthong, so
*Schweiß* and *regelmäßig* are right and *Schweiss* and *regelmässig* are not — and
the corpus carried both of both, as separate cards with separate schedules.

Nothing could see them. `corpus:dupes` groups by identical term; `ARCHAIC_SPELLING`
scans example *text* and never looks at a headword; the four existing collision shapes
are about morphology, not orthography. The new shape folds ß to ss and requires the
same part of speech — without that it folds the whole verb/nominalised-infinitive
family together, since *essen* and *das Essen* differ by case alone once the article is
stripped. **Two pairs, both merged**, and `der Schweiß` takes B1 because the misspelled
card was the lower one and a merge never takes a word off the learner who had it.

**Then the merge produced two more defects, and two gates caught them.** The retired
cards' examples come across with them — and those examples carried the misspelling too.
The twin check written this morning fired first («Der Schweiss lief ihm über die Stirn»
now duplicated the keeper's «Der Schweiß lief…»), and a new check written for the second
one caught it on its first run: **an example may not spell the card's own headword with
ss where the headword has ß.** Decidable, narrow, and it found `regelmäßig`'s
«Regelmässiges Training» immediately.

That is the part worth keeping: a merge moves text, and the text can be wrong. The
mechanism had been treating absorbed examples as if they were already vetted.

Also fixed en route: a stale `keep` ruling on `erinnern × sich erinnern`, whose second
card was retired later the same day by the governed shape. Marked `superseded` rather
than deleted, so the record shows the question was asked before the answer changed.

1,000 tests, 0 lint errors, `corpus:validate` PASS. Corpus 6,629 → 6,627.

---

### Shipped 2026-08-25 — eleven adjectives that could not be read

With `authoring:recard` built, the obvious next question was whether `normal` was alone.
It was not.

German's adverbs are, overwhelmingly, adjectives used uninflected — so carding one as an
adverb is not wrong about the **word**. It is wrong about what the app can do with it:
only adjective cards reach `adjIndex` and the de-inflection path, so on an adverb card
«ein plötzlicher Regen», «die gegenseitige Hilfe» and «unabhängige Medien» resolved to
**nothing at all**. A learner reading real German got no credit for a word they know, and
an example written that way was refused by the authoring gate.

**Eleven re-posed**: `natürlich`, `eigentlich`, `gegenseitig`, `plötzlich`, `zunehmend`,
`künftig`, `unabhängig`, `furchtbar`, `einzig`, `gewöhnlich`, `systematisch`. Six of them
were glossed with only the adverbial reading — "suddenly", "actually" — and now name both,
adjective first, because that is the form that inflects.

**Two deliberately left as adverbs.** `ziemlich` and `letztendlich` *can* be adjectives,
and their cards teach the intensifier, which is the reading a learner needs. Re-posing
everything that could be an adjective would be the pattern-instead-of-lexicon mistake.

The check needed narrowing twice before it was believed. "An adverb card whose inflected
form appears anywhere in the corpus" fires 31 times and most are a different word
entirely — `nicht` → *die Nichte*, `mal` → *malen*, `eben` → *die Ebene*, `schon` →
*schonen*. Excluding forms that are themselves cards, and requiring an adjective-shaped
ending, leaves 13, of which 11 survive reading.

Measured: the reader probe's adjective rate 0.94 → **0.95**, which is the eleven new
adjectives entering its population and de-inflecting correctly. Six tests over the
shipped corpus pin the sentences that used to resolve to nothing.

1,000 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-25 — the tool six items were waiting on, and the A1 numeral it freed

Six filed items were blocked on the same missing thing, and it was not a hard thing:
nothing could change a vocabulary card's **level, part of speech or headword**.
`corpus:relevel` moves grammar points; `fix-authored` refuses `term`, `level` and `pos`
by design, because changing them is not a field edit — a card id is
`voc:<level>:<term>`, so changing either is a schedule migration.

`authoring:recard` does it properly: expect-guarded like the rest of the family,
carries `ID_MAP`, moves the provenance row **and its level** (provenance stores both,
so a relevel that moves only the id leaves the sourcing disagreeing with the card),
strips a gender and plural off anything that stops being a noun, and refuses a change
that would land on a live id — that is a merge, not a re-card, and it has its own tool.

**Seven cards re-carded**, five of them id changes:

| card | change | why |
|---|---|---|
| `silber` → **`silbern`** | headword | German's adjective is *silbern*; every example on the card used the noun because bare *silber* is barely an adjective |
| `gold` → **`golden`** | headword | same |
| `normal` | adverb → **adjective** | only adjective cards get de-inflection, so «ein normaler Tag» resolved to nothing and the gate refused it |
| `quelloffene Software` | noun → **phrase** | adjective plus noun, no article, failing every noun rule |
| `die Früh` | A1 → **B1** | a southern regionalism competing at A1 with the adverb *früh* every beginner needs |
| `der Leisten` | A2 → **C1** | a shoemaker's last at A2, and its gloss was the single word "last" |
| `die Tausend` | A1 → **B1** | it held the A1 slot for *thousand* |

**And the A1 numeral `tausend` now exists** — which is what the last of those was really
about. `hundert` has been an A1 `number` card for as long as the corpus has; *thousand*
was reachable only as a noun. Two things had to move first: `POS_MAP` mapped
de.wiktionary's *Numerale* to `'numeral'`, which matches no card and no `ALLOWED_POS`
entry, so the gate could not write a numeral at all (fixed earlier today); and the noun
owned the lowercased index key, so every example written for the numeral was refused as
"does not contain tausend".

That second one is fixed by **the mirror of the noun-capitalisation rule**, and it
follows from the same fact. A German noun is always capitalised, so a lowercase match
*disproves* a noun — that is the rule that found 49 defects this morning. The same fact
says something in the other direction: where the matcher hands a lowercase token to a
noun and the card being checked is not a noun, **the noun cannot be what that token
is**. The matcher itself is deliberately untouched; for *reading*, first-wins on a
shared surface form is a separate question with its own trade-offs. But a gate that
cannot tell a numeral from a noun was blocking work it had no business blocking.

993 tests, 0 lint errors, `corpus:validate` PASS, reader probe plural now 200/200.

---

### Shipped 2026-08-25 — 266 pronunciations, and the field where a lookup can be trusted

The same machinery as the plural pass, pointed at IPA — and this is the field it was
made for. A plural carries a judgement the lookup cannot make (*does this noun have a
plural a learner should meet?*); a transcription does not. The only question is whether
the page is about the right word, and the plural pass had already earned the three
guards that answer it: the page must attest the card's part of speech, a page covering
two genders is not trusted for a gendered card, and a headword carrying government
notation is not a page title.

**274 → 8.** IPA presence 95.8% → **99.9%**. The eight left have no de.wiktionary entry
at all — `Einbauschrank`, `Skijacke`, `Snowboardfahren`, five more, every one a compound.

Every batch was read before it was applied, and the transcriptions are right where they
are hardest: `die Regie` /ʁeˈʒiː/ keeps its French, `skeptisch` is /ˈskɛptɪʃ/ and not
/ʃk/ because it is a Greek loan, `halb` is /halp/ with final devoicing, `mailen` is
/ˈmɛɪ̯lən/ and `das Apartment` /aˈpaʁtmənt/.

`fix-authored` gained an `IpaRow` — the fifth row type — with the same expect-guard and
`src` requirement as the rest, plus two checks the field needs: a transcription may not
carry its own `/…/` delimiters (the card renders those, and a stored one comes out
doubled), and a value with no IPA-only character is refused, because that is what a
plain-letter fallback looks like.

**Total warnings across the corpus: 805 → 272**, over this pass and the plural one.

989 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-25 — 267 plurals, none of them guessed

`corpus:validate` warned *noun without plural* on **471** cards. The shortcut is
obvious and wrong: 160 of them end in a suffix whose plural is morphologically
decidable — `-ung`, `-heit`, `-keit`, `-ion` all take `-en` without exception — so a
rule could fill them in one pass. It would be wrong on most of them. German *permits*
«die Höflichkeiten» and «die Transparenzen»; they are not what a learner should be
taught, and both mean something else than the singular on the card. **Morphology is
decidable; whether a noun has a plural in use is lexical**, and lexical questions get
looked up.

`authoring/fetch-plurals.ts` reads de.wiktionary through the same cached fetcher the
authoring gate uses and proposes one of three things per card: an attested Nominativ
Plural, "nur Singular" where the entry is a Singularetantum, or nothing. **471 → 204**,
and every batch was read before it was applied.

**The instrument got narrower four times, each time because a hand-check caught it.**

- *`die Teilhabe` → «die –».* The parser strips an em-dash and not an en-dash, so a
  punctuation mark was proposed as a plural form.
- *`das Erbe` → «die Erben».* That is the plural of **der** Erbe, the heir. German
  wiktionary puts both genders on one page and the neuter card got the masculine's
  plural. Now: where the attested genders do not include the card's own, the lookup is
  reported rather than believed.
- *`die Transparenz` → «die Transparenzen»* (overhead transparencies), *`die
  Höflichkeit` → «die Höflichkeiten»* (pleasantries). Attested, same spelling, different
  word. Nouns in the abstract suffixes are now reported for a ruling, never proposed.
- *`die Schweiz` → «die Schweizen».* A country has no plural. **This one was applied
  before it was caught**, because I ran two batches without reading them — the only
  time all day I skipped that step, and it was the batch that had the defect in it.
  Fixed, and `Countries` is now settled by sector before the lookup runs at all.

Also **51 proper nouns were removed from the warning entirely**: Deutschland, Österreich,
Kenia carried *noun without plural* permanently, and a warning nobody can ever clear is
one everybody learns to scroll past. The corpus writes every ordinary noun with its
article, so "no article in the term" is the test.

`fix-authored`'s plural guard was widened to accept "nur Singular" and "—". It insisted
on a `die …` form, which meant the nouns that genuinely *have* no plural had no way to
say so — 420 cards could not be resolved in either direction.

Total warnings 805 → 538. 989 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-25 — the fourth collision shape, and the matcher bug it was hiding

Closing the governed-verb shape filed the same day, and fixing what finding it exposed.

**27 pairs ruled: 11 merges, 16 keeps.** The corpus writes a verb's fixed preposition into
the headword on purpose — `warten auf + A` — because the preposition is the fact a learner
has to memorise and cannot derive. The side effect is that every duplicate check is blind
to it: `beitragen` and `beitragen zu + D` shipped the **same example sentence**, and `sich
erinnern` and `sich erinnern an + A` were one card twice at one level. As with the
reflexive shape, the majority are two real senses — `bestehen` (pass an exam) against
`bestehen aus` (consist of), `gehören` (belong to somebody) against `gehören zu` (be one
of). Two merges run the other way, where the *pattern* card was the stray: `auswandern aus
+ D` pins a preposition the verb does not require, and `füllen in + A` is not a government
at all.

**The matcher defect underneath it.** A reflexive governed pattern was matching on its
preposition alone, so `sich erinnern an + A` claimed «Das Lied erinnert mich an meine
Kindheit» — a transitive sentence with no reflexive in it. Two costs, and the second is
what made it visible: it credits a learner with a pattern card the sentence does not
contain, which is the inflation `patIndex` exists to prevent; and it made the plain
`erinnern` card **unillustratable**, because the authoring gate refused every example
written for it on the grounds that the matcher attributed the token elsewhere.

The decidable test is **person agreement**, not "is there a pronoun": *mich* is reflexive
after *ich erinnere* and an ordinary accusative object after *das Lied erinnert*.
`patIndex` now records which persons each indexed form can be, and a reflexive pattern
requires the matching pronoun.

**The Partizip II had to be separated out**, and that is the part worth remembering: for
every weak verb it is spelled exactly like the 3rd singular — *erinnert*, *gefragt*,
*bedankt* — so folding it into the person set as "unknown" threw the agreement away for
precisely the commonest form, and the first version of the fix changed nothing. It is
tracked on its own now and admits any reflexive pronoun only where an auxiliary makes the
participle reading live.

Reader probe **bit-identical** across the change (verb 0.958 · plural 0.990 · adj 0.945),
which is what should happen when nothing it samples is a governed reflexive. Five tests
pin the behaviour, including that a bare «Ich warte» still does not credit `warten auf + A`.

**Six plain-card examples fixed**, every one the governed pattern sitting on the bare
verb's card: `denken` illustrated «Ich denke an dich», `warten` with «Ich warte auf den
Bus», `bitten` with the um-pattern, and `verfügen` — glossed "to decree" — with the
über-pattern. `erinnern`'s could only be written *after* the matcher fix, which is the
end-to-end proof that the fix was the right one.

**The recap now names drill work separately.** Flips and drills were one `done` figure, so
the interleaved drills — the harder half of a session, and the half a learner has to be
talked into — were invisible in the only place the app says what the session was. It
reports right-of-total rather than a bare count, and the delta rides on the undo history
entry so *Previous card* cannot drift the display from the truth.

**A stale item struck.** *Grade from the front face without flipping* (#13) is already
built and the code says so — `grade()` is commented "no reveal required", the key handler
has no `flipped` guard, and a swipe grades from the front face. The fourth item this week
found already done.

**A gate bug found in passing:** `POS_MAP` mapped de.wiktionary's *Numerale* to
`'numeral'`, which matches no card and no `ALLOWED_POS` entry — so `authoring:new` could
not write a single numeral. Caught trying to add `tausend`, which the corpus is still
missing because the noun `die Tausend` claims the surface form. Now filed with a measured
cost rather than as "a card hard to defend".

Corpus 6,639 → 6,628 cards. 970 tests, 0 lint errors, `corpus:validate` and `corpus:audit`
both 0 errors.

---

### Shipped 2026-08-25 — the reflexive shape, and half a codemod that would have broken 273 classes

Ten backlog items driven through. Seven fixed, two declined on the record, and **two
turned out to be already done** — which is the standing rule paying out again: the four
adjectival nouns carded twice are down to zero, and the 370 cards with an empty `pos`
are also zero. Neither entry had been struck. Re-measure before building.

**The reflexive form-collision shape, ruled and merged.** BACKLOG has carried three open
shapes since August; this closes one. `findFormCollisions` now sees a verb carded both
plain and with `sich`, and every one of the **23 pairs** it finds carries a written
ruling: **7 merges, 16 keeps.**

The ratio is the finding. This shape *looks* like the singular/plural one and behaves
nothing like it, because German uses the pronoun to change what the verb **means**, not
merely who it acts on. `vorstellen` introduces somebody and `sich vorstellen` introduces
yourself; `unterhalten` maintains and `sich unterhalten` chats; `verabschieden` passes a
law. Merging those would have deleted real vocabulary. The seven that merged are one verb
filed twice, and the plain card gives itself away every time — `beschweren` glossed "to
complain" (the plain verb weighs things down) illustrated with «Er hat **sich** beim
Manager … beschwert». One merge runs the other way: **`sich besichtigen` is not a verb**,
and its only example was «Das Museum lässt **sich** … besichtigen» — `lassen + sich +
Infinitiv`, the passive substitute, with the pronoun belonging to *lassen*. A card minted
from a construction rather than a lemma.

`merge-forms` refused to run at first, and was right to: an August `keep` on `der
Bekannte` × `die Bekannte` pointed at two cards the adjectival-noun dedupe had since
folded into one. Rulings now carry a `superseded` field, so the record of a question
asked twice and answered differently survives instead of the row being quietly deleted.

**Ten content defects came out of reading those 23 pairs.** `erinnern` was glossed "to
remember", which is the *reflexive's* meaning — plain erinnern reminds somebody of
something. `aufregen` was glossed "to excite" against two examples about people getting
angry. And four plain cards had nothing but reflexive examples.

**The amber codemod, both halves.** `--color-amber` held Atlas blue and was down as an
XS rename. It is not: the token lives in `@theme`, so Tailwind auto-generates
`text-amber`, `border-amber` and `bg-amber` from it, and there were **273 usages across
50 files**. Renaming the token alone compiles, passes the typecheck, and silently points
every one of them at a variable that no longer exists. 18 token occurrences plus 273
utility classes, leaving BrainRoom's four genuine `amber-300` alone — and verified by
grepping the *built* CSS for `.text-accent{color:var(--color-accent)}`, not by trusting
the build to go green.

**Concept search (#38).** Re-confirmed absent, then built. A search box on Library
filters all 140 points across every level into a flat, level-badged list. It searches the
rule text as well as the title, because a learner mostly does not know the German name of
what they are looking for — "polite" reaches Konjunktiv II, "reported speech" reaches
Konjunktiv I — with title matches ranked first so the point that *is* the word is not
buried under the points that merely mention it. The predicate was **moved out of the
component into `lib/grammar.ts` so it could be tested**: the preview pane in this
environment reports `innerWidth: 0`, which makes every rect a lie (LESSONS: a check whose
subject list is empty passes silently), so the verification is seven tests against the
shipped bank rather than a screenshot I could not trust. One of them proves each hit's
index still routes to the point it names, which is the failure that would matter.

**Mobile keyboard hints (#16) — three quarters already done.** Race, Read and the exam
letter carried the attributes; the drill answer input, which the item names, did not.

**Two items declined, with reasons.** *Tokenizer: split fused paste artifacts* says to
gate the rule behind a per-language interface rather than hardcode German — and there is
no per-language interface in `src/`, so the only way to build it today is the thing the
item forbids. It unblocks when the second language pair lands. *The FAB overlaps the
treemap* says in its own text that it needs a ruling on which trade to spend, not a
script; a speculative fix to the app's primary action is what this file has been burned
by before.

**And a fourth collision shape, found and filed rather than half-attempted.** The
reflexive pass could not explain why `erinnern` refused every example written for it. It
is because **27 verb lemmas sit on more than one card once government notation is
stripped**, and `erinnern` sits on three. The governed card claims every surface form of
the verb, so the plain card cannot be illustrated at all — `voc:B1:erinnern` still
carries a reflexive example under a corrected gloss, because the authoring gate refuses
every replacement on the grounds that the matcher attributes the token elsewhere. That is
filed with the measurement.

Corpus 6,646 → 6,639 cards. 965 tests, 0 lint errors, `corpus:validate` and
`corpus:audit` both 0 errors.

---

### Shipped 2026-08-25 — a B2 homework page, and the drill that taught «ihr würdet sein»

A real Sicher! B2 page (Lektion 1, Modul 4) was handed over with one question: **could
a learner get to this from Lexi alone?** Three reading texts about migration and
identity, then a paired TELC task — plan a multicultural school festival with your
partner, propose, agree, counter-propose. Answering that honestly meant measuring
three things rather than one.

**Vocabulary — 80 headwords from the page, checked against the corpus with the app's
own matcher.** 61 had a card, 6 resolved through a compound or a relative
(*Autohersteller* → *Hersteller*), 13 had nothing. Eight are now authored through
`authoring:new` — `der Ausländer`, `multikulturell`, `zerrissen`, `der Schulabschluss`,
`die Informatik`, `der Kommilitone`, `wiedergeben`, `inmitten` — taking the page to
**69 of 80 direct**. The five still missing are one text's description of somebody's
hair and clothing; *flechten*, *der Zopf*, *farbenfroh* and *der Keks* are not what
stands between a learner and this page.

**Grammar — everything the page needs exists.** Konjunktiv II at three levels,
Plusquamperfekt with *nachdem*, Passiv Präteritum, Relativsätze, *Adjektive als Nomen*
for «die Fremden». That is the good news, and it is not the finding.

**The finding: the B2 Konjunktiv II point has 156 exercises and six of them teach.**
The other 150 are `er ___ festlegen.` → *er würde festlegen*, a conjugation table with
a vocabulary list poured through it. The same shape covers **968 items across 10
points** — B1 Konjunktiv II, B1 Plusquamperfekt, B1 Futur I and B2 Konjunktiv II are
each **6 authored of 156**; A2 Konjunktiv II and A1 Perfekt are 10 of 160. `GrammarDrill`
already spends authored items first and caps a sitting at 25, so they are not crowded
out of *order* — they are crowded out of *supply*: 19 of every 25 items in a sitting on
Konjunktiv II are table-filling, for a form whose difficulty at B2 was never the form.

**And seven of those generated items teach German that is wrong.** Four ask for a
würde-form of a verb that has its own Konjunktiv II — «ihr ___ sein.» marks *würdet
sein* correct where German is **wärt** — with the point's own rule, on the same screen,
saying so. Three pair a weather verb with a personal subject: «ich würde regnen», «ich
werde hageln». This is the rule-panel contradiction of 2026-08-24 one layer down: there
the panel disagreed with the question, here the question disagrees with the panel.

All seven are **repaired in place, never deleted** — exercise ids are positions
(`gex:<level>:<point>:<index>`) and every learner's FSRS schedule is keyed on them, so
removing one silently re-points every later schedule. That needed a tool the authoring
family did not have: `fix-exercises.ts`, expect-guarded like `fix-authored`, which
refuses any batch that would change a point's exercise count and checks that invariant
after writing rather than trusting it. The repairs turn each defect into the lesson it
should always have been: «ihr ___ jetzt bestimmt lieber zu Hause. (sein)» → **wärt**.

**A gate so the generator cannot make them again**, in `corpus:validate`. It was too
wide on its first run and is narrower now: *tauen*, *blitzen*, *donnern* and *dämmern*
all take ordinary personal subjects — «der Schnee taut», «ihre Augen blitzten» — so the
obvious "weather verbs" list flagged three correct items. Only precipitation is
genuinely subjectless. See LESSONS, class 2.

**Twenty exercises that drill the move rather than the form.** Nothing at any level
drilled Konjunktiv II *as a proposal*, which is the only thing the page's speaking task
uses it for. Six at A2, six at B1, eight at B2, covering making a suggestion, accepting
one, and countering without contradicting — including the item that closes the
negotiation: «Gut, dann ___ wir uns ja einig» takes the indicative, because knowing when
to *stop* using the Konjunktiv is part of the form.

Adding them needed `corpus:gex` widened. It refused `type`, `order` and `error` outright
— a limitation of its checker, not a ruling, since the bank has always held all five
kinds and the authored items in a typical point are exactly the ones four options cannot
express. Refusing them meant every appended exercise had to be multiple choice, which is
a large part of how the tense points came to read like tables. Each kind is now checked
on its own terms.

**Two things the authoring gate refused, and it was right both times.** `verheiraten`'s
second example was «Er ist seit zehn Jahren mit ihr verheiratet» — the adjective, not
the verb, the same class as `die Braut`/«braut». And the card itself is **dropped, not
fixed**: `verheiratet` already exists at A1, so adding the verb would grow the
verb/participle-adjective collision that BACKLOG still lists as unruled. `wiedergeben`'s
«Sie gab das Gespräch fast wörtlich wieder» was rejected because the matcher cannot
resolve a separated separable verb — the third hand-verified instance of a gap already
filed, and now costing a real card a real example.

Bank 6,193 → 6,213 exercises; corpus 6,638 → 6,646 cards. 958 tests, 0 lint errors,
`corpus:validate` and `corpus:audit` both 0 errors.

> The reader probe moved — verb 0.942 → 0.933, adj 0.960 → 0.945, plural 0.985 → 0.990 —
> and that is the per-class seeding working, not a regression: eight new cards grew the
> verb, adjective *and* noun populations, so all three re-rolled their own samples. Every
> class stays far above its floor.

---

### Shipped 2026-08-24 — eighteen cards carried the same sentence twice

Second session on the sense band, and it did not find what it went looking for.
`corpus:sense` ranks cards by how little their gloss overlaps their examples'
translations; reading the top 60 as a set — rather than one at a time, which is the
whole lesson from the noun-case pass — the *glosses* were mostly fine. What kept
recurring was the pair underneath them:

| card | ex[0] | ex[1] |
|---|---|---|
| `gerne` | «Gerne.» | «Gerne!» |
| `aha` | «Aha!» | «Aha.» |
| `schreien` | «Schreien Sie.» | «Schreien Sie!» |
| `die Welt` | «Hallo Welt!» | «Hallo, Welt!» |
| `zufolge` | «Ihr zufolge kommt er nicht.» | «Ihr zufolge, kommt er nicht.» |
| `solange` | «Bleib, solange du willst!» | «Bleib, solange du willst.» |

**18 cards, and the rule they break is the two-example rule.** `corpus:validate` has
always warned under two examples; these satisfied it with one sentence and a different
final punctuation mark. The card looks stocked, the second review teaches nothing, and
on twelve of the eighteen the "two" examples were a single word («Egal!» / «Egal.»).

**20 examples rewritten, 4 deleted.** The deletions are the cards that had spare good
examples: `der Erfolg` carried six with a duplicate among them, and `die Ware`'s first
two were «Wo waren Sie?» / «Wo waren sie?» — where *waren* is the preterite of *sein*
and the card's own word appears in neither, so both went and three real ones remain.

**Four glosses came off the same reading**, all the shape the last pass named — a
dictionary's note sitting where the English belongs, or a gloss that contradicts the
card's own definition. `drüber` was glossed **"contraction of darüber"**; `Verzeihung`
**"Used to get someone's attention. excuse me, pardon me"**, a usage note fused onto
the front with a full stop mid-field, over a definition that read only "forgiveness";
`solange` **"meanwhile"** while both examples are the conjunction *as long as* and the
definition said so; `knapp` **"scarce"** while both examples are *that was close*.

**Two examples were set in 16th-century type** and are gone: `die Mitternacht` — an
**A1** card — carried «Alſo auff der andern ſeiten / gegen mitter⸗nacht ſollen auch
zwenzig bret ſtehen», and `augenscheinlich` a Gottfried Keller quotation in the same
printing. `ARCHAIC_SPELLING` could never have caught either, because it matches
*spellings* (daß, muß) and these are *characters*.

**Both new rules gate now**, in `corpus:validate`, and both were proved by injection
before being trusted — a twin and a long-s pushed into the corpus, watched to fail,
reverted. Eleven tests pin them.

**What is deliberately not gated, and the number that would have been wrong.** Widen
"the same sentence twice" by a hair and it stops being decidable: **86 cards** have an
example pair above 0.90 character similarity and **143** have two examples with
byte-identical English. Reading that band, a real share are *deliberate and good* —
`der Kopf` teaches «Mein Kopf tut weh» beside «Mir tut der Kopf weh», which is the
dative construction and the entire reason to have two; `der Berliner` has «Ich bin
Berliner» / «Ich bin ein Berliner»; `das Museum` has «am Montag» beside «montags». A
check over that band would delete the best pairs in the corpus. It is filed as a
reading list instead. Same shape as the 88 from this morning: one half of an idea is
decidable and the other half is judgement. See LESSONS, class 2.

958 tests, 0 lint errors, `corpus:validate` 20 errors → **0**, `corpus:audit` 0 errors,
reader probe unchanged (verb 0.942 · plural 0.985 · adj 0.960).

---

### Shipped 2026-08-24 — «Er braut Bier» was teaching the word *bride*

The `alle` pass ended by filing five cards it could not fix by correcting the gloss,
because on those it is the **examples** that are wrong. Reading them for a pattern
turned up something better than five fixes: three of them fail the same *decidable*
test, and German supplies it for free.

**A German noun is always capitalised.** So if the only token in a sentence that
resolves to a noun card is lowercase, that token is the homograph and the headword is
genuinely absent — no judgement required. `matcher.ts` indexes lowercased surface
forms, which is right for reading (a learner meeting «BRAUT» in a headline still knows
the word) and wrong as *evidence*, and the authoring gate had been asking the matcher
the evidence question all along.

**49 examples on 32 cards, and on 17 of them every example was like that** — the card
taught nothing correct at all:

| card | shipped example | what the sentence actually contains |
|---|---|---|
| `die Braut` — bride | «Er braut Bier.» ×2 | *brauen*, to brew |
| `der Schritt` — step | «Wer schritt ein?» ×2 | the preterite of *einschreiten* |
| `die Naht` — seam | «Das Ende naht!» | *nahen*, to draw near |
| `der Bedarf` — need | «Es bedarf der Übung.» ×2 | *bedürfen*, 3sg |
| `das Rennen` — race | «Pferde rennen.» | *rennen*, to run |
| `der Rahmen` — frame | «Können Sie das Bild rahmen?» | *rahmen*, to frame |
| `die Tiefe` — depth | «Er hat eine tiefe Stimme.» ×2 | the adjective *tief* |
| `der Samt` — velvet | «…eine Orange samt Schale» | the preposition *samt* |
| `das Los` — lottery ticket | «Muss los!» | the particle *los* |
| `der Tod` — death | «Sie war fast tod.» | the adjective — and misspelled, it is *tot* |

Every one hand-read; all 49 were defects. **57 examples on 34 cards are rewritten**,
which is the 49 plus four the reading found beside them that the rule cannot see —
`die Weise` led with «Weise Worte!» (the adjective, capitalised only because it is
sentence-initial), `der Schnitt` with «Er schnitt Grimassen», `die Klage` with «Klagen
nützt nichts» (singular *nützt*, so it is the nominalised infinitive, not the plural
noun), `die Angel` with «Er ging angeln» — and the two remaining cards from the filed
five: `wild`, illustrated only as the noun *der Wilde*, and `aber`, an A1 card glossed
*but* whose two examples were both the modal particle and whose **definition described
the particle too**, so gloss and definition disagreed on which word the card was for.

**The rule is now a gate in three places, which is the point of the entry.** The
defect existed because `exampleTeachesWord` — the check that "refuses to write a card
it cannot verify" — asked only whether *some* token resolved. `headwordEvidence` in
`scripts/corpus/lib.ts` is the shared rule now: `corpus:validate` errors on it,
`fix-authored` refuses a replacement that has it, and `authoring:new` cannot write one.
Proved by injection before it was trusted — fed «Tom braut jeden Samstag Bier» for
`die Braut` and a sentence with no *Schritt* in it, and watched both come back refused
with different reasons. Five tests pin it.

**The mirror check is deliberately not enforced, and that is the lesson.** Written wide,
the same idea also flagged verbs and adjectives proved by a capitalised token, and
reported **137**. The extra 88 are mostly ordinary German — «beim Tanzen», «bei Rot»,
«im Wesentlichen» are nominalisations of the very word being taught — and "fixing" them
would have made cards worse. Lowercase *disproves* a noun; capitalisation proves
nothing about a verb, because nominalisation is available to everything. The 88 stay
open under the reading order in `corpus:sense`, where at least one (`wild` → «Seid ihr
Wilde?») was a genuine defect and nothing mechanical separates it from the rest. See
LESSONS, class 2.

Two glosses were repaired on the way past, both broken fields rather than judgements:
`das Vorhaben` was glossed **"gerund of vorhaben"** — a dictionary's grammatical note
sitting where the English goes, and the string recall mode grades against — and
`die Angel` **"tackle, fishing rod, line, and rod)"**, its own definition truncated
mid-parenthesis into four senses, two of which are parts of the object.

One new sentence was rewritten a second time before it landed: «Machen Sie bitte einen
Schritt nach vorn» opens with an imperative, which the word-order builder leaves
capitalised — the acknowledged 23.7% residue of the tile-casing fix — so it became
«Bitte machen Sie…» and stopped announcing position 1. Checked mechanically against
`citationTiles`, not by eye.

952 tests, 0 lint errors, typecheck and build green, `corpus:validate` 49 errors → **0**.
The reader probe came out bit-identical (verb 0.942 · plural 0.985 · adj 0.960), which
is what should happen when 57 sentences change and no indexed form does.

---

### Shipped 2026-08-21 — the conjugation drill printed «gelten als + t» as the answer

Third drill audited, third defect, and this one had already been fixed once — somewhere
else. `matcher.ts` learned on 2026-08-20 that *a term is not always a lemma*: the corpus
writes government notation into the headword on purpose. The conjugation drill never got
the memo.

**Three cards printed invented German as the correct answer**, all hand-verified:

| card | *ich* form | Partizip II |
|---|---|---|
| `gelten als + N` | «gelten als + e» | **«gelten als + t»** |
| `sich etwas vorstellen` | «etwas vorstelle» | **«geetwas vorstellt»** |
| `sich wenden an` | «wenden ae» | **«gewenden at»** |

**And 57 reflexives were rendered without their pronoun.** `conjugate` strips `sich`
before inflecting, so `sich fühlen` at *ich* returned the bare «fühle» — real German, but
not what a learner has to produce. This project had already ruled on exactly that:
`canTransform` excludes reflexives because *"the finite form alone drops the pronoun's
`mich`… grounded means never showing a sentence fragment that is actually wrong."* The
ruling was applied to the transform drill and not to this one, while `ReflexiveItem` sat
there doing it properly.

`conjDrillable()` is now the single gate behind the pool and eligibility, on one
decidable rule — *after stripping `sich`, a term still carrying a space is a phrase, not
a lemma* — plus the project's own reflexive ruling. **A hole it opens is filed, not
hidden:** nine to eleven *separable* reflexives (`sich vorstellen`, `sich ausruhen`) now
have neither drill, because `isReflexive` additionally requires `!separable`. That trade
was taken deliberately — a card losing coverage is a smaller harm than a card teaching
wrong German — and BACKLOG carries the fix, along with two conjugator bugs found beneath
it (`wohlfühlen` and `vorbereiten` both return `separable: null`).

**What the audit found clean is worth recording too.** Simulating all **34,348**
conjugation items over 1,108 verbs: **zero** with fewer than four options, **zero** where
a distractor is also correct, and **zero** where the answer is the only option of its
word-count — which verifies the claim in `ConjItem`'s own comment that a phrasal answer
(Perfekt, Futur I, Konjunktiv II) is not given away by being the only multi-word choice.
Gender is clean by construction: three fixed buttons, no pool to leak.

Both audit numbers arrived wrong first. The thin-option count read 1,588 until the
simulation included the *pad* the real item runs; the corruption count read 2 until a
heuristic was replaced by the decidable rule above. Recorded in [AUDIT.md](AUDIT.md),
which is the ledger for this pass.

926 tests, 0 lint errors, typecheck and build green.

---

### Shipped 2026-08-24 — the `alle` class, sized honestly and seven of it fixed

`alle` — glossed *finished*, illustrated twice with the pronoun *everybody* — was found
by playing the app and fixed on the 21st, and the class it belonged to was left open with
"size unknown". An earlier attempt to size it reported 665 and was wrong about all twelve
hits checked, because a shell-escaped stemmer regex silently stripped nothing. So this
pass starts with a **stemmer self-test that refuses to rank anything if it fails** — and
it did fail, twice, before a single card was scored.

**The instrument is a reading order, not a detector.** `npm run corpus:sense` scores each
card on how much its English gloss overlaps its examples' translations, and ranks the
lowest first. A card can score zero and be perfectly fine, because a good translation
paraphrases — *auflösen* "to dissolve" against «Before moving to Canada she had to give
up her flat» shares no word at all. So the score only decides what to read, and every
number below was read.

**What that yields, and the number the class actually needed:**

| | population | hand-read | defects | yield |
|---|---|---|---|---|
| zero-overlap band | 698 (10.8%) | 33 | **12** | ~36% |
| unbiased random draw | all 6,452 | 18 | **0** | ~0% |

So the class is real and much larger than the one card previously confirmed — and it is
**concentrated rather than diffuse**. The band is worth working; the corpus at large is
not obviously rotten. With 0 of 18 the prevalence is bounded loosely, not counted, and it
is left that way.

**Seven fixed, by correcting the gloss.** In each the examples are good German and the
gloss simply did not describe them: `ausfallen` was glossed **"to sortie, to sally"**
while both examples are «Der Server war ausgefallen»; `das Mittel` "agent, appliance"
against «Er hat unendliche Mittel» — funds; `abbauen` "to dismantle" against «Stress
abbauen»; `abhauen` "to cut off" against «Ich muss abhauen»; `abhängen` "to depend"
against «mit uns abhängen»; `vertreiben` "to force to leave" against «sich die Zeit
vertreiben». And `ambulant` was glossed **"ambulant"** — its own English cognate, and a
false friend: German *ambulant* is medical *outpatient*, English *ambulant* means able to
walk. Glossing a false friend with itself teaches the trap instead of the word.

**Five filed rather than fixed**, because there the *examples* are wrong, not the gloss —
`die Braut` illustrated with «Er **braut** Bier» (the verb *brauen*), `wild` with «Seid
ihr **Wilde**?» (the noun), `das Durcheinander` with «Tom ist **durcheinander**» (the
adverb), and `aber` — A1, glossed "but" — whose two examples are both the modal particle
and never the conjunction. The first three are `alle` exactly: the letters are present so
the authoring gate's matcher is satisfied, but the word in the sentence is another
lexeme. Also filed: `voc:B1:aneignen` duplicates `voc:B2:sich aneignen`.

947 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-24 — the rule panel contradicted the question it was attached to

Both from playing a real session, and reported with screenshots.

**«Hier ist der ___ König» opened a page about verb endings.** The item asks for an
*adjective ending*; the panel underneath it opened `Personalpronomen (Nominativ)`, whose
text reads *"The subject pronoun decides the verb ending."* Right case, wrong system —
and worse than merely unhelpful, because it answers a question the learner was not asked
and quietly implies the two are the same thing.

The cause is that `CASE_POINT` keys on the **case**, and the Kasus drill builds two very
different items under one case: *which article?* and *which adjective ending?* Only the
first is really about the case. `buildCaseItem` already knew which declension it had
chosen — weak, mixed or strong — it simply did not return it, so the item had nothing to
link on. It does now, and an adjective item opens the page that teaches that declension:
`Adjektivdeklination: nach bestimmtem Artikel (schwach)` and its two siblings. The label
names it too, so the panel header says *Adjektivdeklination · after the definite article*
rather than just *Nominativ*.

This is the same defect `CASE_POINT` was introduced to fix one level up — its own comment
says it exists "because a Futur I card opened the Perfekt rule". Same mistake, one grain
finer. Both maps are now checked against the shipped lexicon by a test, because a rule
link that resolves nowhere fails silently: the panel just does not open.

**«durch den ___ Mittag» is not German.** `durch` needs a noun you can pass *through*,
and the drill pairs a preposition with any noun in the corpus, so it produced that and —
with the adjective flavour — «durch den neuen Mittag». Removed from the Akkusativ
prepositions for exactly the reason `während` was never in the list, which the code
already says out loud: *"it only takes temporal nouns («während der Lampe» is nonsense)"*.
`für`, `ohne` and `gegen` read plausibly with almost any noun, and `gegen` even keeps its
temporal sense («gegen den Mittag»).

947 tests, 0 lint errors.

---

### Shipped 2026-08-24 — the builder was spelling its own answer, and the Vorfeld is now taught

Two rulings from the maintainer, and both changed the shape of the work.

**"Don't narrow the drill."** The sentence-builder accepts one word order where German
permits several, and the two fixes on the table were to restrict the pool or to pin
position 1 in every prompt. Both make the check honest by *hiding* the flexibility — and
that flexibility is one of the characteristic things about the language. So the drill
keeps its whole pool, and the freedom became content instead.

**New A2 point: `Das Vorfeld: was vor dem Verb steht`** (10 exercises). The bank
mentioned this three times and never showed it: A1 closes with "the verb placement is
fixed — the rest can move", B1 gives it one section and one example, C1 ends with
"emphasis can front one element". **The word *Vorfeld* did not appear in the bank at
all.** The point puts one sentence on the page four ways — *Ich fahre morgen mit dem Zug
nach Köln* / *Morgen fahre ich…* / *Mit dem Zug fahre ich…* / *Nach Köln fahre ich…* —
says what each one puts in focus, and drills the constraint that makes «Morgen ich fahre
nach Köln» wrong: one element before the verb, not two, which is the commonest word-order
error an English speaker makes. `GRAMMAR_COUNTS` 139 → 140 points, 6,183 → 6,193.

**And the builder was giving the answer away — a bigger defect than the one that started
this.** German capitalises the first word of a sentence *and* every noun, so a tile's
capital carried two different things: *I am a noun*, which the learner needs, and *I was
first*, which is the whole answer. «Ich · treffe · meine · Freunde · am · Wochenende»
could be solved without reading any German. Tiles now render in **citation case** and
grading ignores case, since case was never something the builder let the learner choose.

**4,565 of 6,020 drills (75.8%) are corrected.** The first pass covered function words —
ich, mein, heute, der, was — and playing the drill afterwards found the next group:
«Habt ihr Hilfe angeboten?» still showed *Habt* capitalised among lowercase tiles.
Auxiliaries and modals are a closed class, so they could be added. **The remaining 23.7%
are left leaking on purpose**, and each is an *open* class — imperatives (Mach, Öffne),
full finite verbs (Kommst), adjectives (Nächste). Enumerating those is the
pattern-instead-of-lexicon mistake LESSONS records, and the obvious lexicon does not help:
`lookupSurface` is case-sensitive by design — its own comment is *"`Essen` stays the noun
and `Morgen` stays the morning"* — so asking it about a capitalised first token resolves
*Können* to the noun *das Können*, and acting on that would lowercase a real noun. `sie`
and `ihr` are excluded deliberately: the formal *Sie* is capitalised everywhere and no
token distinguishes it.

**A fronting chunker was prototyped and rejected**, which is the honest reason the
general builder still accepts one order. Over eight sampled sentences only three of its
suggested frontings were valid: it offered them for W-questions («Was sind Sie von Beruf»
→ «Von Beruf sind Sie was»), across a coordinating *und*, and for adverbs nested inside a
prepositional phrase («seit **heute** Morgen»). Every sample batch surfaced another
invalid class — the signature of an approach that cannot be patched into soundness — and
accepting a wrong order teaches bad German, which is worse than rejecting a good one.

**"Duplicates aren't acceptable."** Four adjectival nouns were carded twice, *Bekannte*
three times. `corpus:dupes` groups by identical term and `der/die Bekannte` ≠ `der
Bekannte` as strings, so they were structurally invisible to it — the same blind spot the
singular/plural pairs had. The `set.term` added earlier today makes them expressible:
normalise the headword, and the two that land at another level are handed on to
`corpus:dupes`, which keeps the lower one and unions the content. Done in two passes,
because `byId` is built once and two rows renaming onto the same target in one run would
both write that id. **6,642 → 6,637**, content absorbed rather than lost — *Verwandte*
3→6 examples, *Bekannte* 5→6, *Vorgesetzte* 3→5, *Abgeordnete* 3→5 — and `ID_MAP`
1,398 → 1,404 so no schedule is stranded.

944 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-24 — fix the engine, not the sentence

Two cards from the negation homework — `überreichen` and `aushändigen` — were held back
because the authoring gate refused their examples. The easy way out was to rewrite the
examples into the bare-infinitive frame, which is the one frame the matcher always
handles. **That is the content bias BACKLOG already warns about**: it pushes every
separable verb's examples toward the one shape where the prefix never moves, which is
the shape a learner least needs to see. So the engine was fixed instead, and both cards
went in with the sentences the homework actually used.

- **`überreichen`** was unsplittable because `über` sits in neither prefix list — German
  uses it both ways, and the file resolves that ambiguity by data rather than by rule.
  It gets a table row like `übersetzen`, `überlegen` and `überzeugen` before it:
  inseparable, so **überreicht** with no `ge-`.
- **`aushändigen`** splits on `händigen`, a bound root — modern German has only
  *aushändigen* and *einhändigen*, never the bare verb — so it was missing from
  `SEED_ROOTS` and the whole compound came out as **geaushändigt**. Added; `einhändigen`
  is fixed by the same row.

Both now conjugate correctly and both cards passed the gate **with their original
examples**: «Der Präsident überreichte dem Sieger die Medaille» and «Das Geld darf nur
dem Kontoinhaber ausgehändigt werden». **6,640 → 6,642.**

**And the gate's own guarantee is now measured: 60 of the corpus's 1,212 verbs are
declined by the engine** — almost all of them pattern cards whose headword deliberately
carries government notation (`verzichten auf + A`, `gehören zu + D`) or a disambiguator
(`ansprechen (Person)`). Every one produces nonsense if inflected, and every one is
`reliable: false`, so the drill never sees them. That is the property which meant the two
verbs above were never *wrong* on screen, only missing — and it is now pinned by a test
using real shipped cards rather than an invented word.

931 tests, 0 lint errors, `corpus:validate` PASS · verb probe 0.937 → 0.942.

---

### Shipped 2026-08-24 — a headword that was not German, and four words carded twice

`voc:B1:der Vorsitzender` had **both halves inverted**. Adjectival nouns decline like
adjectives, so the form depends on what precedes them: strong *ein Vorsitzender*, weak
*der Vorsitzende*. The headword as it stood — *der* plus the strong form — is not German
in any context. Its plural then held the **feminine singular** (*die Vorsitzende*) where
it needed *die Vorsitzenden*. Fixed, along with `der Einzelne`'s missing plural.

**The class already had a settled convention, which is what made the two stand out:**
nine cards read `der/die X` with plural `die Xen` — Bekannte, Verwandte, Angestellte,
Reisende, Abgeordnete, Vorgesetzte, Beschäftigte, Geflüchtete, Wahlberechtigte. So the
fix was to join it, not to invent something. `der Beamte` deliberately stays outside:
its feminine is *die Beamtin*, a separate word, so the der/die form would be wrong there.

**`genderfix.ts` gained `set.term`.** It could already move an id when a corrected
*article* changed the term; it could not when the corrected *noun form* did, and the two
need exactly the same machinery — collision guard, cumulative `ID_MAP`, absorbing a
retired card's examples. The rename block moved out of the gender-only branch and now
runs from either cause. `ID_MAP` 1,397 → 1,398, so no learner's schedule is reset.

**And the class turned out to hold four duplicates**, which is the larger finding and is
filed rather than fixed: *Bekannte* is carded **three times** (`A1:der/die Bekannte`
plus a male and a female card at B1), and *Verwandte*, *Abgeordnete* and *Vorgesetzte*
twice each — two of those **at the same level**. One word, several ids, several FSRS
schedules. That is a merge, and `corpus:dupes` owns merges; `genderfix` aborts on an
undeclared collision precisely so one cannot be smuggled in as a rename.

929 tests, 0 lint errors, `corpus:validate` PASS — warnings 809 → 808, and the plural
probe 0.98 → 0.99 off its own population changing.

---

### Shipped 2026-08-24 — all eleven drill modes swept, and I had measured the wrong engine

**`gegenüber` and `wohl` were missing from `SEPARABLE`.** `splitPrefix` never fired, the
weak generator inflected the whole compound as a simplex, and — the part that mattered —
it still returned `reliable: true`, so instead of being gated out the wrong form was
offered to a learner. `gegenüberstellen` (C1, shipped) produced **gegenüberstellt** for
*gegenübergestellt*. Both prefixes added, `fühlen` added to `SEED_ROOTS` because Lexi
does not card it, and four tests pin it — including one asserting that `aushändigen` and
`überreichen` stay **unreliable**, since that is the only reason their nonsense forms
never reached anyone.

**The claim that sent me here was mostly wrong, and the correction is the more useful
finding.** Yesterday's entry says `auflösen` prints «geauflöst» in the drill. It does
not. Every measurement behind that ran the conjugator from a bare `node` script, and
`splitPrefix` only splits a verb whose **root** is known — a lexicon seeded from the
corpus at boot. Primed the way the app primes it, `auflösen` returns **aufgelöst**.
One of the five reported instances was real. The same mistake made the reliability gate
look broken when it was working correctly, so two perfectly good cards were held out of
an authoring batch for no reason. Struck through in place above; LESSONS Class 2 carries
the rule — *a pure function with a seeded table is not pure until the table is seeded.*

**One sound instrument did come out of it:** checking the conjugator's Partizip II against
the forms **the corpus itself attests** in its example sentences — real German as the
reference rather than a regex over spelling. **262 verbs agree, 0 disagree.** It only
sees verbs whose examples contain a Perfekt, but it is a real floor under the engine.

**And the drill sweep is complete — all eleven modes.** Two are clean by construction
(`gender`: three fixed buttons; `case`: four distinct articles from a fixed table per
gender). Three were broken and are fixed (`cloze`, `plural`, `conj`). The five type-in
modes grade soundly: `canon` → `norm` (folds ä→ae, ß→ss, so *schoen* matches *schön*) →
edit-distance-1, with a *near-miss* state that says "right word, spelling drifted"
instead of marking it wrong. That leaves one real defect:

**🟠 `order` accepts exactly one word order, and German permits more.** The check is
`built.join(' ') === target.join(' ')` — the original sentence and nothing else. But the
finite verb goes second and *any* constituent may hold first position, so «Ich fahre
morgen nach Berlin» and «Morgen fahre ich nach Berlin» are both correct and the drill
marks the second wrong. **That is this project's worst error class.** A narrow probe
flagged 64 of 6,023; six of ten hand-checks were genuine and four were the probe mangling
the sentence — so 64 is not the number, and the true class is *larger*, since that probe
tests one pattern out of many. Filed rather than patched: enumerating valid orders needs
a parser, and the tractable fixes (restrict the pool, or pin position 1 in the prompt) are
a design decision.

929 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-21 — a homework page on negation, and the half of it Lexi never taught

Three photographed pages — a B2 coursebook module („Missverständliches“) and Dreyer §14
*Negation mit nicht (Stellungsregeln)* with its eighteen practice sentences. Checked
against the corpus before anything was written, which is the point of checking:
**forty of the sixty-six candidate headwords were already there.**

**`Die Stellung von „nicht“` taught six placement rules; Dreyer lists ten.** The four
missing ones are a single idea the point never states — **nicht stands before anything
the verb still needs to its right**: the prepositional object («Er interessiert sich
nicht für Politik»), the place the verb requires («Sie wohnt nicht in Münster»), the bare
noun that completes it («Er wird nicht Arzt»), and the noun of a Funktionsverbgefüge
(«die Maschine nicht in Betrieb nehmen»). Also added: the Satznegation frame it hangs on
(nicht goes after the case objects and most Angaben, as late as the rules allow), the
Modal-Angabe as an always-partial negation, and Dreyer's closing note that word order
alone cannot separate Satz- from Teilnegation.

**One of those four was already being tested.** The exercise «Sie wohnt ___ in München.»
has shipped since the point was written, and no rule section covered it — the existing
*"before a directional phrase"* is **wohin**, and Münster is **wo**. That is the mirror
of the Akkusativ defect fixed the day before: there a learner was taught something
untrue, here they were tested on something untaught.

**And the exercises had drifted from the title.** Of the nineteen, **fourteen were
`choose` between nicht / kein / nichts** — which is *which negator*, the job of A1's
`Negation: nicht vs. kein`, not *where it goes*. Position is a word-order fact, so the
ten added are mostly `order` (build the sentence) and `error` (find the misplaced
nicht). Merging is by prompt, so the originals survive.

**New B2 point: `Verneinung durch Wortbildung: un-, miss-, in-`** (14 exercises), because
the coursebook page's exercise 5a is entirely negation *inside* the word and A2's
`Wortbildung: Adjektive` stops at `un-` and `-los`. What it adds is the part that costs
marks: **miss- is not a negator.** `missverständlich` is not the opposite of
`verständlich` — that is `unverständlich` — it means *liable to be misunderstood*, a
different claim. Plus the one genuinely predictable rule in the system: `in-` attaches
only to loanwords and assimilates to what follows (intolerant · illegal · immobil ·
irreparabel), and `-frei` vs `-los` (schuldenfrei vs schuldlos). `GRAMMAR_COUNTS`
138 → 139 points, 6,159 → 6,183 exercises.

**Twelve cards written, 6,628 → 6,640**, all through the machine gate. Three candidates
were held back rather than forced: `überreichen` and `aushändigen` because the
conjugator builds an impossible participle for them (see below), and `der Vorsitzende`
because a malformed card for it already exists. Two more needed `sameAsGerman` declared
— *intolerant* and *Erosion* genuinely are the English word, and the gate is right to
refuse a gloss that silently repeats its headword.

**The gate's refusals turned up a live defect in shipped content.** `conjugate` fails to
identify the prefix on some verbs and glues `ge-` onto the front of the whole word:
~~**`auflösen` → «geauflöst»** and~~ **`gegenüberstellen` → «gegenüberstellt»** are both in
the corpus, both conj-eligible, and both currently printed as the correct Partizip II in
the conjugation drill. Five instances hand-verified against five hand-verified controls
(`abschreiben`, `ankommen`, `vorbereiten`, `gehen`, `geben` all correct), and filed
**without a count** — a check keyed on prefix *spelling* flagged 29 and was wrong about
nearly all of them, because `ge` is not a prefix in *gehen* and `teil` is not one in
*teilen*. LESSONS carries the rule: morphology is not string prefixes.

> ⚠️ **Corrected 2026-08-24: `auflösen` was never broken, and the paragraph above
> overstates the blast radius.** Every measurement behind it ran the conjugator
> **unprimed**. `splitPrefix` only splits a verb whose *root* is known, and the root
> lexicon is seeded from the corpus at boot — so a bare `node` script sees a different
> engine from the one the app runs. Primed, `auflösen` returns **aufgelöst**, because
> `lösen` is a card. `aushändigen` and `überreichen` are wrong in both states but come
> back `reliable: false`, and `canConjugate` is exactly `conjugate(v).reliable`, so the
> drill never offered them — the gate was doing its job and the two cards did not need
> to be held back. **One card was genuinely affected: `gegenüberstellen` (C1).** Fixed
> below; the strike-through is left in place rather than deleted, per LESSONS Class 7.

926 tests, 0 lint errors, `corpus:validate` PASS.

---

### Shipped 2026-08-21 — the plural drill asked 191 questions that had no answer

The full pass begins ([AUDIT.md](AUDIT.md) is its ledger). The cloze leak fixed earlier
today was a *shape* defect — the answer looked different from its distractors — so the
first thing the corpus track asked was whether any other drill has the same shape. One
does, and worse.

**`plural` was gated on `w.plural` being truthy, and that field holds five shapes.**
Audited over all 3,200 noun cards carrying a plural: **399 were broken**, every one of
them hand-verified.

| shape | n | what the learner was asked |
|---|---|---|
| `"nur Singular"` / `"nur Plural"` | 114 | *choose the plural* of `das Obst` — the answer states there isn't one |
| `"—"` | 75 | *choose the plural* — the answer is a dash |
| `"-en"`, `"-s"`, `"-n"` | 201 | taught `"-s"`, never `die Handys` |
| `"die –"` | 2 | malformed |
| bare stem `"Themen"` | 7 | missing its article |

And because a non-full plural falls back to drawing distractors from **other nouns'**
plurals — overwhelmingly full `die …` forms — the answer was in every case the only
option of its shape. `das Obst` offered **"nur Singular"** against *die Namen · die
Berufe · die Länder*. Guessable without reading a word of German, and **191 of the 399
were asking a question with no answer at all**.

Fixed at the gate rather than in the item. `askablePlural()` admits only a full `die …`
form, and is now the single predicate behind the pool, the eligibility check and the
item — so the fallback branch that produced the mismatched shapes is gone, and "no
plural" stays true on the card face where it belongs without becoming a question.

**Then the 208 that really do have a plural were expanded, so they return through the
front door.** 177 mechanically (`die Verabredung` + `-en` → `die Verabredungen`) and
**31 by hand**, because they cannot be done by rule: the umlaut falls on a compound's
*final* stem vowel (`der Abschluss` + `¨-e` → **die Abschlüsse**, not *Äbschluss*), the
tail-replacement shorthands each name a different ending (`-träge`, `-wörter`, `-güter`),
`das Dilemma` takes a Greek plural, and an attributive adjective must decline —
`die erneuerbare Energie` → **die erneuerbaren Energien**, which the mechanical pass got
wrong and hand-checking caught. The expect-guard refused 17 rows where the level in the
id was guessed, which is exactly its job. Askable plurals **2,801 → 3,009**;
`corpus:validate` PASS, 0 errors.

**And the instrument that measures all this was itself broken.** The reader probe
reported the adjective rate falling 0.955 → 0.945 on a change that touched no adjective.
`sample()` is a full Fisher–Yates shuffle drawing `population − 1` values, and all three
probe classes shared **one** seeded stream — so growing the noun population by 208 spent
208 extra draws and silently re-rolled which 200 adjectives were tested. Each class now
carries its own seed. Verified by running the new probe against both corpora: verb and
adjective come out bit-identical, and only plural moves — 0.98 → 0.97, which is real,
because 208 cards that the probe's `/^die\s/` filter had always excluded are now inside
it. **Every probe delta recorded here before today shares that flaw**; LESSONS Class 2
carries the rule.

922 tests, 0 lint errors, typecheck and build green.

---

### Shipped 2026-08-21 — a drill that could be solved without German, and three findings withdrawn

The real-device pass (BACKLOG Now #1) run on a booted iPhone 17 Pro / iOS 26.5 against
the deployed build. Two defects came out of *playing* it that no amount of reading had
found — and three of the pass's own findings had to be withdrawn, which is most of what
this entry is for.

**The cloze answer was the only capitalised option — 261 cards.** Card 7 of a real
session asked «\_\_\_\_\_ Mut.» and offered *dann · hier · auch · **Nur***. `ClozeItem`
takes its answer from the surface **as it appears in the sentence**, so a
sentence-initial blank yields `Nur`, while the distractors are drawn as citation forms,
which for everything but nouns are lowercase. The item was solvable by a learner who
reads no German at all — and the function's own comment says the distractors exist "so
the options read as genuine candidates rather than the one word that fits". A capital
letter defeated it. Measured over the shipped corpus using this file's own
`drillExample` and `wholeWordRe` copied verbatim: **261 of 5,684 cloze-eligible cards
(4.6%)**, and worst where it matters most — **70 at A1**, including the entire
question-word paradigm (*wer, was, wo, wann, wie, warum*) and *morgen · gestern · hier*.
`matchInitialCase()` raises the distractors to the register the sentence imposed, rather
than lowering the answer, because the answer has to be the string that actually goes in
the blank: *"nur Mut"* is not a sentence. Nouns are untouched — their citation form is
already capitalised, so nothing moves. Four tests pin it.

**`alle` taught one word and illustrated another — in the first ten cards a new user
sees.** The A1 card glosses *finished*, defines it *"finished; gone"*, and carries
synonyms *aus · auf · leer* — all correct for colloquial «Die Milch ist alle». Both of
its examples were «Alle lügen.» / «Alle reden.» — the **indefinite pronoun**, a
different lexeme. Neither example contained the word the card teaches. The authoring
gate passed it because `alle` *is* literally present, and presence is not sameness of
sense; this is the homograph gap filed in BACKLOG showing up as a content defect rather
than a matcher one. Fixed by replacing the two examples, not the facts, because the
pronoun reading is **already taught** — `gram:A1:Richtungsangaben & Indefinitpronomen`
states it outright ("Indefinite: man, etwas/nichts, alle"), so the word card should
carry the sense the grammar layer does not. Through `fix-authored.ts`, expect-guarded,
0 refused; exactly one entry moved in `detail.json`; `corpus:validate` PASS, reader
probe unchanged.

**The one lint error is gone**, so a config written to fail the build on a11y can mean
something again. 0 errors, 916 tests.

**Three findings withdrawn, and they are the reason this pass was worth running.** The
card does **not** swallow vertical scroll: its `touch-action` is `pan-y` and Motion never
calls `preventDefault` on a vertical gesture — proved with a controlled instrument, after
a matched-control simulator run had convinced me otherwise. The FAB does **not** trap
content: `pb-20` already guarantees it, and at full scroll nothing interactive remains
beneath it on any route. And a probe claiming 665 gloss/example mismatches was a broken
stemmer — twelve hand-checks, twelve false positives. Recorded in LESSONS Class 7 with
the two rules they produced: *synthetic input cannot distinguish a blocked gesture from
an unproducible one — instrument the mechanism*, and *for anything that floats, measure
the invariant the code claims, not the snapshot you took*.

Still open and now stated rather than assumed: the UmlautBar behind the keyboard was
never reached (a cloze is multiple-choice, not typed), and standalone-PWA safe areas,
landscape and Dynamic Type remain untested.

---

### Shipped 2026-08-20 — pronoun order lands at B1, and the B2 Akkusativ rule was too flat

Working the *Neue Heimat* Modul 1 exercises by hand — the page the B2 point below was
built from — turned up one gap and one defect.

**The gap: B1 had nothing on word order.** Between A1's `Wortstellung & Fragen`
(verb-second) and the B2 Mittelfeld point there was nothing, so a learner with the level
filter at B1 got no word-order drills at all — at exactly the level the courses teach
them. New point `Wortstellung: Pronomen im Mittelfeld` (B1, 12 exercises, 5 rule
sections), and it is not a thinner copy of B2: it teaches the move a **pronoun** makes,
which no point in the bank stated. A2's `Dativ: Pronomen & Stellung` gives the two-object
rule with the subject always a pronoun, so the learner never meets the case that breaks
it — a pronoun runs to the front of the Mittelfeld **past a noun subject too**:
*«Gestern hat mir mein Freund geholfen»*. Nouns keep Dativ first, pronouns flip to
Akkusativ first, and a pronoun beats a noun whatever the cases.

**The defect: the B2 rule said an Akkusativ noun stands behind the Angaben, flat.** Only
an indefinite one does. A definite Akkusativ is known information and may cross the
Angabe — *«Ich habe die Rechnung gestern in die Filiale geschickt»* — which is one of the
two model answers Dreyer §22 prints for its own worked example. The flat version does not
just omit a case: it marks a correct sentence wrong. Rule 482 → 624 chars, a
`known information moves left` section, and three exercises including the one that would
have failed. Recorded in LESSONS Class 6, with a new checklist line: *before shipping a
teaching rule, write the sentence it would reject.*

`GRAMMAR_COUNTS` 137 → 138 points, 6,144 → 6,159 exercises. `corpus:validate` PASS.

---

### Shipped 2026-08-20 — pattern cards can be read, and the Mittelfeld is taught at B2

The second *Neue Heimat* page is grammar, not vocabulary — Modul 1's Mittelfeld word
order. Checked the same way, and the vocabulary was almost entirely covered already
(19 of 31; most of the rest is metalanguage that lives in the grammar layer as
`pos: grammar` cards, not as nouns). Two things came out of it.

**The matcher can now read a pattern card — 0 of 44 → 39 of 44 (88.6%).** A governed term
is not a lemma, and `matcher.ts` had been conjugating the string *"verzichten auf + A"*.
`government()` now splits it into lemma + required preposition and matches only when the
preposition is genuinely in the clause, so *«Sie wartet auf ihr Visum»* is the pattern and
*«Sie wartet»* stays the plain A1 `warten`. Three causes, and only the first was obvious:
the lookup key; then contractions, because *«hängt **vom** Anlass ab»* carries `von` and
no token spells it; then the search window, because a separable particle only ever lands
*after* its verb while a governed preposition precedes it in every Perfekt clause. The
pattern check also had to outrank the separable check, or plain `abhängen` won *hängt* on
the particle alone. Reader probe verb rate 0.936 → 0.941, everything else flat, PASS.

The five that remain are multiword lemmas (`Rücksicht nehmen auf + A`,
`Heimweh haben nach + D`, …) and are declined by design: which word carries the
inflection is not decidable from the string, and a wrong match is worse than a miss.

A five-card "regression" in the control class turned out to be the fix working — the
plain `verzichten` card's own example is a `verzichten auf` sentence, so the more
specific card now claims it. Recorded in LESSONS Class 2, because the probe could not
tell a wrong answer from a better one.

With that in place `denken an + A` and `warten auf + A` passed the gate and were
written: **6,623 → 6,625**.

**Mittelfeld order is now taught at B2, where the courses teach it.** `TeKaMoLo &
Satzklammer` stays at C1 — its id carries FSRS progress and the bracket is the harder
half — and the new B2 point `Mittelfeld: Ergänzungen & Angaben` (14 exercises, 6 rule
sections) covers what C1 genuinely does not: the **Ergänzungen**. C1 states the *pronoun*
rule ("es ihm"); the noun rule runs the other way — Dativ in front of the Angaben,
Akkusativ behind them, prepositional object last — and a learner holding only the pronoun
rule orders every noun pair wrong while believing they know the system. Introduce at B2,
consolidate at C1: a spiral, not a duplicate. `GRAMMAR_COUNTS` 136 → 137 points,
6,130 → 6,144 exercises, which the grammar test caught before it could drift.

---

### Shipped 2026-08-20 — the authoring gate could not admit two whole card classes

Reading the *Neue Heimat* Modul 1 grammar page (Mittelfeld word order) turned up two
cards worth adding — `denken an + A`, `warten auf + A` — and the gate rejected both with
*"no de.wiktionary entry for denken an + A"*. It was looking the **term** up as a
dictionary page.

A term is not always a lemma. The corpus writes government notation into the headword on
purpose, because the preposition and its case are the thing being taught, and reflexive
`sich` for the same reason. de.wiktionary has a page for neither string. So the gate
could not have admitted **any** of the 38 `verb + prep + case` cards or the 90 `sich`
cards already shipped — not the dictionary disagreeing, but the lookup asking the wrong
question, which is the failure that file is least entitled to make.

`verify.ts` now derives a `lemmaOf()` for the **lookup key only** — strip the article,
the `prep + Case` tail, the reflexive pronoun — and notes in the report when facts were
checked against a lemma that differs from the term. The term keeps its notation; the
gloss and example checks still compare against the term.

That exposed the larger defect underneath, now measured and filed 🔴 in BACKLOG:
`matcher.ts` derives verb forms from the same un-normalised term, so it conjugates the
string *"verzichten auf + A"*. **0 of 44 pattern cards resolve in their own example**,
against a 95.6% control. Deliberately not fixed in this pass — the one-line fix
(index the bare lemma) would let *«Ich warte»* count as knowing `warten auf + A`, and
would contest the existing A1 `warten` card. The two new cards stay parked until that
is decided.

---

### Shipped 2026-08-20 — a B2 textbook page, checked against the corpus before writing a word

A *Neue Heimat* chapter opener (emigration: the leaving checklist, then a blog about a
move to Australia) was read for vocabulary Lexi should teach. **Fifty-one candidate
headwords were checked against `vocab.json` first, and thirty-seven were already there** —
which is the point of checking: the cheap failure mode here is authoring a second
`die Beziehung`.

Four more of the fourteen "gaps" were a bug in my own probe, which stripped reflexive
`sich` from the candidate but not from the corpus key, so `sich verlieben`,
`sich kümmern`, `sich einleben` and `sich verabschieden` all read as missing while
sitting in the file. Recorded in LESSONS Class 2.

**Ten cards written, `6,613 → 6,623`**, all ten through `authoring:new`'s machine gate —
gender, plural and IPA taken from de.wiktionary rather than generated, and every example
proved to contain a real inflection of its headword: *auflösen · knüpfen · wagen ·
abenteuerlich · der Abschied · die Arbeitserlaubnis · der Horizont · die Sehnsucht ·
sehnsüchtig · gewohnt*. Two candidates were declined rather than written —
*netterweise* and *der Grafiker* — as page-specific rather than teachable.

`auflösen` was rejected twice before it landed, and the reason is worth keeping: the
matcher cannot see the headword in *aufgelöst* or in *löst … auf*, only in the bare
infinitive. That is the known separable-verb gap, but the gate turns it into a content
bias — it pushes every separable verb's examples toward the one frame where the prefix
never moves. Written up under the matcher item in BACKLOG.

Batch kept at `scripts/authoring/batches/b2-neue-heimat.json`. `corpus:validate` PASS.

---

### Shipped 2026-08-16 — three composition findings, measured instead of built

Atlas pass 2's remaining headline items were next on the list. All three were
re-measured at 1280px first, and **none of them is what it says.** Nothing was built.

**#19, "six identical rectangles each 40–60% empty".** Of the nine cards on Today,
**six use 95–98% of their width**. Three are sparse and each has a reason: the Brain
hero (70%, a canvas where the space *is* the artwork), the goal line (71%, a small card
by design — redesigned earlier today so the commitment leads), and *My class list*
(51%). A two-column pass would have redesigned six cards that already fill their column.

**#22, "the desk is letterboxed at ~800px".** The column is **640px**, and the desk
carries **no chrome at all** — no top bar, no bottom nav, no ticker, verified in the
running app. DESIGN §8's table contrasts *chrome* against *no chrome*: "the terminal:
mono, cool, hairlines, nav, ticker" versus "full-bleed, no chrome at all". It never
promised the card spans the viewport, and a viewport-wide flashcard would contradict
the same section's "one object".

**#21, "the card should become a lexicon entry".** Already shipped, front and back, and
never struck. The front carries POS · level · sector · headword with gender ink · IPA ·
citation; the back is flush-left with headword, POS · level · field, definition, the
German layer, examples and synonyms — its own source comment calls it "an entry you
read". The dead space measures **169px, not ~250**, and is symmetric at 85/85 because
the front is centred on purpose. The only thing genuinely missing is IPA on the *back*,
which is XS and not what the item describes.

**That is three for three, and five for five across this month.** The value here is the
day that was not spent redesigning surfaces that measure fine — so the finding is
recorded as a rule rather than a mood: *re-measure a finding immediately before building
it, not when it is written.* An audit decays; the codebase moves weekly and the finding
does not. See LESSONS class 1.

912 tests green.

### Shipped 2026-08-16 — the German definitions that were about a different word

`defDe` is the monolingual layer B2+ learners are **shown**, so a German definition of
the wrong word is live content. Yesterday's definition pass turned up a handful by eye;
this sizes the class and clears it. **23 cards, 302 → 279 carrying a German definition.**

**It was sized by reading all 302, because no proxy works.** Two were tried and both
failed in both directions: a German-marker test found exactly one card, and that one was
a *false positive* — „an einen Zugang montierte Schließvorrichtung“ is perfectly good
German — while `fallen`'s genuinely English "to fall; to drop; to die; …" slipped past on
the word *in*. The population is 302. That is small enough to read, so it was read.

What came back, in three shapes:

- **English in the German field** (4) — `fallen`, `betreten`, `einschlafen` carrying
  gloss lists; `die Währung` carrying "currency, bank notes and cents, die Münzen und
  Banknoten".
- **A definition of a different word** (11) — `mintgrün` defined as a garment wrapped
  round the body; `die Alp` as the nightmare demon; `packen` as the noun *Packen*, a
  bundle; `profitieren von` as *Fach*; `sorgen für` as *sich sorgen*, to worry;
  `umgehen mit` as washing up; `die Selbstfürsorge` as *Pflegeabhängigkeit*, which is
  its opposite; `schützen` given not a definition at all but a collocation frame,
  „jemanden/etwas vor … schützen“.
- **A real sense, but not the card's** (8) — `die Resilienz` in materials science,
  `die Trennung` in chemistry, `die Vorstellung` as a mental image, `die Beförderung` as
  transport, `konstruktiv` as structural engineering.

**Cleared, not rewritten.** A card with no `defDe` shows no German layer, which is
already true of 6,200 others — and showing nothing beats showing a definition of another
word. Authoring replacement German for advanced learners is a different job with a
different bar, and this pass had no business assuming it.

`corpus:validate` now errors on English prose in `defDe`, using a **stopword ratio**
rather than a marker, because the ratio survives both ways the marker test failed. It is
a floor and not a sweep: `die Währung`'s half-and-half text does not trip it, and a test
pins that miss rather than letting the check imply a clean sweep.

`corpus:cardfix` grew `defDe` handling to do it — the same pass built this morning for
`der Somit`, now doing the second job it was shaped for.

877 tests green · `corpus:validate` PASS.

### Shipped 2026-08-16 — the card the definitions could not fix

`npm run corpus:cardfix`, and with it the last card in the definition queue. **Cards
with no English definition: 0.**

The pipeline could already repair every field that does not change what a card *is* —
`fix-authored.ts` for glosses, definitions, examples and plurals, `genderfix.ts` for a
wrong article, `casefix.ts` for a wrong capital. None of them could say *this card is
not a noun at all*, and `voc:A2:der Somit` needed exactly that: glossed "somite", the
embryology term, carrying `gender: der` and `plural: die Somite`, while its sector read
**Adverbs** and both examples were the ordinary adverb *somit* — already translated
"therefore" and "thus". A frequency-list adverb that collected a homograph's noun facts
at build time.

It is now `voc:A2:somit`, an adverb with no gender and no plural, glossed "thus,
therefore". The headword changed, so the id changed, so `ID_MAP` carries the schedule —
and the pass refuses a rename that lands on a term the corpus already holds, which is
the collision that let the Visum duplicate in twice. Both guards were proved by
injection before the write.

**The check that would have caught it, and the one that wouldn't.** The tell was that
every field was individually plausible and only the *sector* disagreed with the part of
speech. The obvious general rule — "a POS sector that disagrees with `pos`" — was
measured first and discarded: **65 hits, of which about 64 are correct.** `die Zahl` is
a noun in *Numbers*; `doch` is a particle in *Adverbs*; forty-four phrases sit in
*Useful Phrases* precisely where they belong. Narrowed to **nouns in the four sectors
reserved for other parts of speech**, it finds the two real ones and nothing else —
`der Somit`, and `das Gegenteil`, a noun filed under *Core verbs* and now in *Abstract*
beside `die Ursache` and `die Folge`. Shipped as an error at zero.

**A ledger bug the guard caught on its own second row.** `cardfix` recognised finished
work only through `ID_MAP`, which exists only when the id moves — so the first row that
changed nothing but a `field` made every later run abort on its own completed fix. A
row now also counts as applied when every value it sets is already the value on the
card. The table is a ledger, not a one-shot script, and it was one row away from not
being.

873 tests green · `corpus:validate` PASS.

### Shipped 2026-08-16 — the definition queue is empty

B2, C1 and C2 authored — **180 more, 454 in all today. Cards with no English
definition: 455 → 1.**

6,503 of 6,504 word cards now carry a definition, and the number reading as *real*
definitions rose **4,836 → 5,290**. Across all 454, the flagged total never moved:
**1,213 at the start of the first batch and 1,213 at the end of the last.** Not one
new definition landed back in `enumeration`, `bare` or `repeat` — which is the whole
test of whether this programme is adding value or just adding text.

**The one remaining card is the point.** `voc:A2:der Somit` is glossed "somite", the
embryology term, with noun facts attached — while its sector is *Adverbs* and both its
examples are the adverb *somit*, "therefore". It has been left undefined through four
batches on purpose: writing a definition for it would have made a broken card look
finished. Closing this to a true zero means correcting that card — a re-term to `somit`
with `pos: adverb`, which changes its id and is therefore a schedule migration — not
authoring a 455th definition.

That is the honest end state for the sub-item, and it is worth saying plainly: the
queue is empty because every card that *could* be given a definition has one, and the
single exception is a defect that the definition pass itself surfaced.

873 tests green · `corpus:validate` PASS.

### Shipped 2026-08-16 — every card below B2 has a definition

274 definitions authored across A1, A2 and B1. **Missing English definitions 455 → 181**
(A1 0 · A2 1 · B1 0 · B2 103 · C1 74 · C2 3).

**A1–B1 is the line worth reaching first**, and not for tidiness: `defDe` is shown from
B2 up, so a card with no `def` rendered no definition block *specifically* for the
learners with no fallback. That population is now covered.

**The flagged total did not move once in 274 definitions** — 1,213 before the first
batch and 1,213 after the last. Not one of them landed back in `enumeration`, `bare` or
`repeat`. That is the number this programme lives or dies by; volume without it is just
a different defect.

**The guard failed on an English definition, and the fix is the interesting part.**
*"To die in an accident or a disaster."* was reported as German and failed the build.
`isGermanDefinition` requires two signals — a German marker, plus an article or an
umlaut — and **`die` satisfied both, by itself**: it is an ordinary English verb as well
as a German article. The instinct is to reword around it; that would have left the trap
armed for every future author, in a field where *"to die"* is a perfectly ordinary
English gloss. So `die` now counts as an article only where it behaves like one,
immediately before a capitalised noun — German capitalises every noun and English does
not do this mid-sentence.

Narrowed deliberately and no further. The regression this guard exists to prevent is
real: 367 cards once shipped a German definition inside `def`. Seven tests now pin both
sides — the English verb passes, and six genuine `defDe` values from the corpus are
still caught. The rule had been written three times and never had a test.

**A finding that outlives the batch: `defDe` often describes a different sense than the
card's own gloss.** The German definitions were imported by headword and took whichever
sense came first — `packen` (to pack) carries the definition of *Packen*, a bundle;
`umgehen mit` (to handle) one about washing up; `sorgen für` (to provide for) carries
*sich sorgen*, to worry; `die Alp` carries the nightmare-demon sense where the card
means an alpine pasture. Two hold English outright. That field is *shown* to B2+
learners, so it is a live content defect rather than a tidiness one. Recorded in
BACKLOG as a class, explicitly unsized — it was spotted while authoring, and a lower
bound is not a count.

873 tests green · `corpus:validate` PASS.

### Shipped 2026-08-16 — A1 has a definition on every card

The definition programme, starting where it matters most. A card with no `def` renders
no definition block at all below B2, and the recorded figure for that was wrong in the
bad direction: **not 286 but 455**, measured today — the corpus grew and the number did
not follow it. A1 held 67 of them.

**All 67 are authored and applied. A1 is at zero, and the total is 455 → 388.**

The number that matters more is the one that *didn't* move: the flagged-definition
total was 1,213 before and 1,213 after. Adding sixty-seven definitions added no
enumerations, no bare synonyms, no repeats — the new content did not become the next
batch's defect, which is the only way this programme is worth running.

**The largest bucket had no authoring path, which is why it was the largest.**
`corpus:definitions` reported the missing cards "as a queue" and emitted batches only
for the flagged classes — so the worst group was the one nobody could work on. It now
emits `missing-<LEVEL>-NN.json`, lowest level first, and each row carries `defDe` and
the card's first example as **sense evidence**: a German definition tells an author
which homograph the card is about, which is exactly what a bare gloss cannot.

**Three of my own definitions were rejected by the corpus's own gate, all the same
way.** An English definition that quotes a *bare German article* reads as German to
`isGermanDefinition` — so "in the plural, die Daten, …" on `das Datum`, and "the
grammatical gender of der words" on `männlich` and `weiblich`, are hard errors. They
are, by the check's own rule, and the rule is a good one: that field having drifted into
German once is why it exists. Rewritten as "the masculine article", "the feminine
article", and the plural sense stated without quoting it. The gate caught all three
before they reached anyone.

`das Datum` is the nicest of the set to have written, because yesterday's merge earned
it: the card now glosses "date; data", and the definition can finally say that the sense
moves with the number.

866 tests green · `corpus:validate` PASS.

### Shipped 2026-08-16 — blind spots stop punishing you for practising

BACKLOG #10. The list that tells a learner what to work on ranked by **raw miss
count**, which measures exposure at least as much as weakness: drill a mode forty
times and miss eight, and it outranks a mode you attempted ten times and failed seven.
**Practising something made it look worse and avoiding it made it look fine** — exactly
backwards for the one list whose job is to point you at the next thing.

"Divide by attempts" turned out to need a number the app never recorded. `logMiss`
fires only on failures, and the review ledger stores `{id, grade, at}` with no tag —
so there was no denominator anywhere to divide by. `logAttempt(tag)` now fires at every
graded site (flip drills, grammar exercises, Fundamentals, grammar cards), persisted
beside the miss log in IndexedDB, and `missStats` reports `attempts` and `rate` and
ranks on rate. Verified against seeded evidence: 70%-of-10 leads 20%-of-40, where raw
count had them the other way round.

**The whole risk is in the fallback, so that is where the tests are.** A rate computed
from two attempts is noise, and every learner who exists today has a miss log with no
denominator at all. Both fall back to count ordering — `MIN_ATTEMPTS = 6`, and
`rate: null` means *not measured*, never 0% — so nobody's list reorders until real
evidence accumulates. Seven tests pin it, including the legacy case and the
window (stale attempts outside the 30 days must not dilute a current rate).

The UI had to follow the sort or contradict it. Rows read "70% of 10" where measured
and "25×" where not. The bar was the interesting part: drawn naively, both kinds share
one red scale, and a legacy tag with the largest raw count rendered **full-width at the
bottom** of a list ordered by rate. Unmeasured rows are neutral now — a different
colour for a different number, no legend required. Caught by looking at the rendered
rows rather than at the ranking they came from.

866 tests green.

### Shipped 2026-08-16 — the goal line stops being a caption

BACKLOG #23, which the previous entry had recorded as blocked on "a seeded multi-day
store". **That was wrong, and the correction is the more useful half of this entry.**
Every input to that surface is a storage key: `lexi.visits.v1` (≥8 distinct days clears
Today's `week1` shape), `lexi.goal.v1`, and `lexi.snap.v1` with an older row so
`projectedPct` can be computed at all. The one real trap is that the store mirrors
visits into IndexedDB and rehydrates over localStorage at boot — so a localStorage-only
seed appears to work and is silently undone by the reload that was supposed to apply it.
Seed both tiers and the surface is fully reachable.

With it reachable, the finding measured out: the goal line was **one `text-xs`
paragraph, 13px, `--color-dim`, in a 56px card** — the only sentence on Today that says
what the learner is *for* (a date they chose, and whether they will make it), set at
caption size between two cards that both shout.

It is two lines now. The commitment — "A2 by 25. Sept." — takes its own line at 15px/600
in full-strength ink; the pace stays beneath it at 13px dim, keeping the green
on-track treatment it already had. Card 56 → 68px, no clipping at 375 or 1280.

Still a small card, deliberately. Promoting it into a hero would put it in competition
with "cards queued", which is the number the surface exists to get you to act on. The
defect was hierarchy, not size.

859 tests green.

### Shipped 2026-08-16 — the clip sweep: one real cut, one artifact, two broken instruments

BACKLOG #5 carried three measured clips. Swept all ten hash routes at 1280 and 375 —
enumerated from `route.ts`, because the last sweep that worked from memory missed four
routes that carried real defects.

**Real, and fixed: deck names cut mid-word.** An earlier pass replaced `truncate` with
`line-clamp-2` and closed the multi-word case. It could not close the case where the
name is a **single word wider than the column** — there is nowhere to wrap, so the
clamp's `overflow: hidden` cuts the word with no ellipsis to admit it. At 1280px
*Communication* rendered as "Communicat", 113px of word in a 92px box; *Administration*
and *Relationships* the same. `break-words` lets the word break across the two lines it
already has. Horizontal cuts on Decks **3 → 0**.

**Artifact: "Today overflows its own column by 8px."** The offender is one control —
the *recognised · streak* chip — carrying `px-2 py-1 -mx-2`, which is the ordinary
optical-alignment trick: pad for a 44px hit area, negate the margin so the text still
lines up with the column edge. Nothing is clipped, and the document does not scroll
horizontally at either width. The tell was in the original numbers all along: 999>991
and 350>342 are **both exactly 8px**, and a layout bug scales with viewport width while
a negative margin does not.

Worth recording that the *first* explanation was wrong: `.live-dot::after` is a pulse
ring at `inset: -3px` scaling to 1.9×, an obviously overflowing pseudo-element sitting
right there in the same row. Disabling it changed the measurement by zero pixels. The
real cause was found only because the plausible one was tested instead of assumed.

**Unreproduced:** the third claim, a Today `text-2xs` line clipping 406→237. The only
candidate is the backlog burn-down line, which renders only when `dueTotal > due` — a
state this sweep could not produce. Recorded as unverified, not struck.

**Both instruments were broken before either finding was.** The first sweep arm —
"element spills past its parent" — reported **350 hits on Decks alone**, with parent
widths of 0; it was comparing elements against boxes that are not their layout
container. Deleted rather than tuned. The corrected sweep then returned a confident
*zero clips on every route* while `innerWidth` was **0**: the Browser pane was
backgrounded, every rect collapsed to nothing, and the minimum-size filter discarded
every element before it could be tested. A check whose subject list is empty passes
silently, so the sweep now aborts unless the viewport is real. Both went into LESSONS.

859 tests green.

### Shipped 2026-08-16 — the hint nobody could see, and a palette check that found five of one

Continuing through Now #4's ranked survivors. Two fixed, two struck as stale, one
measured and handed back with the decision it actually needs.

**#26 · the interaction hint was documented where it could not be seen.** "Long-press
to study" lives in the legend row *below* the treemap — at ~877px on a 375×812 phone,
off the bottom of the viewport — and long-press is the **only** way to study a group
directly from the map on touch. The phone now carries its own line in the card header;
the legend keeps the full sentence from `sm:` up, with a comment saying why it must not
simply be re-shown there.

The first attempt is worth recording: it rode in the controls row's "spare" width, on
the arithmetic that 133 + 104 of 340 left 95px free. **The DOM read said unclipped and
the screenshot said otherwise** — flexbox had shrunk `Study all` into a two-line wrap
and truncated the hint to "Hold to stu…". Measuring the element I changed did not catch
a defect in the element beside it. It has its own 19px line now. First tile 390 → 401,
against 465 before yesterday's #30 work.

**#24 · struck, stale.** "+ 4 drills targeting your blind spots is red, which reads as
an error." It is `text-amber`, and `--color-amber` has been Atlas blue (`#1d6a8c` /
`#63b3d4`) since the Glacier retune. Nothing on that line is red.

**#23 · not attempted, deliberately.** The goal line renders only for a learner past
week 1 with a goal set, so verifying a change needs a seeded multi-day store. A
typographic promotion of what this file calls "the most motivating sentence in the app",
shipped unverified, is the wrong trade. Left open with that reason written down.

**The gender/CEFR ink collision: one recorded, five real.** The backlog carried
`--color-der` == `--color-a1` and asked for "a contrast pass, not a guess". Done, as
`src/lib/palette.test.ts` — it parses `index.css`, splits the themes and compares the
ramps. **Light has three collisions** (`der`=`a1`, `die`=`c2`, `das`=`b1`) and **dark
has two**; dark lifts `die` and `c2` 45 apart, which is exactly why counting by eye in
one theme got the number wrong.

Severity turned out lower than the entry reads, and that is measured too: neither ink
is ever the only signal — `genderColor`'s own contract is "the article itself is always
spelled out beside it" and a CEFR badge renders "A1" as text. So it is polish, and the
open question is a *ruling* on which ramp moves, not a measurement: gender follows the
blue/pink/green convention DaF materials use, CEFR has its own documented order. The
test enumerates the five so a **new** collision fails the build while these stay
visible, and pins contrast ≥3:1 for every ink plus mutual distinctness within each
ramp — all passing. Proved firing by making `a2` equal `der` and watching three
assertions fail.

Its first version put every light token in the dark half: it split on the string
`html.dark`, which appears in a comment 170 lines above the rule it describes. Same
family as every other check in LESSONS class 2 — the parse was wrong before the
finding could be.

859 tests green.

### Shipped 2026-08-16 — the chrome in front of the map, and two numbers that were wrong

BACKLOG Now #4's mobile P1s, re-measured before being touched — which is how two of
the three turned out to be mis-sized and one turned out not to have a fix worth
shipping.

**#30 · Progress spent 57% of the phone on chrome.** The heatmap card's header
measured **200px on its own** at 375px, and the first tile did not appear until
**465px of an 812px viewport**. Four control clusters — title, Markt/Liste, six CEFR
chips, *Study all* — were wrapping into four rows, and the six chips are a 284px row
that cannot be made narrower: they are 44×44 because the touch-target sweep put them
there, and shrinking them re-opens a closed defect.

So the filter collapses on a phone into one control that **says what the scope is** —
"All levels", "A1–B1", "A2, C1" — and expands to the chips on tap. That is strictly
more legible than six chips whose selection you read off their borders. The header
then breaks into two *deterministic* rows rather than however four clusters happen to
land. **Header 200 → 125px, first tile 465 → 390, 57% → 48%.** Nothing changes from
`sm:` up.

Not hidden behind an icon, deliberately: the Markt/Liste labels were hidden below
`sm` once and restored, because an unlabelled control is worst exactly where the
screen is smallest. The summary keeps a word on screen. Seven tests pin what it says,
including the case a range would misreport — A1 and C2 selected is "A1, C2", not
"A1–C2".

**#32 · the coach marks were 79px, not 200.** The backlog said they "eat 200px of
812" and that the primary action starts below the fold. Measured on a real first run:
the block is **79px**, and the grade buttons sat **56px clear of the fold at 375×812
and 71px clear at 402×874**. The claim is only true on the **iPhone SE (375×667)**,
where they ended **7px past it** and the session scrolled.

Fixed by tightening padding and row gaps — 79 → 67px — and specifically *not* by
shrinking the type. "Tap the card to flip it" is the one genuinely undiscoverable
thing in the app, and it is the finding a previous pass could not settle without real
iOS; winning eight pixels by making it harder to read would trade away the thing the
block exists for. Grade buttons now clear the SE fold by 7px. Still true at 667: the
subordinate first-sight line below them is off-screen and the session scrolls 42px.

**#31 · the FAB does overlap the treemap, and it is not fixed.** Re-confirmed: the
56px *Start today's session* button is anchored above the bottom nav and sits on the
map, truncating the tile label under it. Every available fix spends something the app
has already ruled on — hiding it on Progress removes the only one-tap route to the
*scheduled* session (`Study all` is a different action); docking it into the nav is
the category error `BottomNav.tsx` rejects in its own comment; shrinking the mobile
map to clear it makes the map ~300px, when the complaint about this surface was that
the map was too small and too far down; auto-hide on scroll leaves the overlap at
rest. **It needs a ruling on which to spend, not a script.** Left open with the
options written down, on the same principle as the unfixed swipe-gesture question in
Now #1: a speculative fix to the primary action is not worth the risk.

847 tests green.

### Shipped 2026-08-15 — the cards that were forms of each other

The mechanism the singular/plural ruling said did not exist yet. `corpus:dupes`
groups by *identical* term, so it never saw `die Schuhe` beside `der Schuh`: two
terms, two cards, one word, two FSRS schedules. `npm run corpus:forms` finds them
and merges the ones ruled to merge. **6,626 → 6,613 cards.**

**The ruling table is the deliverable, not the script.** `scripts/corpus/form-rulings.ts`
holds a detector and a hand-written ruling for every pair it finds, and both the
merge pass and `corpus:validate` read the same table — so the list can reach zero
and stay there. 20 collisions, 13 merged, 7 kept, each with its reason on the record.
The 11 plural merges are the ones ruled yesterday; two more came out of the same
detector and needed their own shape:

- **`der Joghurt` / `das Joghurt`** and **`der Burnout` / `das Burnout`** — one lemma
  whose article varies by region (Duden lists both under one entry), filed twice with
  an identical gloss and an identical definition. They survived the 874-group merge
  only because the article is part of the term string.
- **`der Bekannte` / `die Bekannte` is kept.** Not one word twice: the cards gloss
  themselves "acquaintance (male)" and "acquaintance (female)". The same pair as
  `der Lehrer` / `die Lehrerin`, which the backlog wants more of.

**The detector is noun-to-noun, and that restriction is the finding.** German derives
nouns from verbs constantly — *die Frage*'s plural *Fragen* is also the infinitive
*fragen*, *die Dusche*'s is *duschen* — so 29 of the 45 raw hits are correct German
and not duplicates at all. Including them is what made the first count of this defect
nearly three times too high.

**Two defects the dry run caught before anything was written.**

- **A gloss union is right for `merge-dupes` and wrong here.** That pass unions senses
  because its groups are one headword twice, so a second gloss is a second sense. Here
  the retired card is the keeper's *plural*, so its gloss is the same sense in another
  number — and the union produced **"shoe; shoes"**, "glove; gloves", "muscle; muscles",
  "noodle, pasta; noodles / pasta". Now a ruling writes the gloss out where the merge
  should change one, and exactly one earns it: `das Datum` → **"date; data"**, because
  German really does put the data sense in the plural.
- **A definition does not always travel with the merge.** `die Daten` is defined as
  "Facts and figures collected for study or reference", which is a definition of the
  plural and would read as the definition of *das Datum*. It stays behind. In the other
  direction, `die Kenntnisse` had the *better* definition — "The things a person knows
  about a subject." against the keeper's "knowledge; science (knowledge gained through
  study or practice)", which is the enumeration class Now #5 exists to remove — so
  retiring the card would have thrown it away. Both are per-row rulings now.

**A merge can be a relevel, and this one was.** `die Kenntnisse` sat at A2 and its
singular at B1, so merging into the singular would have taken the word off an A2
learner who has it today. The keeper takes the **lower** of the two levels, for the
reason `relevel-a1.ts` promotes and never demotes — which makes it a second id change
and a second `ID_MAP` entry (`voc:B1:die Kenntnis` → `voc:A2:die Kenntnis`), plus two
existing entries re-pointed to follow it.

**A fourth file holds card ids, and nothing said so.** Found while migrating: `freq.json`
keys frequency ranks by id and no pass re-ran `corpus:freq`, so **47 of its 1,986 keys
pointed at cards retired by earlier passes** — 47 cards silently unranked in the
frequency-within-band ordering of fresh cards, failing nothing and showing nothing.
`corpus:validate` now errors on a rank whose card is gone, and every migration script's
closing line names `corpus:freq`. See LESSONS class 4.

**The check that keeps it at zero, proved firing.** `corpus:validate` errors on a
collision that is unruled *and* on one ruled `merge` that is still present — an
invariant that lives only in a CHANGELOG sentence is not enforced, which is how the
Visum duplicate got in. All three branches were verified by injecting the defect and
watching the build fail. Measured on the same probe before and after: example rows
whose own card does not claim them, **435 → 411 of ~16,200**; distinct cards losing
their token to another card, **195 → 184**.

`scripts/corpus/merge-lib.ts` is new and holds what the two merge passes share —
sense union, absorption, the cumulative id map — because a second copy of "what does
a merge preserve?" is the archaic-spelling failure again. **840 tests green** (830 + the
ten that prove this detector sees each shape and refuses the verb false positives).

---

### Shipped 2026-08-15 — the routes my own sweep missed

The touch-target sweep earlier today swept six **hash** routes and called the app
clean. Decks, Profile, the word map, Brain, Exam, Print, Placement, Interests and
Read are not in that list — Decks and the map sit one level deeper under
`#/progress`, and the rest were simply never enumerated. **A sweep is only as wide as
its route list**, which is the same failure as a guard that enumerates its subjects.

Measured all nine. Six were already clean, and **three of the 2026-08-05 audit's
findings about Decks are stale**: it now has 1,106 controls with **zero** under 44px
(the audit said 311), **zero** clipped subtitles (it said 77), and it does render an
`<h1>` (it said none). Profile is clean too, against "44 of 61 under".

Four real defects, one of them introduced today:

- **Exam's CEFR chips were 43×44** — one pixel short, because they carried `tap-44`
  (height only) where they needed `tap-44-sq`. That utility exists for exactly this
  case and its comment names these chips.
- **Print's three selects and its number input** were 29–31px tall.
- **Placement's *skip*** was 25×15.
- **`#/read` had no `<h1>`** — my own view, shipped this morning. A `Kicker` is
  styling; screen-reader users navigate by heading and a styled span is not one.

**The checkbox needed a different fix, and the first attempt was inert.** `.tap-hit`
paints a 44px halo with `::before` — and **`::before` does not render on replaced
elements**, so on an `<input type="checkbox">` it does nothing at all. The target is
the wrapping `<label>`, which forwards its clicks to the input. Verified by tapping
30px from the tiny 13px box and watching it toggle: label 90×44, box unchanged.

830 tests green. The one `npm run lint` error remains the pre-existing
`src/views/Placement.tsx:74`.

---

### Shipped 2026-08-15 — the ambiguous senses, settled by reading the cards

Four verbs were left open because a paradigm is only correct relative to a *sense*,
and I had been treating "which sense does this card teach?" as a question needing an
external authority. It is not. **The card states it**, in its gloss and its own
examples, and those are in the repo.

| card | its own evidence | verdict |
|---|---|---|
| `umstellen` | *"die Möbel im Wohnzimmer **umgestellt**"* | **separable** — the entry was wrong |
| `hängen` | def leads *"to hang, to be suspended"*; *"Das Bild **hängt** an der Wand"* | **strong** — the entry was wrong |
| `überfahren` | *"Tom hat einen Hund **überfahren**"* | inseparable — the entry was already right |
| `überholen` | *"Er **überholte** den Lastwagen"* | inseparable — already right |

So two were genuinely wrong and two were fine: `Flexion:überfahren` and
`Flexion:überholen` show the *rarer* separable readings (fuhr über, holte über), and
deferring to them would have broken two correct entries. **A dictionary's primary
headword is not the same question as which verb a card teaches.**

`umstellen` now reads *stellte um / umgestellt* and `hängen` *hing / gehangen*, both
matching the sense the card actually teaches. All four pinned.

830 tests green, reader probe unchanged at verb 174/185.

**On method.** Four times today a check of mine turned out to be the bug, and the
over-correction was to treat my own judgement as unusable everywhere. The line that
actually holds: 1,400 verb forms is past what memory is a reliable instrument for and
belongs to a source; four sense judgements against evidence sitting in the repo do
not. Deferring those was not caution, it was just slower.

---

### Shipped 2026-08-15 — the source I recommended fails its own licence check

Last entry proposed DWDS as the obvious next authority for the ambiguous-prefix
verbs. Checked the terms before writing any code, and it is **out**:

> *"Jegliche Nutzung der Inhalte des DWDS, einschließlich jedoch nicht beschränkt auf
> automatisierte Abfragen und Auswertungen (Crawlen, Parsen, Text- und Data-Mining),
> sofern nicht über § 60d UrhG zulässig, ist nur mit ausdrücklicher Genehmigung
> gestattet."*

BBAW also reserves its § 44b UrhG rights. § 60d is the research-organisation
exception and Lexi is a public application, so automated querying would need express
written permission. **The API answering a request is not permission** — that is the
whole trap, and it is why the licence check goes before the integration rather than
after it.

Recorded in `ATTRIBUTIONS.md` under a new *Sources considered and rejected* section,
with what it would take to revisit (ask BBAW, record the answer). A licence check is
cheap the first time and invisible the second.

**Wikidata Lexemes** is the more promising direction — CC0 and built for automated
use — but its SPARQL endpoint returned 502 when probed, so whether German verb
paradigms are populated there is **unconfirmed** and it is filed as a candidate, not
a plan. UniMorph likewise, unprobed.

So the ambiguous-prefix senses (`umstellen`, `hängen`, `überfahren`, `überholen`)
stay open, and stay documented, rather than being resolved against a source Lexi is
not licensed to query.

---

### Shipped 2026-08-15 — a second source, and three real errors it caught

Pushed on why the pipeline only ever asks de.wiktionary, the honest answer was that
`verify.ts` and `gender-audit.ts` chose it and nothing since re-examined the choice.
Two things came out of actually looking.

**The first source was under-used.** Wiktionary carries `Flexion:` pages with the
**complete** paradigm — every person, both passives, both Konjunktive. The summary box
this pipeline had been reading gives only `Präsens ich/du/er`, `Präteritum ich`,
`Partizip II` and `Hilfsverb`, which is why the 102 verbs shipped an hour ago had their
du- and ihr-forms derived by rule. The full table states them.

Checked all 101 that have one: **95 agreed, 6 differed**, and the six split three ways.

- **Two were my rule being wrong.** `gleiten` → *glittest*, not *glittst*; same for
  `überschreiten`. The `-tt` exception I wrote was invented.
- **One was a real split error.** `umgeben` is inseparable — to surround. The generated
  entry read *gabst um*, a separable reading German does not use here.
- **Three are the ambiguous-prefix sense problem already on record**: `hängen`
  (strong "be hanging" vs weak "hang something"), `überfahren`, `überholen`. The
  `Flexion:` page follows a different sense from the card. Left standing and documented
  rather than flipped, because picking the wrong one is how *umstellen* got in.

**DWDS answers too** — `https://www.dwds.de/api/wb/snippet?q=…` returns JSON, and it is
the Berlin-Brandenburg Academy of Sciences dictionary, a stronger authority than
wiktionary for exactly the sense disambiguation those last three need. Not wired in
here; recorded as the obvious next source, with the licensing check that any new source
needs before its facts enter the corpus (`ATTRIBUTIONS.md` is the gate).

The `Flexion:` HTML is cached under the already-gitignored `scripts/corpus/data/`, so
re-running costs nothing.

827 tests green. Reader probe unchanged at verb 174/185.

---

### Shipped 2026-08-15 — the long tail closes: every verb card conjugates

The remaining 102. **Zero verb cards are now marked unreliable**, and 1,064 of 1,079
have a generated form the reader resolves — from 887 this morning.

**The stems are not written from memory.** `Präsens_ich/du/er`, `Präteritum_ich`,
`Partizip II` and `Hilfsverb` come from each verb's de.wiktionary entry, fetched and
cached; only the remaining persons are derived by rule. That follows the pipeline's
standing rule that facts are never generated, and it is the only reason a batch this
size is defensible — 102 verbs is roughly 1,400 forms, well past what reading by eye
can carry.

**A machine check replaces the eye, and states what it covers**: every one of the 102
entries reproduces the dictionary's own preterite, participle and auxiliary exactly —
0 disagreements. The first generated pass was wrong and the check caught it: weak
preterites already end in `-e`, so the plural ending is `-n`, and appending `-en` gave
**abonnierteen**.

**Two limits, stated rather than buried.** The derived persons are rule-based, so a
du- or ihr-preterite could be off where German is irregular there; the forms
recognition actually depends on — 3sg preterite and participle — are dictionary-exact,
and those are what the tests pin. And where a prefix is ambiguous these follow
wiktionary's *primary* entry, which is not always the sense the card teaches:
`umstellen` is here as the inseparable "surround" (umstellte/umstellt), not the
separable "rearrange". Worth a pass against the glosses.

Reader probe verb 154/165 → **174/185**; plural, adjective and closed-class unchanged.
814 tests green.

| stage | resolving |
|---|---|
| start of day | 887 / 1,079 |
| `SEED_ROOTS` | 904 |
| ambiguous-prefix rows | 920 |
| strong roots | 962 |
| the dictionary-sourced tail | **1,064** |

---

### Shipped 2026-08-15 — the strong roots, and the verb finding closes

Twenty-seven strong roots join the irregular table, and **a root cascades**: `greifen`
alone rescued *ergreifen*, *angreifen*, *begreifen* and *aufgreifen*. Forty-two verbs
became correctly conjugated from twenty-six rows.

`Er ergriff die Gelegenheit` — the sentence the authoring gate refused two commits ago,
which started this whole thread — now resolves.

**All 42 forms were read by eye, and one was wrong**: `gefrieren` inherited `haben`
from `frieren`, but it takes *sein* (**das Wasser ist gefroren**). That is precisely
the risk the table's own comment names — an auxiliary is the one field a prefixed form
can inherit wrongly — and it was caught by reading the output rather than by trusting
the comment. It has its own row now, and a test.

**The four verbs the seed got wrong are now right, through the table rather than the
seed.** `hervorheben` → *hob hervor / hervorgehoben*, `ausweichen` → *wich aus*,
`abwägen` → *wog ab*, `vorbereiten` → *vorbereitet* (separable, but no `ge-`: it
attaches to *bereitet*, whose unstressed `be-` already suppresses it). The test that
asserted they were refused now asserts they are correct — adding them to `SEED_ROOTS`
would still be the bug; giving them rows is the fix.

**962 of 1,079 single-word verb cards now have a generated form that resolves**, from
887 at the start of the day. Reader probe verb 146/156 → **154/164**; plural,
adjective and closed-class unchanged. 814 tests green.

| stage | resolving |
|---|---|
| start of day | 887 |
| `SEED_ROOTS` (separable bases) | 904 |
| ambiguous-prefix rows | 920 |
| strong roots | **962** |

---

### Shipped 2026-08-15 — the verbs behind an ambiguous prefix

`über`, `unter`, `um`, `durch` and `wieder` sit in neither `SEPARABLE` nor
`INSEPARABLE`, and correctly so: German uses them both ways — *umschreiben* has a
separable reading (rewrite) and an inseparable one (paraphrase). But that meant
`splitPrefix` never reached the tabled root, so `umsteigen` — built on `steigen`,
which has been in the table all along — came out as **umsteigte**.

The ambiguity is real and cannot be resolved by rule, so it is resolved by data:
seventeen verbs, full forms, one at a time. `umsteigen`, `umziehen`, `umgehen`,
`durchfallen`, `übernehmen`, `unternehmen`, `unterschreiben`, `unterscheiden`,
`überweisen`, `umschreiben`.

**The weak members needed to be there too, and a first draft said they didn't.** The
comment claimed they "already conjugate correctly once the prefix is treated as
inseparable". Reading the output: *übersetzen* → **geübersetzt**, *wiederholen* →
**gewiederholt**, *überlegen* → **geüberlegt**, *untersuchen* → **geuntersucht**. The
reliability gate kept all of those out of the index, so no learner was ever shown a
wrong form — but none was shown a right one either. Their participles take no `ge-`
because the prefix is unstressed, and *umtauschen* is the separable one that does:
**umgetauscht**. All seven added, all thirteen pinned by test.

**920 of 1,079 single-word verb cards now have a generated form that resolves**, up
from 904 before this change and 887 before the root seed. Reader probe verb 146/156 →
**148/158**; plural, adjective and closed-class unchanged. 785 tests green.

Still open: the plain strong verbs with no prefix at all — `reiten`, `messen`,
`genießen`, `schneiden`, `braten` — which want table rows of their own.

---

### Shipped 2026-08-15 — 85 separable verbs get their inflections back

Chasing the `ergriff` rejection from the last batch: `conjugate()` marks a verb
`reliable: false` when it cannot vouch for its forms, and the matcher then indexes
none of them. Correct. The problem was *why* so many were unvouched.

A prefixed verb is only split when its **root** is known, and `KNOWN` was seeded from
the lexicon alone — so `aufräumen`, `einordnen` and `zurückkehren` were unsplit and
unreliable purely because *räumen*, *ordnen* and *kehren* are not themselves cards.
The learner met a verb whose preterite and participle resolved nowhere.

`SEED_ROOTS` fixes that with data: German verb roots that exist whether or not Lexi
teaches them. Purely additive — a root can only *confirm* a split the code already
suspected, never invent one, because the prefix has to match too. **85 verbs went from
"no inflection resolves anywhere" to correctly conjugated**, among them `anmelden`,
`ausfüllen`, `aufhören`, `zuhören`, `einkaufen`, `vorstellen`, `feststellen`.

**Reading all 89 by eye caught four that were wrong**, which is the only reason this
list is trustworthy:

| verb | generated | correct |
|---|---|---|
| `hervorheben` | *hebte hervor / hervorgehebt* | hob hervor / hervorgehoben |
| `ausweichen` | *weichte aus / ausgeweicht* | wich aus / ausgewichen |
| `abwägen` | *wägte ab / abgewägt* | wog ab / abgewogen |
| `vorbereiten` | *vorgebereitet* | vorbereitet — no `-ge-` |

The first draft listed strong roots deliberately, reasoning that `isStrong` would gate
anything built on them. That is true for `abheben`, whose `ab` is a gate prefix, and
false for `hervorheben`, whose `hervor` is not. **The list now carries weak roots
only**, and the four failures are pinned by a test so the next person to add a strong
root finds out immediately.

`conjugate.test.ts` also lost an assertion that had encoded the old limitation as
intended behaviour — *"rejects a separable verb whose base is unknown (aufräumen)"*.
The gate is unchanged; `räumen` simply is known now. The test keeps the real contract
with a base that is genuinely not a German verb.

Reader probe unchanged at verb 146/156 · plural 200/200 · adj 187/200. 785 tests green.

---

### Shipped 2026-08-15 — corpus growth, batches three and four

Twenty-six more cards through the authoring gate: Prüfer, Anschlusszug, Display,
Deutung, Egoismus, Verschiebung, Prestige, Schichtdienst, Aufzählung, Anbau,
Großstadt, Zehntel, Zulauf, Brand, Bruch, Charakter, Code, Bohrmaschine, Erpressung,
Fachgebiet, Faden, Gleichgültigkeit, Beschaffung, Ernstfall, ergreifen, entziehen.

`der Prüfer` is worth more than its own card: the matcher derives `-in` feminines, so
it also resolves *Prüferin*, which was the second most frequent gap in the whole paper
set.

**Eight rejections across the two batches, every one of them right.** *die Abholung*
has no de.wiktionary entry and so was not written at all — unverifiable is not the same
as wrong, and neither is a reason to guess. *das Prestige* and *der Code* repeat their
German in the gloss and had to say so with `sameAsGerman`. *der Bruch* and *das
Zehntel* are attested with more than one gender, so the gate refused to pick for the
author. Two named sectors that do not exist and were caught by the check added earlier
today, which suggested the real ones.

And one rejection was a finding: **the gate refused *"Er ergriff die Gelegenheit"*
because the matcher cannot resolve `ergriff`**. Pulling that thread found that
`conjugate()` marks a verb unreliable when it cannot vouch for its forms — correctly —
and the matcher then indexes none of them, which throws away correct German along with
wrong. `antworten`, a regular A1 verb, resolves in neither preterite nor participle.
**192 of 1,079 single-word verb cards** have a generated form that does not resolve.

That last number is solid; the split between *wrong form* and *right form discarded* is
not, and it is recorded as unsized rather than guessed. A first attempt classified
`reitete` and `umziehte` as correct weak German next to `antwortete`, because a
stem+`te` shape test cannot tell a weak verb from a strong one — which is the same
limitation that makes `conjugate()` give up. Sizing it needs a strong-verb list, not a
cleverer regex. Filed in BACKLOG with the three hand-verified hits.

**6,600 → 6,626 cards · papers 94.2% → 94.5% covered · distinct gaps 667 → 638.**
783 tests green, `corpus:validate` PASS.

---

### Shipped 2026-08-15 — corpus growth, aimed by the meter

The meter's own measurement said **7.10% of exam-paper tokens are words the corpus does
not carry at any inflection**. That is the ceiling on every text a learner pastes, so it
is where growth pays — and `corpus:papervocab` already emits the exact list.

**Splitting the list before authoring it separated two very different jobs.** Of 700 gap
rows, **7** were an existing card with an empty `plural` field and **686** were words
with no card at any inflection. The first seven are not authoring work at all: `der
Herr`, `das Bild`, `der Laden`, `die Einstellung` and `der Bereich` all had `plural:
null`, so the matcher had no plural form to index and the reader was calling *Herren*,
*Bilder*, *Läden*, *Bereiche* and *Einstellungen* words the learner does not know.
Plurals read from the de.wiktionary pages `corpus:gender-audit` had already cached, and
applied through `fix-authored`'s expect-guarded `PlRow`.

**Then 22 new cards through the authoring gate, in two batches.** Lesesaal, Arbeitstag,
Lehrkraft, Anrufbeantworter, Zuschuss, Vorbehalt, Angabe, Bequemlichkeit, argumentieren,
Assistent, Buffet, Speisewagen, Nachtzug, Hallenbad, Zertifikat, Anregung, Anschaffung,
Ausfall, Verlegenheit, auswendig, frühestens, abschalten. Gender, plural and IPA came
from the dictionary rather than from the author, and every example was checked to
contain a real inflection of its headword by the app's own matcher.

**The gate caught one thing and missed another, and both are now fixed.** It rejected
*das Buffet* for a gloss that repeats the German term — correct: "buffet" genuinely is
the same word, and saying so with `sameAsGerman` is the difference between a stated fact
and an unfilled field. But it accepted three **sectors that do not exist** ("Restaurant &
Ordering", "Feelings & Emotions", "Time & Dates"), because a wrong filing is not a
linguistic error and none of the dictionary checks can see it. `corpus:validate` would
have caught it afterwards, but this gate's promise is that it *refuses to write a card it
cannot verify*, and a sector is part of the card. It now checks, and suggests the near
matches — verified by feeding it a fresh term with an invented sector and watching it
refuse.

**6,578 → 6,600 cards · papers 93.7% → 94.2% covered · distinct gaps 706 → 667.**
783 tests green, `corpus:validate` PASS.

---

### Shipped 2026-08-15 — the comprehension meter, Phase 2: texts that come back

Saved texts, each with a meter that moves while you study. BACKLOG's framing is that
this is **the app's first return mechanism that is not about the app**: everything else
brings a learner back to watch their own numbers move, and a saved text brings them
back because they want to read *it*.

**The body is stored, not a list of unknown-word ids**, and that is the whole design —
the figure is recomputed against today's FSRS state on every store change, so a
snapshot of what was unknown last week cannot masquerade as a live meter.

Proven end to end in the browser rather than argued: paste a paragraph, save it, take
the unlock session, grade two cards, come back. The shelf row went from
*"0 of 7 words · 7 to go"* to *"0 of 7 words · **1 learning** · 7 to go"* on its own.

That run also produced a real fix. The row first showed only `known` and `to go` — but
a single grade moves a card to **Learning**, not Review, so a learner who had just
studied three of these words would return to a shelf that looked untouched. `learning`
is now on the row. The meter was right and the copy was hiding it.

⚠️ **Learner-supplied text only.** BACKLOG is explicit that bundling someone else's
journalism is an unanswered licensing question — DW's *Langsam gesprochene Nachrichten*
is the obvious fit and is not automatically redistributable. Nothing here ships
content; it stores what the learner pasted, on their own device, capped at 24 texts and
40k characters each so it cannot eat the localStorage budget the rest of the store
shares.

783 tests green (+5).

---

### Shipped 2026-08-15 — Lesen stops calling `große` a word you don't know

The follow-up logged when the meter shipped: `reader.ts` kept its own surface index,
built from terms, plurals and verb conjugations and **nothing else**. Measured over one
example per card — 32,713 tokens — the matcher resolved **2,076 of them (6.3%) that the
reader did not**. Every one was a word Lesen was reporting to the learner as unknown:
adjective declension (`große`), dative plurals (`Hunden`), `-in` feminines (`Lehrerin`).

**It is a fallback, not a replacement, and the measurement is why.** The two indexes
disagree on **520** of the 22,861 both resolve — and on the capitalised ones the
*reader* is right. German capitalises nouns, so `Essen` is the meal and `Morgen` is the
morning; `lookupSurface` checks an exact-case map before a lowercase one, which is
disambiguation the matcher has no equivalent for. So the maps still answer first and
the matcher only catches what they miss. Nothing that resolves today can start
resolving differently.

(The first measurement fed the matcher bare tokens and reported 283 disagreements. That
disables exactly the context-sensitive half — homographs and separable verbs — that
makes it better than a map lookup. Re-measured on whole sentences: 520. The smaller
number was the more flattering one and it was wrong.)

`src/lib/appMatcher.ts` now holds the one lexicon-keyed matcher the app shares, so the
reading surface and the meter cannot build separate ones and drift. It sits outside
`matcher.ts` deliberately: that module is imported by the corpus scripts under node,
where `WORDS` does not exist.

778 tests green (+3).

---

### Shipped 2026-08-15 — the comprehension meter, Phase 1: the surface

`src/views/Read.tsx`, on `#/read`, reached from inside Lesen on Today — the same
section, on purpose, because "one reading place, not two" is the whole point of
building Phase 1 on Lesen rather than beside it.

Paste German, get the number with **the count beside it** — *"0 of 14 content words
known · 14 more words to reach the 95% mark"* — the ranked words that get you there,
and the passage read back with your own state on it.

**The read-back matches Lesen's visual language rather than inventing one.**
`ReadingList` already marks a word the learner has not met as `text-amber underline
decoration-dotted`, so the meter does too. Known words stay plain ink: the gaps are
what the eye should catch, and a passage where every readable word is coloured is a
passage nobody reads. The key is rendered from the same `TINT` map as the text, so it
cannot drift out of sync with what is on screen. (A first draft used `text-blue`,
which is not a token in this theme at all — `--color-amber` *is* the Atlas blue.)

**`unlockText` on a custom target** carries the learner's own text into
`buildMixedSession`, which gives the flips `{ kind: 'unlock' }` instead of `fresh`.
Verified end to end in the browser: pasting a paragraph and pressing *Study these 14*
opens a session whose first card reads **"Because you want to read „Der große Hund und
die Katze schlafen im…"**. Drills woven in beside those flips still explain themselves
as drills — only the flips carry the unlock reason, because only they are the words
standing between the learner and the text.

The live run is also the clearest demonstration of why the meter runs on the matcher
and not on Lesen's index: `beschlossen` resolved to **beschließen**, `große` to
**groß**, `hat` to **haben**, `war` to **sein**. On the reader's index all four would
have been reported as words the learner cannot read.

**Phase 1 is complete.** Phase 2 (saved texts with a live meter) and Phase 3 (narrow
output) remain, as does converging `reader.ts` onto the matcher.

775 tests green.

---

### Shipped 2026-08-15 — the comprehension meter, Phase 1: the number

`src/lib/coverage.ts`. Paste a text, get the share of it you can actually read,
against Hu & Nation's 95/98% bands — **with the count, not just a percentage** — plus
the ranked set of words that carry you over the line.

**The denominator is the whole feature**, so three decisions are written into the file
rather than left to a caller:

1. **Function words, ordinals and spelled-out cardinals are excluded.** Knowing *und*
   or *achtzig* is not vocabulary knowledge and counting it pushes every text toward
   the same score.
2. **Only *structural* proper nouns are excluded** (`isLikelyEntity`, two or more
   capitals). The capitalised-and-unresolvable rule stays rejected — it was measured,
   it swept up 328 distinct tokens most of which are real vocabulary, and it inflates.
3. **A word the corpus has never heard of still counts against you.** Excluding it
   would rebase the score on Lexi's own coverage and report *the corpus's* ignorance
   as the learner's fluency. `ceiling` states the cap out loud, so a text that cannot
   reach 95% on this lexicon says so instead of quietly offering an unlock set that
   would not get there.

**Which index — measured, not assumed.** The backlog says build Phase 1 *on* Lesen "or
the app ends up with two reading surfaces that disagree". The intent is one shared
definition of *known*, and building on `reader.ts` would not have delivered it: that
index is strictly thinner. Head to head, `große` → nothing, `Hunden` → nothing,
`Lehrerin` → nothing, where the matcher resolves all three. A meter on the reader's
index would report every inflected adjective and every feminine as unreadable. So it
runs on `buildMatcher` — which Phase 0 ported app-side for exactly this reason. The
remaining duplication is `reader.ts`'s own index, now tracked as follow-up: converging
it changes what Lesen picks as i+1, so it deserves its own measurement.

**`{ kind: 'unlock'; text }` joins `SessionReason`**, packed and unpacked with the
resumable session and given a `whyLine` case — *"Because you want to read „…“"*. It is
the one reason the learner chooses themselves, so it names their own text rather than a
Lexi concept, and it keeps the rule that nothing enters a session without saying why.

Phase 1 done-when, met: a hand-counted sentence is asserted token by token (6 counted,
5 resolvable, *Berlin* absent and counting against); the unlock set demonstrably raises
the figure on re-check; `whyLine` has a tested `unlock` case; proper nouns and function
words leave the denominator by the rules `isNeutralWord`/`isLikelyEntity` already
decide. **Still to build: the paste surface and the read-back view.**

One test caught itself being wrong, which is the point of writing them first: a fixture
sentence contained *gut*, not a card in that fixture, and one absent token in a
seven-token text caps coverage at 85.7% — so `unlocksToReach` correctly reported it
could not reach 95%. The code was right and the test was wrong.

775 tests green (+16).

---

### Shipped 2026-08-15 — Lesen had the same bug, for one day

The plural-notation fix landed in `matcher.ts` and **not** in `reader.ts`, which keeps
its own surface index for the reading surface. For a day `Vorschläge` resolved for the
comprehension meter and not for Lesen — precisely the *"two reading surfaces that
disagree"* hazard BACKLOG Now #2 warns about, created by fixing one of the two indexes.

`reader.ts` now expands through the same `pluralForm`, and `reader-index.test.ts` exists
so the next divergence fails a test rather than quietly telling a learner two different
things about one word: one case per notation asserted against **both** indexes, plus the
rule that a notation must never itself become a lookup key. Mutation-checked — restoring
the raw indexing fails 6 of the 9.

**Both 🔴 blockers on Phase 1 are now cleared, and both were largely stale.** The verb
finding re-measures at **6.4%**, not 21.6%, with all three cited defects fixed (`weiß` →
wissen, `rufe` → anrufen, `Gib` → geben) — and much of the remainder is not a matcher
defect but examples that genuinely lack their headword, separated multiwords, and terms
carrying notation (`verzichten auf + A`, `das Gericht (Essen)`) that the probe has to
strip. Phase 1 is unblocked.

759 tests green (+9).

---

### Shipped 2026-08-15 — the matcher was indexing `"¨-e"` as a word

Work on Now #2's blocking finding — *"the comprehension meter would under-report by ~8
points"* — began by re-measuring it, and most of it was already gone. The function-word
bucket (3.9%) was fixed on 2026-08-11. Measured with the meter's own denominator (the
paper walk **without** `PAPER_NAMES`, because a learner pasting their own text gets no
curated name list), the six papers resolved **92.61%**, not 83.6%, and the inflection
bucket was **0.29%**, not 2.5%.

**The cause of that 0.29% was not a missing derivation rule.** `buildMatcher` indexed
`stripArticle(w.plural)` verbatim. That is right for the 2,766 cards writing `die Namen`
and garbage for the other **390**: a card reading `¨-e` contributed the literal index key
`"¨-e"`, one reading `nur Singular` contributed `"nur singular"`, and `Vorschläge` — the
form a reader actually meets — was never indexed at all. `Höfe`, `Läden`, `Einwände`,
`Patienten`, `Herren` and `Einstellungen` all failed to resolve against cards the corpus
already teaches, which is the worst direction for a coverage meter to be wrong in: it
under-reports words the learner has studied.

`pluralForm()` now expands all six notations — append (`-en`), splice on the overlap
(`-wände` → *Einwände*), umlaut (`¨-e` → *Vorschläge*, `¨-` → *Mäntel*), unchanged (`-`),
the full form, and the three assertions that correctly yield no plural at all. **215
cards gained a real plural form** (`Handys`, `Jacken`, `Geräte`, `Speisekarten`,
`Kreuzungen`) and 175 junk keys left the index. One test per notation, because the
repeated failure here is an incomplete enumeration.

It also surfaced a second bug in the same helper: `umlautStem` matched `[aou]` only, so a
noun whose sole back vowel is its capitalised initial came back unchanged — *Angst* gave
the plural *Angste*, and *Arzt* never reached *Ärztin*. German capitalises every noun, so
that was never an edge case.

⛔ **One of the finding's proposed fixes is recorded as wrong rather than done.**
"Tighten `isLikelyEntity` with a capitalised-and-unresolvable rule" cannot work: German
capitalises *every* noun, so the rule reclassifies unresolved common nouns as proper
nouns. Tried as a measurement, it swept up `Vorschläge`, `Prüferin`, `Moderatorin`,
`Einstellungen` and `Lesesaal` — 328 distinct tokens, most of them real vocabulary — and
would have raised the reported figure by ~2.9 points while making it less honest. That is
the LingQ failure mode this feature exists to beat. A bundled list of given names and
place names stays the honest option.

What remains is **7.10% of content tokens the corpus does not contain at any
inflection** — corpus growth (item 6), not a meter defect. Phase 1 is unblocked.

750 tests green (+17).

---

### Shipped 2026-08-15 — `cardin` loses its scale, and the guard that missed it gains a name

The touch-target sweep below recorded `@keyframes cardin` as still carrying
`scale(.985)` ten days after `deskin` was reduced to a pure translate. It wraps the
flip card — the most interactive subtree in the app, holding the 44px pronunciation
button and the graded speaker controls — so it is exactly what the DESIGN §7 corollary
forbids: *an entrance may translate; it must not scale a subtree that contains sized
touch targets.*

**The rule was written. The guard was written. Its list read `['routein', 'deskin']`.**
A guard that enumerates its subjects is only as strong as the enumeration, and the one
entrance over the primary surface was never added to it.

Fixed, and **verified under the real failure condition instead of by reading the CSS**:
with the document timeline stopped — `cardin` at `playState: "running"`, `currentTime:
0`, which *is* the stall the rule exists for — the `from` frame now computes to
`matrix(1, 0, 0, 1, 0, 0)`, and every sized control renders at exactly its CSS width.
The pronunciation button measures **44.00×44.00** where it measured 43.34, and all five
chrome IconButtons with it. Mutation-checked: restoring the scale fails the guard with
*"cardin scales a subtree containing sized controls"*.

Costs nothing to remove — 1.5% is below the perceptual threshold, the same fact that
moved `.tile-in` off 1.5% to 6%.

---

### Shipped 2026-08-15 — the touch-target sweep closes, and the worst finding was my own instrument

Every interactive control on all six routes, re-measured at 375×812 with a coarse
pointer live, plus the session surface card by card. **Zero controls left under 44px
without a hit area.** Two needed fixing, both with the `.tap-hit` halo that already
existed — the drawn ink is untouched, only the target grows:

| control | ink | hit area |
|---|---|---|
| *Where this came from* | 131×13 | 131×**44** |
| first-sight *Got it* | 35×15 | **44×44** |

Verified by **hit-testing**, not measuring: `elementFromPoint` at each halo edge
returns the button, and at desktop the halo is `content: none` so the density the rule
was written to protect is untouched.

Three rows of the backlog's 2026-08-05 list were **stale**. The speaker buttons already
had working halos. *Start session* is `hidden sm:flex` and does not render at 375px at
all. The time-budget chips, *Paste a list* and the KPI chip no longer exist.

**One is left undone on purpose.** *Hear the example* — the example sentence itself as a
play button — is 176×24 and stays that way. The 24×24 speaker icon beside it fires the
identical action and already meets 44×44, so the sentence is a second route to a
function that already has a compliant one. A halo there would claim a 176×44 band of the
flip card and take taps away from the flip gesture, buying nothing.

**The finding that nearly shipped was wrong.** The sweep measured every 44px control at
**43.34px** — the exact `.desk-in` signature — and `@keyframes cardin` really does still
carry `scale(.985)` where `deskin` was long ago reduced to a pure translate. Motive,
signature and a documented precedent all lined up. It was an artifact:
`document.timeline` advanced **0ms across 600ms** of real time in the automated browser,
so every animation sat frozen on its `from` frame. What settled it was creating a fresh
probe element and watching its clock stay at 0 as well — the app cannot be responsible
for an element it never rendered. Neutralising animations put every control back at 44.

The hazard in `cardin` is still real and still contradicts the DESIGN §7 rule; it is
recorded as a rule violation to fix by reading the CSS, not as a measured defect.

`.tap-hit` also appeared broken for a while — hit tests on the speaker halos returned
`DIV.flip-face` at every edge. That was the card's **back face**, `rotateY(180deg)` with
`backface-visibility: hidden`, correctly unhittable while facing away. Both are in
LESSONS.

733 tests green. The one `npm run lint` error (`src/views/Placement.tsx:74`) predates
this work — confirmed by re-running with the changes stashed.

---

### Shipped 2026-08-14 — eight wrong genders at A1–B1, and a check that was wrong four times first

The B2+ audit left 2,742 A1–B1 nouns unchecked — the levels where a wrong gender does
the most damage, because it is the first article a learner ever attaches to the word.

**The first run flagged 10% of A1.** At B2+ the rate was 0.5%, so a twenty-fold jump on
the best-curated words in the corpus meant the check was broken, not the cards — the
LESSONS rule that says assume exactly that. It was broken four separate ways:

| what it did not know | flagged | truth |
|---|---|---|
| `nur Singular` / `nur Plural` / `—` | 29 of the first 31 | the card refusing to teach `die Märze`, `die Milche`, `die Baumwollen` |
| the umlaut notation `¨-e`, `¨-` | 5 | `der Rock` → `Röcke`, `der Mantel` → `Mäntel` — correct |
| a plural-taught card's article | 2 | `die Lebensmittel`, `die Geschwister` carry the **plural** article; the dictionary documents a singular the card never teaches |
| more than one attested plural | 3 | `Picknicke` **and** `Picknicks`; `Balkons` **and** `Balkone`; the check read only the first |

The corpus writes plurals **six** ways — 2,766 full (`die Namen`), 208 suffix (`-en`),
148 assertions that there is no plural, 14 a lone `-` for an unchanged plural, plus the
umlaut forms. The file's own header had confidently said "two ways". The multi-plural
allowance is the one that stings: the gender half of the same check had handled
`der/das Teil` correctly since day one, and nobody gave the plural half the same rule.

**Corrected, the rate came to 0.4% and eight genders were genuinely wrong.** Four of
them were caught by the card contradicting *itself*:

| card | is | the card's own example |
|---|---|---|
| `die Mietwagen` | **der** | „**Der** Mietwagen kostet fünfzig Euro pro Tag.“ |
| `die Stau` | **der** | „Wegen **des Staus** kam ich zu spät zur Arbeit.“ |
| `die Schlepplift` | **der** | „**Der** Schlepplift zieht die Anfänger den Hang hinauf.“ |
| `die Coach` | **der** | „**Der** Coach gab ihm ein paar gute Ratschläge.“ |

And four from the dictionary: `das Polyester` → **der** (built from *der* Ester);
`der Skilehrerin` → **die** (the `-in` suffix is feminine without exception);
`die Gelenk` → **das** (not a form of anything — the singular is *das Gelenk*, the
plural *die Gelenke*, which the card already had right); `das Diesel` → **der**.

`der Diesel` carries a second defect left for a content pass: the gloss reads "Coke
mixed with beer" while both examples are about train fuel. The page has one Genus across
all four senses, so the gender correction holds either way.

**Two of the eight collided, in the two different shapes a collision has.** `die Gelenk`
corrected onto a card at the *same* level, so the ids clashed and `genderfix` merged it
directly. `die Stau` corrected onto `voc:A2:der Stau` at *another* level, so the ids did
not clash at all and the rename looked free — precisely how the Visum duplicate got in
the day before. Both must now be declared with `merge: true`; an undeclared collision of
either shape aborts. The cross-level one is handed to `corpus:dupes`, and
**`corpus:validate` errored on it in between**, which is the guard from that pass doing
its job on the very next pass.

`genderfix`'s table is now a cumulative ledger rather than a one-shot script: it follows
`ID_MAP` to recognise its own applied rows, so re-running reports "8 applied, 5 already
in the corpus" instead of aborting on finished work.

**Left alone, and why** — the audit reports evidence, not verdicts. `der/das Burnout`
(Duden allows both), `Coaches`/`Coachs`, `Graffiti`/`Graffitis`, `Bachelor`/`Bachelors`,
`Fachkräftemängel` (nobody writes it), and the plural-taught pair items `die Socken`,
`die Stiefel`, `die Gartenmöbel`, where `die` is the plural article. `die Gartenmöbel`
does carry a real gap: its plural field is empty where `die Möbel` says `nur Plural`.

**All 3,587 nouns at every level are now machine-checked: 3,356 decided, 8 flagged, a
0.1% gender disagreement rate, and every one of the 8 verified defensible by hand.**
6,580 → 6,578 cards · id map 1,374 → 1,382 · 733 tests green.

---

### Shipped 2026-08-14 — the shipped corpus gets its genders checked, and the fix breaks something

`scripts/authoring/verify.ts` refuses to write a *new* card whose gender de.wiktionary
disagrees with. It had never been pointed at the cards already there — and **559 of the
848 B2+ nouns carry no provenance row**, i.e. were hand-curated, so nothing had ever
machine-checked them. Two wrong genders had been found by hand the day before, which is
not a rate you can extrapolate from.

`corpus:gender-audit` (report-only, disk-cached under a gitignored directory, resumable
because de.wiktionary rate-limits) checked all 848: **782 decided, 11 flagged, a 0.5%
gender disagreement rate.** The corpus is in better shape than the two hand-finds
suggested. Re-run after this pass, on the 847 nouns that remain: **781 decided, 5
flagged, 0.1%** — the five below fixed, and the sixth row gone with the merge.

**Six of the eleven were defensible and were not touched** — *der/das Burnout* (Duden
allows both), *Schlagwörter* beside *Schlagworte* (two real plurals for two senses),
*Rettungswägen* (southern), a plural of *Fachkräftemangel* almost nobody writes. A
dictionary disagreement is evidence, not a verdict, which is why the audit reports and
`corpus:genderfix` — a separate, expect-guarded table of five — repairs.

The check also has one false-positive class excluded by name: **nominalised adjectives
take all three genders**, so *der Einzelne* and *die Einzelne* are both correct and a
page declaring adjectival declension is reported `ambiguous`, never as a mismatch. The
first version of the plural check flagged 8 of the first 12 cards — every one correct,
because the corpus writes plurals two ways (2,763 full `die Namen`, 210 suffix `-en`).

**The interesting part is what the fix then did.** Card ids embed the term *with its
article*, so `die Visum` → `das Visum` is a schedule migration — and the corrected term
was one the corpus **already had at B1**. A gender fix created a duplicate: the exact
defect Now #3 spent 874 merges removing. `genderfix.ts` had a guard for precisely this
and it did not fire, because it checks ids and the two cards had different ids at
different levels.

Worse, **`corpus:validate` returned PASS on it.** Its dupe check is keyed on
`(level, term)`; cross-level duplication — the whole of Now #3 — was invisible to it. The
"0 terms on more than one card" that pass ended on lived only in a CHANGELOG sentence.

So three things shipped alongside the five corrections:

- **`corpus:validate` now errors on a term that appears at two levels.** Verified by
  injecting the duplicate and watching it FAIL before the PASS was trusted. (The article
  is part of the term, so `der See` / `die See` remain two terms.)
- **`merge-dupes.ts` writes `src/data/idmap.ts` instead of printing it.** It used to end
  with *"paste the entries above into src/data/idmap.ts"* — a file whose own header says
  do not edit by hand. A forgotten paste does not fail loudly; it resets every affected
  learner's schedule to new. It now carries earlier entries forward the way
  `genderfix.ts` does: `voc:B2:die Visum` was re-pointed past the id it had been given an
  hour earlier, straight to the B1 keeper, so one hop is still always enough.
- **`dupe-rulings.tsv` is cumulative.** It truncated to the current pass, which would have
  replaced 358 rulings with one — and a merged duplicate cannot be re-derived, so the row
  is gone for good. Same rule as ID_MAP: only ever added.

Net: 6,581 → 6,580 cards, id map 1,370 → 1,374, and the keeper absorbed the retired
card's two examples rather than losing them.

---

### Shipped 2026-08-13 — B2 closes the syllabus: zero thin points at any level

The last eighteen points, and the end of a finding that changed shape three times.

| | points | exercises | median | min | thin |
|---|---|---|---|---|---|
| A1 | 24 | 1,654 | 27 | 14 | 0 |
| A2 | 28 | 1,748 | 17 | 14 | 0 |
| B1 | 40 | 1,725 | 15 | 12 | 0 |
| B2 | 21 | 454 → **625** | 6 → **16** | 5 → **12** | 18 → **0** |
| C1 | 12 | 204 | 18 | 16 | 0 |
| C2 | 11 | 174 | 16 | 15 | 0 |

**Bank 5,207 → 6,130 across fourteen authored batches. No grammar point at any level
now holds fewer than twelve exercises.**

**B2 was authored deliberately above its lower-level twins.** The 2026-08-06 audit found
that *11 of 16 B2 points re-tread a topic already taught at A2 or B1* — n-Deklination,
Genitiv, Relativsätze, Finalsätze, Infinitiv mit zu, Temporale Nebensätze. Rather than
repeat the B1 items written earlier today, these test the hard edges: the **genitive** of
an n-Deklination noun (*des Experten*, never *des Expertes*); the **pluperfect passive**
inside a nachdem-clause (*nachdem es gebaut worden war*); relative pronouns whose case
comes from inside the clause while their gender comes from outside it; *damit* versus
*um … zu* when the subordinate clause is passive and therefore has its own subject.

Also at B2, the three points a B1 learner has never met and a B2 exam relies on:
**Zustandspassiv** (*ist geschlossen* versus *wird geschlossen* — a distinction English
collapses into one form), **the position of nicht** (sentence negation drifts to the end
and stops in front of whatever closes the verb bracket; partial negation stands directly
before what it denies), and the **adversative connectors** *dennoch / allerdings /
hingegen*, which are the register lift a B2 essay is actually marked on.

**How the finding moved.** It began as *"C1/C2 is 3% of the exercise bank"* — true, and
pointed at the wrong end of the syllabus. Closing C1/C2 exposed that the *means* were
concealing a bimodal distribution: `corpus:genex` had generated 50+ items for 29
derivable points, so A2's mean of 56.5 sat on a median of 8, and **76 of 113 points at
A1–B2 held fewer than twelve exercises against zero at C1/C2**. The level the critique
called a rumour was the only healthy one. Recorded in [LESSONS](LESSONS.md).

`corpus:validate` PASS, 733 green, `GRAMMAR_COUNTS` re-pinned to 6,130, spot-checked in
the app.

---

### Shipped 2026-08-13 — A2 and B1 clear; only B2 still has thin points

Continuing the pass the median exposed. A1 closed earlier today; A2 and B1 now follow.

| | points | total | median | min | thin |
|---|---|---|---|---|---|
| A1 | 24 | 1,654 | 27 | **14** | 0 |
| A2 | 28 | 1,748 | 8 → **17** | 5 → **14** | 17 → **0** |
| B1 | 40 | 1,725 | 6 → **15** | 5 → **12** | 29 → **0** |
| B2 | 21 | 454 | **6** | **5** | **18** |
| C1 | 12 | 204 | 18 | 16 | 0 |
| C2 | 11 | 174 | 16 | 15 | 0 |

Bank **5,545 → 5,959** across eight batches. **B2 is now the only level with a thin
point anywhere in it** — and the 2026-08-06 grammar audit already called it *"where the
money is and the thinnest real layer"*, so the finding has converged from two directions.

**What was actually authored.** These are the errors that get corrected in a classroom,
not a syllabus checklist: *größer wie* instead of *als*; *wenn* for an indirect yes/no
question instead of *ob*; *in der* contracted to a form that does not exist; *ihn*
versus *ihm*; *hat gekonnt* where the sentence needs *hat kommen können*; *da(r)-* used
for a person; *wegen dem Regen* — flagged as widespread in speech and still wrong in an
exam. Several items name the mistake rather than only the rule, because at B1 the
learner has usually met the rule and is still making the error.

**One batch was rejected whole and re-run.** Two Komposita items were `choose` with no
gap marker — questions, not gap-fills — and `corpus:gex` refused the entire batch rather
than writing the other 50. That is the right behaviour: a partial write would have left
the bank in a state no dry run had described.

`corpus:validate` PASS, 733 green, `GRAMMAR_COUNTS` re-pinned to 5,959.

---

### Shipped 2026-08-13 — A1 has no thin points, and the mean was lying

Closing C1/C2 surfaced a bigger finding, and it inverts the one the critique made.

**The averages were describing nothing.** I had been quoting "A1 averages 64 exercises
per point" all session. True, and useless: `corpus:genex` generated 50+ items for 29
derivable points, which pulled every mean up and hid the shape.

| | mean | median | points under 12 |
|---|---|---|---|
| A1 | 64.1 | 27 | 12 of 24 |
| A2 | 56.5 | **8** | 17 of 28 |
| B1 | 36.9 | **6** | 29 of 40 |
| B2 | 21.6 | **6** | 18 of 21 |
| C1 | 17.0 | 18 | **0** |
| C2 | 15.8 | 16 | **0** |

**76 of 113 points at A1–B2 held fewer than twelve exercises**, against none at C1 or
C2. *"Your C1 is a rumour"* was true when the Lektor said it and is now the opposite of
the problem: the thin layer is the bottom of the syllabus, where every learner starts
and where [CRITIQUE §5](CRITIQUE.md) already says the churn is. Recorded in
[LESSONS](LESSONS.md) — *a mean is only a summary when the data has one mode.*

**A1 is now clear.** All twelve thin points authored across two batches: *Negation:
nicht vs. kein*, *dieser-Wörter*, *Ordinalzahlen & Datum*, *sein & haben*,
*Personalpronomen* (Nominativ and Akkusativ), *Wortstellung & Fragen*, *Artikelwörter &
kein*, *Präteritum: sein & haben*, *Zeitangaben mit Präpositionen*, *Richtungsangaben &
Indefinitpronomen*, and *Partikeln: denn, ja, doch, mal*.

Level minimum **5 → 14**, median 27, bank **5,429 → 5,545**. The four items `corpus:gex`
skipped as already present are the sign the existing content was hit rather than
duplicated.

These are the mechanics an A1 learner is actually stuck on — *kein* versus *nicht*
is the single most confused thing at the level and had **five** exercises behind it.
Each item carries an explanation that states the rule rather than the answer: *"if the
positive sentence has ein or no article, negate with kein. Everything else takes
nicht."*

**Still open: A2 (17 thin points), B1 (29), B2 (18).** B1 is the largest and the level
learners sit at longest.

`corpus:validate` PASS, 733 green, spot-checked in the app.

---

### Shipped 2026-08-13 — C1/C2 exercise depth, closed

The last nine thin points, and the finding now points the other way.

| | points | exercises | avg | thinnest |
|---|---|---|---|---|
| C1 | 12 | 86 → **204** | 7.2 → **17.0** | 6 → **16** |
| C2 | 11 | 70 → **174** | 6.4 → **15.8** | 5 → **15** |

Bank **5,207 → 5,429** across four batches. This pass closed *Passiv-Ersatzformen*,
*Subjektive Modalverben* and *Funktionsverbgefüge* at C1, and *Modalpartikeln*,
*Nominalstil*, *Gehobene Konnektoren*, *Idiomatik & feste Wendungen*,
*Irrelevanzkonzessivsätze* and *Idiomatik: wörtlich vs. übertragen* at C2.

**About half the C2 items are questions about the system rather than gap-fills** —
*"Was tun Modalpartikeln?"*, *"Welcher Konnektor ist am förmlichsten?"*, *"Woran
erkennt man, dass eine Wendung übertragen gemeint ist?"* — because at C2 the errors
that remain are rarely grammatical. They are choices that are correct and wrong at
once, and a gap-fill cannot ask about a choice.

**The finding has inverted.** C1 and C2 now have the **highest minimum of any level**:
A1, A2, B1 and B2 each still contain a point with only **5** exercises. *"Your C1 is a
rumour"* was true when the Lektor said it; the thin layer is now the bottom of the
syllabus, and it is filed in the backlog as such.

**Three things the tooling caught**, which is the argument for having it: a point title
whose closing quote was a straight `"` and not `“`, so the batch addressed a point that
did not exist; one exercise already present; and two items I had written with an
empty-string correct answer, which would have rendered a gap-fill whose answer was
nothing. All three surfaced in the dry run.

`GRAMMAR_COUNTS` re-pinned to 5,429. `corpus:validate` PASS, 733 green, spot-checked in
the app — *Modalpartikeln* now reads *Practise · 16 exercises* and its items render with
their explanations.

---

### Shipped 2026-08-13 — Miscellaneous is empty, and then gone

The 501 cards left over from the sector pass, hand-classified and applied.

**Why it mattered more than a tidy.** *Miscellaneous* held **7.7% of the corpus** under
a name that means *nobody looked*. It was the second-largest tile on the treemap; it fed
`weakestSectors()`, so it was deciding which fresh vocabulary a learner met next; and it
was the one deck a teacher could not use for anything.

`scripts/corpus/misc-sectors.tsv` is the authored half — one line per lemma, 501 of
them, every target a sector that already exists. `corpus:misc-sector` is the mechanical
half. **501 moved, 0 unmapped, into 87 sectors.** The sector is now empty, so
`rebuildSectors` drops it, and the *Miscellaneous theme group* goes with it: **16 groups
→ 15**. Every card on the map now sits under a tile that names something.

**Where they actually went, stated honestly.** 359 landed in genuinely semantic
sectors — *Legal Terms* 3→16, *Objects & Materials* 5→18, *Useful Phrases* 37→55,
*Emotions* 47→66, *Time* 30→55. The other 142 went to part-of-speech bins or to
`Abstract` (10→65), because *Chance*, *Detail*, *System* and *Zufall* have no topic and
pretending otherwise would be a worse lie than the one being fixed. **`Abstract` is a
true label where `Miscellaneous` was an absent one**, and that is the whole difference.

**A separate script from `corpus:resector`, deliberately.** That one only moves
pipeline-added cards so a bulk re-run cannot disturb hand-curated ones — right in
general and exactly wrong here, because **293 of these 501 were hand-curated** and being
curated is not what gave them a sector; they were curated *into the bin*. So this script
ignores provenance and buys the safety back differently: **it will only ever move a card
whose field is `Miscellaneous`**, whatever the TSV says. It also refuses to run if any
target sector does not exist, so a typo cannot mint a one-card sector and put a stray
tile on the map.

274 sectors, 274 fields, zero duplicates, zero orphans, zero empty rows.
`corpus:validate` PASS, 733 green, treemap verified.

---

### Shipped 2026-08-13 — the taxonomy tells the truth about itself

`corpus:sector-merge`, and a finding that was half right aimed at the wrong half.

**What the critique claimed:** *"2,201 cards, 34% of the corpus, in five bins that carry
no semantic information."* Measured card by card, three of those five — *Adjectives*,
*Adverbs*, *Core verbs* — are coherent part-of-speech decks, and *Core Vocabulary* is
largely function words, which genuinely have no topic. Only *Miscellaneous* (501) was
the defect described.

**What was actually broken** turned up only when the data was queried directly, and none
of it was visible from a list of the biggest buckets:

- **Seven sectors existed twice.** *Body & health* (33) beside *Body and health* (27);
  *Colors* beside *Colours*; *Hobbies & Leisure*, *Work & Profession*, *At the Bank*,
  *Festivals & Customs*, *Employment Contract*. A sector is a **treemap tile** and a
  **deck**, so a split name draws one topic as two smaller things — and it skews
  `weakestSectors()`, which picks tomorrow's fresh vocabulary. **127 cards merged.**
- **118 cards had no sector row at all.** `sectors.json` described 277 sectors for 283
  distinct fields; six names — *Work & Study*, *Society & Politics*, *Everyday Life*,
  *Science & Technology*, *Travel & Transport*, *Media & Arts* — existed on cards and
  nowhere else, and would have fallen to the default group unnoticed. Adopted with
  their real groups.
- **The Miscellaneous *group* held 36 sectors / 714 cards**, of which 35 sectors were
  correctly named and simply misfiled — *Elections* is politics, *Laundry* is daily
  life, *Visual Arts* is art. Regrouped. The tile is now **1 sector / 501 cards**.
- ***Beschwerden***, the one German sector name in an English taxonomy — the VHS
  teacher's smallest and most correct complaint — merged into *Ailments*.

**Sectors and fields are now in sync at 275**, with zero duplicate names, zero orphaned
fields and zero empty rows.

**Why this could be mechanical.** A card's id does not contain its field
(`voc:A1:der Name`), so re-sectoring is **not** a schedule migration — unlike a relevel,
which changes the id and needs `ID_MAP` entries. The real hazard is a merge that crosses
a theme group, silently moving cards to a different tile, and the script refuses to do
that. It is also idempotent: a `from` that no longer exists is a merge already applied,
not an error.

**`src/lib/brain/atlas.ts` was the evidence this was already being felt.** It normalises
sector names before mapping them to a cortical region, and its own comments name these
exact pairs as the reason. Those comments now say the duplication *was* there and that
the normalisation stays as a guard against its return.

**Still open:** the 501 genuinely unclassified cards. That is per-card judgement, not a
rename, and 208 of them are pipeline-added so `corpus:resector` can carry them once the
lemma→sector entries are authored.

`corpus:validate` PASS, 733 green, treemap verified.

---

### Shipped 2026-08-13 — C1 and C2 stop being a rumour

*"Your C1 is a rumour"* was the university Lektor's line in [PEDAGOGY](PEDAGOGY.md), and
the numbers backed him: 86 exercises across twelve C1 points and 70 across eleven C2
points, against **1,538 at A1**. The point *selection* was right — Funktionsverbgefüge,
Nominalisierung ↔ Verbalstil, Passiv-Ersatzformen, Gerundivum, Stilebenen — which made
the thinness worse, because someone knew what belonged there and then there was nothing
behind it.

|  | points | exercises | avg per point | thinnest |
|---|---|---|---|---|
| C1 | 12 | 86 → **182** | 7.2 → **15.2** | 10 |
| C2 | 11 | 70 → **119** | 6.4 → **10.8** | 5 |

Bank **5,207 → 5,352** across three batches. Nine points deepened this pass:
Konjunktiv II Vergangenheit, Futur II, Relativsätze mit wo(r)- & wessen,
Genitivpräpositionen, Konnektoren (indem/sodass/folglich) and TeKaMoLo at C1; Verben mit
Genitivobjekt, Passiversatzformen, Irreale Vergleiche (als ob), Gerundivum and
Stilebenen at C2.

**Authored, not generated,** and the reason is specific to these levels: a generated item
can state that an answer is right, and at C1/C2 the whole content of the point is *why*.
Half the C2 items are `mc` questions about the system rather than gap-fills —
*"Warum steht nach „als ob“ meist Konjunktiv II?"*, *"Welche Form ist KEINE
Passiversatzform?"*, *"Warum ist die Stilebene bei C2 wichtiger als die Grammatik?"* —
because at C2 the remaining errors are almost never grammatical. They are choices that
are correct and wrong at once.

**The tooling earned its keep three times.** `corpus:gex` rejected three items in the
first batch for being `choose` with no gap marker (they were questions, now `mc`); it
skipped one C2 item as already present; and appending is enforced rather than trusted,
because `gex:` ids are positional and every learner's FSRS schedule hangs on them.

Spot-checked in the running app, which is not optional for bulk content even when it is
hand-written: the Gerundivum point now reads *Practise · 16 exercises*, and
*"die nicht zu ___ Tatsache"* renders with its three options and its explanation.

`GRAMMAR_COUNTS` re-pinned to 5,352. `corpus:validate` PASS, 733 green.

**Still open:** A1 averages 64 exercises per point. Six C1 and six C2 points remain
between 5 and 10, so this narrows the gap rather than closing it.

---

### Shipped 2026-08-13 — Redemittel: 129 phrases nothing had ever scheduled

The critique's item 6 said Redemittel were "the largest content gap in the product".
That was wrong about the cause, and the truth is a better finding.

**They already ship.** 129 phrases across 27 groups, authored to a high standard —
*Widersprechen, ohne unhöflich zu werden*, *Nachgeben, ohne einzuknicken*, *Zahlen
deuten, nicht vorlesen* — inside the exam speaking labs. Better functional material than
most textbooks print.

**And nothing scheduled them.** `redemittel` appeared in the exam data, `Speaking.tsx`
and `Exam.tsx`, and nowhere else: no `review()`, no FSRS card, no id. A learner met them
three levels inside `#/exam`, read them once, and the app whose entire job is making
things stick did not make these stick.

So this ships no new phrases. It gives the existing ones an identity the rest of the app
can act on: they are projected into the lexicon as `pos: 'phrase'` cards and registered
at runtime through `registerWords` — the same door mined words and class packs use — so
FSRS, the session builder, decks, search and the worksheet all pick them up with no
second system invented, and `public/data/*.json` is untouched.

**The sector is the communicative function.** *Sich vorstellen*, *Abwägen*,
*Widersprechen* — which is a considerably better deck than *Miscellaneous*, where a
third of the corpus currently lives, and is exactly the unit the taxonomy finding says
is missing.

Three decisions:
- **Ids are content-keyed** (`red:<level>:<german>`), not positional. The `gex:` ids are
  positional and that is a live hazard in the backlog; reordering a paper's groups must
  not silently re-point a learner's schedule.
- **`pos: 'phrase'`**, which keeps them out of the gender, plural, conjugation, Kasus,
  separable and reflexive pools — every one of which would produce nonsense from a
  multi-word chunk.
- **No example.** The first version set the example to the phrase itself, and the card
  printed the same German twice. It also mattered beyond cosmetics: `eligibleModes`
  reads `ex` to decide cloze, sentence-builder and dictation eligibility, and all three
  would have gapped the chunk against itself. Caught by running a session.

**A counting mistake worth recording.** This entry first said *214* phrases. That came
from a regex over the whole speaking module, which also matches the model answers; the
REDEMITTEL exports hold 129. A test asserting `>= 200` is what caught it. See
[LESSONS](LESSONS.md) class 1 — *count inside the thing you are counting.*

12 tests. 733 green.

---

### Shipped 2026-08-13 — C1 gets exercises, and two findings are withdrawn

**The blocker was not real.** I reported Tier 2's content items as blocked on a
"network-gated authoring pipeline". Both halves were wrong, and the user said so.
`scripts/authoring/card-authoring.md` is titled *"Claude task prompt"* and opens with
*"Run it with Claude (no third-party LLM APIs)"* — the pipeline is **designed** for the
model to author the prose, and the gate exists to verify *facts* (gender, plural, POS,
IPA), which is a different thing. And the network had never been tested: one `fetch` to
de.wiktionary from this environment returns 9,340 bytes. See [LESSONS](LESSONS.md)
class 7 — *before reporting something as blocked, execute the smallest thing that would
prove it.*

**C1 exercise depth, started.** Three points taken from 6 exercises to 18 —
**Konjunktiv I (indirekte Rede)**, **Nominalisierung ↔ Verbalstil** and
**Partizipialattribute**. Bank **5,207 → 5,243**. Authored, not generated: these are the
levels where a generated item cannot explain *why*, and where the critique's own reading
was that the point selection is right and the volume is not.

Appended through `corpus:gex`, which is the tool that exists because exercise ids are
positional (`gex:<level>:<pointIndex>:<exerciseIndex>`) and every learner's FSRS
schedule is keyed on them — inserting anywhere but the end silently re-points later
schedules. Its validator earned its place immediately: it rejected three items for being
`choose` (gap-fill) with no gap marker, which they were — they are questions, and are
now `mc`.

**The modal-particle finding is substantially withdrawn.** PEDAGOGY said the B2 point
*Modalpartikeln II* existed but "the words it is about are not in the lexicon". Measured
against the grammar bank rather than the part-of-speech counts: the system is taught by
**five** points across A1/A2/B1/B2/C2, and the words are all present as their *lexical*
senses (`mal` = "times", `schon` = "already"). The gap is not absence — it is that the
modal function lives in the bank rather than on the cards, and **adding particle cards
would recreate exactly the duplicate-term defect Now #3 just spent a pass merging.**
What is left is exercise depth on those five points, which is the item above.

C1 still averages 10 exercises per point against A1's 64, so this is a start and not a
close. 721 green; `GRAMMAR_COUNTS` re-pinned to 5,243.

---

### Shipped 2026-08-13 — verb government, and the mining that does not work

First of Tier 2, and the interesting half is what was *not* built.

**The plan was wrong.** BACKLOG and [PEDAGOGY](PEDAGOGY.md) both said verb valency was
"derivable for a large share from the corpus's own examples via the matcher". Probed
before writing anything: the naive mine fires on **238 verbs (20%)** and roughly **one
in twelve is real**. German sentences are full of prepositional phrases with no relation
to the verb — *gehen nach* ("nach Hause"), *trinken bei* ("bei der Hitze"), *heißen auf*
("auf Deutsch"), *verstehen bei* ("bei dem Lärm"). Exactly one of the first twelve
samples, *denken an*, was genuine government. A mined field would have put wrong grammar
on hundreds of cards and any drill built on it would teach *"trinken bei"*. Recorded in
[LESSONS](LESSONS.md) class 2; nothing here is mined.

**What shipped is the part that is fact rather than inference.** 33 cards already say
`verzichten auf + A` inside their own headword, and 12 more carry a preposition with no
case marker — verified data sitting in a string nothing could read. `lib/valency.ts`
parses it, and the card now shows *warten auf + Akkusativ* under the headword.

The case is completed by rule **only where the preposition allows it**: `aus/bei/mit/
nach/von/zu/seit` are always dative and `für/um/durch/gegen/ohne` always accusative, so
`beitragen zu` becomes `+ Dativ` without a guess. The **two-way** prepositions — an,
auf, in, über, unter, vor — are refused and print with no case at all, because which
case `auf` takes after a given verb *is* the fact being sought. A learner reads a case
off a card and believes it; a missing one costs less than a wrong one.

Growing past 45 cards is authoring, not derivation, and it needs the network-gated
pipeline. 13 tests, including two run against the shipped corpus that assert no two-way
preposition ever acquires a case it was not authored with.

---

### Shipped 2026-08-13 — paper, and a placement test that can be lied to

The last two of the pedagogic critique's Tier 1. **All five are now shipped.**

#### Drucken — the worksheet surface

Four of six teachers asked for the same thing first, and it was the cheapest
unbuilt item in the product: something they can print. `#/print`, reached from the
Library beside Exam practice.

**It is also the resolution to the contradiction [CRITIQUE §2](CRITIQUE.md) says
someone has to pick.** *"Your students' data never leaves their device"* and *"here is
your students' data"* are genuinely incompatible; a worksheet is neither. The teacher
gets a real artefact, the learner's schedule stays put, and no refusal in
[VISION](VISION.md) is spent — no dashboard, no login, no collection. There is no
send button and there is not going to be one.

Five sheets: vocabulary in either direction, gap-fill built from the cards' own
example sentences, a grammar point, and the learner's own error log. Each with an
answer key that breaks to its own page — *a worksheet with the answers at the bottom
is not a worksheet*, which is the single most important line in the print stylesheet.

Three decisions:
- **`order` and `error` exercises are dropped from grammar sheets.** They are
  interactions — drag these tiles, tap the wrong word — and transcribed onto paper
  they become questions nobody can answer with a pen. Four good items beat nine with
  three that make no sense.
- **A gap-fill is only built where the blank is safe.** `blankExample` returns null
  rather than guessing: it will not blank *Haus* inside *Hausaufgabe*, and it refuses
  the ~71 cards whose example does not contain their own headword. The sheet comes out
  shorter than the deck instead of padded with sentences that give the answer away.
- **The noun's article stays standing.** "Das __________ ist groß" asks for the noun;
  blanking both would make it a gender question wearing a vocabulary question's
  clothes, and the key would have to accept two words for a one-word gap.

**Two bugs found by actually applying the print rules rather than trusting them.** The
first `@media print` block matched `header[class*="fixed"]` — and the top bar is not
fixed, so the entire navigation would have printed. Widening it to bare `header` fixed
that and immediately broke the other end: the *sheet's own* header is a `<header>`, so
the worksheet came out with no title, no name line and no date. Both were only visible
by hiding what the stylesheet hides and reading what was left.

#### Placement: words that do not exist

See the entry below for the reasoning. Summary: 22 hand-authored foils, Meara's
`(h−f)/(1−f)` correction, probes per level 5 → 7, and **nothing seeded into FSRS when
the false-alarm rate clears a third**. Measured on the running app — a learner claiming
every word now lands at A1 with 0 seeded where they previously reached C2 with 42.

708 green.

---

### Shipped 2026-08-13 — two honest numbers, and a log that names the error

Two more of the pedagogic critique's Tier 1, both unblocked by Recall shipping.

**The headline says what it measures.** It read *"2,320 known"* for a year and was
never true: the number counts flip cards in FSRS Review, and a flip shows the German
and asks what it means, so it has only ever measured **recognition**. "Known" claimed
the productive half too, for free. It now reads **"2,320 recognised"**, and once a
learner has consolidated anything in the recall track, **"· 340 recalled"** appears
beside it.

The two are counted separately and stay separate — `countsFor` gained `recalled`
rather than folding it into `known`. Averaging them into one reassuring figure is the
trick `readiness.ts` already refuses for preparation and performance; this is that rule
applied to the app's own currency. Expect `recalled ≤ known` in practice, but it is
counted independently rather than assumed, because the Fundamentals drill deliberately
bypasses the "flip must be in Review" gate and a learner can produce a word the flip
has not consolidated. **An invariant that is merely usually true should not be encoded
as arithmetic.**

A zero is not shown. A learner who has never done a recall drill sees no "· 0
recalled" — a zero beside the headline reads as a deficiency rather than as a track
they have not started, and the number arrives on its own the first time they finish
one.

The rename went to every surface that makes the same claim — Today's headline and goal
line, Decks, the heatmap legend, the level strip, the path card — because an app that
says "recognised" on one screen and "known" on the next is inconsistent with *itself*,
which is the defect the i18n separator finding was really about. The **per-card**
status pip keeps new/learning/known: that describes one card's scheduling state, not a
claim about the learner.

**The miss log now records the error, not just the failure.** `logMiss(tag, term)`
became `logMiss(tag, term, {asked, chose})`. A tag says *which system* is weak; a term
says *which word*; neither says *which error* — and that is the one a teacher can act
on. Every multiple-choice drill has known both at the moment it graded and discarded
them the instant it called `onGrade(false)`.

Blind spots now read: **"reaches for *den* when it should be *Dativ* 4×"** under
"Cases & endings (Kasus) 4×". That is the line PEDAGOGY's assessment specialist and
Kenji both asked for, and it is the missing input for the exam surface's per-concept
readout that the backlog wants and correctly says it cannot build yet.

Three decisions worth keeping:
- **The Kasus drill logs the *case*, not the article.** Its options are surface forms —
  den, dem, der — and logging "wanted dem, chose den" is true and nearly useless,
  because the same pair means different things on a masculine noun and on a plural.
  `askedLabel` lets an item name the real question. Mapping the *chosen* form back to a
  case is deliberately not attempted: `den` is accusative masculine **and** dative
  plural, so the inference would be wrong often enough to poison the table.
- **Typed drills contribute nothing here, on purpose.** A free-text answer is not a
  choice between named alternatives, and recording "wanted die Fakultät, chose
  fakultat" would fill the confusion table with spellings instead of errors.
- **Half a confusion is refused.** An `asked` with no `chose` is not a row; it is still
  counted as a miss, but never as a confusion, so nothing is invented to fill the gap.
  Misses logged before this existed stay readable at the resolution they were recorded
  at — `confusions` is additive, not a replacement for `terms`.

A confusion is surfaced only when the same pair repeats. A single one is a slip, and
calling it a pattern would be the app overclaiming — which is the thing it is for.

12 new tests. 672 green.

---

### Shipped 2026-08-13 — Recall: the app finally asks you to produce a word

**The pedagogic critique's P0, closed.** Every track in this app showed German and
asked what it meant, so `known` measured *recognition* — on every card, always. A
learner could hold 2,000 known words and be unable to produce one. `recall` is the
other direction: the English gloss is the prompt, the German is the answer, typed,
**with the article for nouns**, because the article is most of what knowing a German
noun means.

**It cost nothing architecturally, which is the point.** Drills already schedule under
`gym:<mode>:<wordId>` with their own FSRS card — a split that exists precisely so
recognising a word and producing it can be scheduled apart. That split had never been
used for the thing it was built for.

**The gate is the feature.** Reversing a gloss is not symmetrical with reading one:
"die Sprache → language" is always fair, "language → ?" only when exactly one German
card answers it. `recallSafe` excludes three ways it can be unfair, and the third is
the one that matters — **529 cards share a gloss with another card.** `table` is *der
Tisch* **and** *die Tabelle*; `to eat` is *essen* and *fressen*. Prompting "table" and
marking *die Tabelle* wrong would be the one thing this codebase never does: render a
verdict that is itself wrong German. Also excluded: 2,043 list-glosses ("station,
depot, terminus" — the learner cannot know which is wanted) and 323 transparent ones
("hotel" tests confidence, not German).

What survives is **3,675 cards — A1 712 · A2 802 · B1 1,295 · B2 442 · C1 308 · C2
116**, of which 2,237 are nouns. Rule 1 is deliberately blunt: many list-glosses have a
dominant first sense and could be admitted by taking it. Left undone, because picking
the dominant sense is a judgement a script cannot make and the cost of being wrong is
marking correct German incorrect.

**Recall is gated on the learner, not only on the card.** A word becomes eligible in a
mixed session only once its *flip* card reaches Review. Producing a word requires a
form–meaning link that recognising it builds; asking earlier is not a desirable
difficulty but a retrieval attempt on an unencoded item, returning a failure and an
FSRS lapse for a word the learner never had. **Recognition is what unlocks production**
— which is also the honest relationship between the two numbers Today should eventually
show. Picking Recall from Fundamentals deliberately bypasses this and draws the full
pool, on the same reasoning a scoped grammar drill ignores the CEFR filter: asking for
a thing is the licence for it.

**A wrong article is a nameable error, not a "no".** Typing `Statistik` for *die
Statistik* is a **gender** miss wearing a vocabulary miss's clothes. It is still graded
wrong — in German the article is not an accessory — but the note says which:
*"The word is right — German needs the article: die Statistik."* Wrong article gets
*"Right word, wrong gender."* A genuinely wrong word gets neither, so nothing is
excused. This is `spellingDiff`'s principle (an error forgiven silently is how it
becomes permanent) applied to the second case the widget could not see on its own;
`TypeItem` gained a `noteFor` hook that never displaces the umlaut/typo lessons and
never changes the grade.

**Two smaller things found on the way.**
- `TypeItem` rendered every prompt inside `lang="de"`. A recall prompt is English, and
  a screen reader handed English in a German voice is the exact defect `lang="de"`
  exists to prevent, pointed the other way. Prompt language is now a prop.
- The gloss-collision index is keyed on `WORDS.length` rather than built once, because
  the lexicon grows at runtime — importing a class pack calls `registerWords`, and a
  cache built at boot would keep admitting a gloss a new card had just made ambiguous.
  A stale entry's failure mode here is marking correct German wrong. *(Finding this
  turned up the same bug in the reader's surface index, which was filed separately and
  fixed the same day — see the entry below. That fix is the better of the two patterns:
  it stamps the array **identity** as well as its length, so it also survives `initData`
  replacing `WORDS` wholesale. Worth folding this index onto it next time either is
  touched.)*

15 new tests pin every exclusion, so a future pass that loosens the gate to grow the
pool has to delete one deliberately. 665 green.

---

### Shipped 2026-08-13 — the docs pass: an anchor, a licence, and eight files deleted

The docs had grown to 26 markdown files and 7,443 lines, and had started disagreeing
with each other about facts rather than about judgement. This pass reorganised them
around one anchor and deleted what had finished its job.

**A licence contradiction, resolved.** `README.md` said *"the application code itself is
proprietary"*; `ATTRIBUTIONS.md` said *"Lexi's code is MIT-licensed"*; `package.json`
said `"license": "MIT"`; and **no LICENSE file existed**. Four sources, three answers,
on the single most load-bearing fact about an open-source project. MIT wins — it is what
two of the three said, and it is what the project is for. `LICENSE` now exists and names
the corpus's separate CC BY-SA obligations, and `CONTRIBUTING.md` gives the project a
door.

**[VISION.md](VISION.md) is new and is the anchor.** Six commitments — beautiful,
bulletproof, effective, open-source, pedagogically sound, English→German and expandable
— each stating what it *forbids*, because that is the part that does work. It absorbs
the settled decisions that were scattered across four files, consolidates the refusals
into one arguable table, and carries the multilingual arc rescued from ROADMAP.

**It also names a contradiction rather than resolving it.** [BACKEND.md](BACKEND.md)
opens with *"the call was made: build toward accounts and a backend"*; `CLAUDE.md` says
*"Local-first, no backend."* Both are authoritative and they disagree. VISION records it
as the top open decision and rules that **local-first is the shipping behaviour until it
is settled**; BACKEND.md is marked proposal, not policy.

**Deleted, recoverable from git history:**

- **`ROADMAP.md`** — the ten Pro features assumed an AI tutor (cut on the record) and a
  mining flow (re-scoped into the meter). Its one surviving asset, the per-language
  module interface, is now VISION's multilingual section; the tokenizer note moved to
  the backlog.
- **`UX-PATHS.md`** — ten of its twelve findings had shipped. The two open notes moved
  to the backlog; the finding table is preserved below because six source comments cite
  its ids.
- **`archive/`** (6 files, 940 lines) — DESIGN-REVIEW-2026-07, PRODUCT-FOCUS,
  IMPLEMENTATION-PLAN, LEXICON-EXPANSION-TASK and the three Orbita-era briefs. Every one
  carried a banner saying it was superseded and not current. Same precedent as the July
  tidy: git history is what history is for.

**The README was wrong in almost every number** — 7,394 cards (actual 6,581), 835
exercises (actual 5,207), 291 sectors (actual 277), 369 tests (actual 650) — and still
described a left sidebar that `TopBar` replaced on 08-12, three destinations when there
are four, and four drill types when there are ten. It never mentioned the exam surface
at all. Rewritten against measured values.

#### The UX path findings (July 2026), preserved

Traced against the code, not against how we hoped it behaved. `store.ts`,
`VoiceOffer.tsx`, `tts.ts`, `BackupNudge.tsx` and `useHdVoice.ts` cite these ids.

| # | Finding | Status |
|---|---|---|
| H1 | Today's grammar row showed a stale exercise count. Stale numbers corrode trust in every other number. | ✅ fixed |
| H2 | The recap reports flips + recall but doesn't celebrate drill work distinctly. | → backlog |
| S1 | Today's "All clear" state was a dead end — the one moment a motivated learner asks for more, answered with a shrug. | ✅ fixed |
| S2 | Abandoning the guided first run mid-placement returns to the hero without acknowledging the retry. | → backlog |
| S3 | A cleared cache with no backup is unrecoverable, and nothing ever *suggested* exporting. | ✅ `BackupNudge.tsx` |
| F1 | **Space couldn't be typed in typed exercises** — the global flip handler ate it, so "habe gemacht" was untypeable. The app looked broken and blamed your fingers. | ✅ fixed |
| F2 | **The post-gap mountain** — `buildBriefing` included every due review, uncapped. "312 cards queued" is the most common reason people quit SRS apps. | ✅ `DAILY_DUE_CAP` 60, oldest-first, honestly framed |
| F3 | Wrong-answer tone was uniform; the 5th consecutive miss behaved like the 1st. | ✅ circuit breaker |
| F4 | The HD voice hid behind a Settings toggle; frustrated ears met robo-TTS and never learned better existed. | ✅ offered in context at the failing tap |
| F5 | No session resume — and the "grades persist so it's fine" reasoning was half right: the builder makes five randomised decisions, so a rebuild is a *different* queue. | ✅ the queue is stored and rehydrated |

---

### Shipped 2026-08-12 — the typing race, and a passage nobody could type

`#/games` is the fourth destination, and **Tipprennen** is the first thing in it:
three sentences drawn from the learner's own cards, two rivals running at a fixed
pace, and a track drawn in characters.

**The number is not a measurement, and the screen says so.** Typing speed is
tested in none of the six papers — Schreiben is handwritten — so the WPM figure
carries its disclaimer on the finish screen itself rather than in a help page
nobody opens. It is also kept out of `strands`, so it can never reach the
readiness read: this is the same rule the exam results screen already follows when
it refuses to pass a self-assessment off as a machine's judgement.

What *is* real is what you have to type to move it. The reducer is strict about
the two things German actually punishes and a multiple-choice drill cannot reach:

- **capitalisation.** `haus` never becomes `Haus`, and the cursor does not move
  past the capital, so the habit forms on the one screen where it is unavoidable.
- **umlauts and ß.** Refusing `ae` outright makes the first race miserable on a US
  keyboard; accepting it silently makes the feature pointless, since avoiding
  umlauts is the exact habit it exists to break. So a digraph is accepted, counted,
  and named at the finish — *7× you typed an umlaut as ae/oe/ue; in the exam each
  of those is a spelling error* — and it is worth the one character it stands for,
  so substituting cannot inflate the speed it is meant to expose.

The reducer also refuses to advance on a wrong key, which is why the passage is
rendered character by character with the caret drawn in rather than as an input
box: a race must not be finishable with a scrambled sentence.

**Two bugs found by playing it, both invisible to the type system:**

- **The first passage could not be typed.** It contained *langweilig – lass*, with
  an en dash, and no keyboard has that key. 48 corpus sentences carry German
  quotation marks, 23 an en dash, and a handful a no-break space that looks
  exactly like a space. Those are normalised to their ASCII equivalents; `é`, `₂`,
  `ō` and `Å` have no equivalent and those sentences are simply not raced. Pinned
  by a test that walks every character of 60 seeds at all six levels.
- **The game did nothing on a phone.** A `window` keydown listener is perfect on a
  laptop and unplayable on a phone: with nothing focusable on screen the on-screen
  keyboard never opens, so the race starts, the rivals drive off, and the learner
  cannot type. Input now arrives through a real, visually hidden `<input>`, which
  covers desktop and touch through one code path — with `autoCapitalize="none"`
  and `autoCorrect="off"`, because iOS would otherwise autocapitalise German and
  the race would mark the learner wrong for what the phone did.

A third was found the same way: a scripted run recorded **305 WPM**, and the next
race opened with rivals at 244 and 351 — permanently, because the record only ever
rises and there is no way to clear it. The pacer *basis* is now clamped to 120: a
personal best stays whatever it honestly was, and it can no longer wreck the race
it feeds.

33 tests on the logic, including the digraph allowance, case sensitivity, the
refusal to advance, the pacer ceiling, and a race built and typed to completion
from the shipped corpus at every level.

### Shipped 2026-08-12 — the sidebar becomes a bar, and the drawer stops existing

A 240px rail (64px collapsed) carried three destinations, Start session and the
profile. Three destinations do not need a column: on a 1280px laptop the rail was
19% of the width, and the content it pushed is already `max-w-[1280px] mx-auto`,
so on a wide display the rail cost nothing and on a laptop it cost a fifth of the
screen. `TopBar.tsx` spends 55px of the axis there is more of.

- **The mobile drawer went entirely.** The sidebar doubled as one, which meant a
  focus trap, an Escape handler, `role="dialog"` applied conditionally, and an
  `inert` dance to keep seven controls out of the tab order while the panel stayed
  mounted so it could still slide. None of that has to be correct any more,
  because none of it exists. Destinations were already in `BottomNav` under the
  thumb; the profile is now on the bar at every width, which is all the drawer was
  still for. Tabbable controls before `#main` on a phone: **7 → 3**.
- **`lexi.sidebar.collapsed.v1` is dead**, along with `mobileOpen`, `collapsed`,
  the collapse chevron and the hamburger.
- **Start session stays out of `NAV`** and sits to the right of the destinations.
  It is an action, not a place — the same distinction the bottom bar learned when
  it stopped being a fifth item raised out of the row.

Chosen over an icon-only rail and a bottom bar at all widths, on the grounds that
Games is arriving as a fourth destination: four labels fit a bar comfortably,
where a rail would still be a column and an icon rail would make four unlabelled
glyphs carry the whole information architecture.

### Shipped 2026-08-12 — 5,207 grammar exercises, and six ways a generator gets German wrong

The bank was 887 exercises across 136 points — about six a point, which is one
sitting before a point is spent. Ten times that is not an authoring job at any
quality bar worth having, so `corpus:genex` does for exercises what
`authoring/verify.ts` did for vocabulary: derive candidates from facts the corpus
already carries, and refuse what cannot be proved.

**887 → 5,207 (4,320 generated) across 35 derivable points.** The other 101 points
are untouched. *Konzessivsätze: obwohl* is not a fact, and neither is *Partizip
Präsens als Adjektiv*; the summary prints how many points it could not help rather
than filling them with something shaped like an exercise.

**The first run was wrong in six places, and the check is the story.** A generator
bug is not one bad exercise, it is four hundred:

- possessives came out **meinm / deinm** — `/^eine?/` ate the -e- of *einem*, and
  the -e of *eine*, so feminine nominative was `mein` too
- the du-imperative of *vergessen* was **vergis**: a sibilant stem takes only -t
  in du, so the ending to remove is one letter and not two
- it generated **fähr!** — e→i keeps the change (*gib!*), a→ä reverts (*fahr!*)
- modals had imperatives at all, which they do not
- *Verben mit Vokalwechsel* filled with **mieten, bedeuten, regnen**: the test
  compared whole forms, so the epenthetic -e- read as a vowel change. It now asks
  whether the er-form still starts with its own stem
- the passive was generated for intransitives — **du wirst weggezogen**, *sie wird
  geleuchtet*. `aux === 'haben'` was the nearest available proxy for transitivity
  and is not good enough, so that generator draws from a read list instead

**Two generators produced grammatically flawless nonsense.** Pairing corpus words
at random gave *das verheiratete Glas*, *ein lila Detail*, *unter die Rede*. A
learner cannot tell a drill frame from a claim about German, so adjective
declension and the Wechselpräpositionen draw their nouns and adjectives from
curated lists — the endings are still derived, only the pairing is read. `teuer`,
`dunkel` and `hoch` are deliberately absent: they elide or change stem, and
appending an ending to them produces a wrong form.

**`gen: true` earns its keep immediately.** A scoped drill ("practise this point")
would otherwise have become ~96% machine drill, since 150 generated items now sit
beside six authored ones. Authored exercises are spent first, because a generated
item can only state that an answer is right where an authored one was written to
say why.

The cap is 150 a point and the supply is far larger — B1 *Genitiv* had 2,069
candidates and took 150. That is deliberate: exercises are scheduled individually,
so a large point costs nothing until something walks it end to end, and the scoped
drill is that something. Raising the cap is a one-line change if the bank ever
needs to be bigger; it was **declined** on 2026-08-12 rather than left unnoticed.

Seven tests pin the generated bank, including a list of the exact forms the first
run got wrong. One of them found a duplicate that was already there: A1 *Perfekt*
asks "Sie ___ nach Hause gegangen." twice, authored, with two different option
sets. It cannot be spliced out — exercise ids are `gex:<level>:<title>:<index>`
and every learner's schedule is keyed on the index — so it is a ratchet at 1 until
somebody edits it in place.

### Shipped 2026-08-12 — Goethe C2, and the exam room stops assuming it is telc

The last two papers, and with them A1–C2 complete: **Goethe C1** (40 items plus
the five-point register task) and **Goethe C2 · GDS** (40 items, modular).

- **C1 is the odd one out and that is the point.** B1, B2 and C2 are modular or
  half-gated; C1 is one exam, 100 points, 60 to pass, with no floor on any single
  part. A candidate arriving from B2 expects four gates and finds none, so the
  briefing leads with it.
- **C1's Schreiben Aufgabe 2 is objectively scored** — rewrite a note as a formal
  letter, ten gaps, five points — and could not live in the self-assessed writing
  slot without being wiped by it. It scores in `language` and `subtestLabels`
  renames the row, because "Sprachbausteine" is telc's word and C1 has none.
- **Two C1 adaptations, stated in the rubric.** Lesen Aufgabe 1 and Hören Aufgabe 1
  are open production in the real paper. Lexi cannot mark free text honestly — the
  same ruling that governs the letter and the oral — so both become closed tasks
  over the same stimulus. What is lost is spelling and recall; what is tested is
  unchanged.
- **C2 is where the reading stops asking what a text says.** Every wrong option in
  Lesen Teil 1 is something the author does say, in a voice that is not their own,
  and the Hören items turn on a single qualifier — *überwiegend*, *erstmals*,
  *zunächst*. That is authored into the distractors, not asserted in a rubric.

**The exam room had been printing telc's arithmetic over everybody's paper**, and
adding schemes that genuinely disagree is what exposed it. Fixed at the source —
the halves, the total, the line on every bar, the sentence under the grade, the
oral's format and the history chips now all come from the paper:

- A blank Goethe sheet came back **bestanden**. A1 and C1 have no floor on either
  half, so `passed` was `written >= 0 && oral >= 0`, printed beside a grade of
  *nicht bestanden*. `pass.total` is now part of the rule and not optional.
- The two halves showed a green **bestanden** against 0 / 75 for the same reason.
  A half with no floor of its own now reports *zählt zur Gesamtpunktzahl* and
  draws no threshold line — a marker at zero reads as a threshold of zero.
- The letter and the oral were **clamped** to the paper's maximum rather than
  scaled: a B/B/B letter was full marks on a 25-point scheme, and a perfect A1
  oral scored 75 into a slot worth 25.
- Part points were rounded before being summed, so four parts of 6.25 became 6.3
  apiece and a perfect A2 sheet totalled **100.4 out of 100**.
- The pre-exam summary guessed the oral's format from `level === 'A1'` and told a
  C2 candidate they would be sitting with a partner. C2's oral is with the
  examiner; `oralFormat` now travels with the paper.

**Three conjugation and matcher bugs, all found by something refusing rather than
by inspection** — the authoring gate rejecting cards, and the coverage ratchet
failing CI:

- `canConjugate` gates *drilling*, and the matcher was using it to gate *reading*.
  A strong verb outside the irregular table contributed **no indexed forms at
  all**, so `hängt`, `klingt` and `schafft` resolved to nothing while `hängen`,
  `klingen` and `schaffen` sat in the lexicon. `recognitionPraesens` indexes the
  present for any verb; the Präteritum and Partizip stay out, because those are
  the forms a guess gets wrong.
- **Participles were never indexed in their attributive forms.** `geehrt` was
  known and `geehrte` was not, which made *Sehr geehrte Damen und Herren* an
  unknown word in all five papers and the single most frequent gap in the corpus.
  Guarded against participles that are adjective cards in their own right
  (*geeignet*, *bekannt*) — without the guard the reader probe drops on adjectives,
  which is how the guard turned out to be needed.
- **Twenty-eight verbs generated impossible participles and were marked reliable.**
  `über`, `unter`, `um`, `durch`, `wieder` were kept out of the separable list so
  nothing would guess — but the *regular* generator then ran on the full
  infinitive and produced `geübersetzt`, `geunterstützt`, `gewiederholt`,
  `geüberzeugt`. No reading of German produces those. Where the remainder is not
  itself a verb (*überraschen*, *unterstützen*, *übernachten*) the inseparable
  reading is the only one available and now applies; where it is a verb
  (übersetzen/setzen, umstellen/stellen) the verb is unreliable rather than wrong.
- The **verifier judged examples against a lexicon of one**, so `einteilen` never
  split to *teilen … ein* and a correct example was rejected. It now builds over
  the shipped corpus plus the draft.

`fix-authored` gained a plural row — same optimistic-concurrency guard as the
other two, plus a mandatory `src`, because *die Worte* and *die Wörter* are not
the same word.

**Coverage is measured per paper, not pooled.** A single figure is dragged around
by whichever paper is newest and largest — B2 alone took it from 96.0% to 93.9%,
which reads as the corpus getting worse when nothing about the other papers
changed. The floors also legitimately differ by level: Goethe publishes a closed
Wortliste up to B1, and above B1 vocabulary is open by design, so holding a C2
paper to A1's floor would mean authoring compounds nobody should study as cards.
Measured: B1 96.3% · A1 98.6% · A2 96.1% · B2 92.3% · C1 90.0% · C2 90.4%, with
118 cards authored through the machine gate along the way (6,463 → 6,581).

### Shipped 2026-08-11 — Goethe A2, and a ratchet that was measuring the wrong thing

The third paper. **Goethe-Zertifikat A2**: 40 scored items — four reading parts
(newspaper text, a store directory, an email, six people against six adverts with
one `x`) and four listening parts, two heard once and two heard twice — plus the
SMS-and-email writing and the paired oral.

- **A2's pass rule is neither A1's nor B1's**, which is the third confirmation that
  the `Scheme` belongs to the paper: four parts of 25 and 60/100 overall, but with
  **two floors** — 45 of 75 across the written parts and 15 of 25 on the oral. A1
  has no oral floor; telc B1 wants 60% of each half. A2 sits between them.
- **Two more model generalisations**, both from the paper rather than from
  speculation. `MatchPart` gained optional audio and a `once` flag, because A2's
  Hören Teil 2 is the same match-to-options task as telc B1's Leseverstehen Teil 1
  but heard, unrepeated, and with each option spendable once. And `TfPart` gained
  `labels`, because Goethe A2 prints **Ja/Nein** where telc prints richtig/falsch —
  a small infidelity, and the kind that makes a practice paper feel like a
  different exam.
- **One adaptation, stated rather than hidden.** Hören Teil 2 matches what you hear
  to *pictures*. Lexi has none, so the nine options are phrases. The task — hold
  five slots open through a single unrepeated conversation, spend each option once
  — is unchanged, and the rubric says so.
- The store directory started as a per-question `stimulus` and is now a `passage`.
  One text serving five questions is a shared stimulus; attaching it to question 6
  would have repeated it five times and said something untrue about the task.

**The speaking-vocabulary ratchet was measuring the wrong thing, and adding a paper
proved it.** It capped the *total* unresolved words across all papers at 70; A2
pushed it to 74 and failed a bar its own material had not breached. A total falls
to the newest paper. It is now **per paper**, each with its own measured ceiling,
so a new paper is held to its own standard and cannot be dragged over the line by
its predecessors — nor drag them. Six more cards authored against the A2 list
first: `weiterempfehlen`, `bezahlbar`, `das Prinzip`, `der Hort`, `die Absprache`,
`das Parfüm`. 6,457 → 6,463.

### Shipped 2026-08-11 — every word in our own papers, and a conjugator bug 37 verbs wide

"Make sure every word across the practice exams is in the corpus" is only
enforceable if the set of exams is bounded. The published ones are not — and above
B1 no board publishes a word list, because vocabulary there is open by design. The
papers **we author** are bounded, and they are what a learner actually sits here.
So `npm run corpus:papervocab` walks every German string in every Lexi paper and
reports what the corpus cannot teach, and `paper-vocab.test.ts` holds the line in
CI. **92.9% → 96.0% covered.**

Most of the gap was not missing vocabulary. Four matcher defects were:

- **Compounds.** German builds nouns by concatenation and the set is infinite —
  *Deutschkurs*, *Gruppenticket*, *Besprechungsraum*. A compound now resolves to
  its **head**, but only when every element is itself known: *Bohrmaschine* is not
  readable from *Maschine*, so it stays a gap. Listing compounds as cards would be
  the wrong answer anyway — a learner who knows *Deutsch* and *Kurs* already has
  *Deutschkurs*, and teaching it separately spends a review on nothing.
- **Separable verbs written as one word.** Every Nebensatz does this — *"…, wer
  mitkommt"*, *"…, wenn der Zug ankommt"* — and the index only ever held the split
  form, so most subordinate clauses in any real text resolved to nothing.
- **Suppletive comparison.** `besser` and `besten` cannot be reached from `gut` by
  stripping an ending. Six adjectives, listed.
- **The tokeniser could not read `Café`.** A character class of the umlauts split
  it into `Caf` and a stray `é`. `\p{L}` is the actual rule.

**And a real bug in the conjugator, found because the authoring gate refused a
card.** `stimmen` was rejected for an example containing *"Das stimmt"* — the
verifier proves an example contains its headword, and it could not find one. The
cause: `needsE` inserts the epenthetic *-e-* after a stem-final m/n preceded by a
consonant (*atmen → du atmest*), and did not exclude a **geminate**. So `stimmen`
conjugated to *stimmest / stimmet* — which are the Konjunktiv I forms — and every
regular `-mm-`/`-nn-` verb lost its entire present tense. **37 cards.** The common
ones hid it by being in the irregular table: *kommen*, *nennen* and *schwimmen*
were all correct, which is why the reader probe never caught it.

32 more cards authored through the verified path for the words that were genuinely
missing — `das Blatt`, `genug`, `der Gutschein`, `das Café`, `das Projekt`,
`der Zustand`, `die Lust`. 6,425 → 6,457.

### Shipped 2026-08-11 — 52 more grammar exercises, and a tool that only appends

**835 → 887 exercises** across 13 points, weighted to where the bank was thinnest:
five B2 points that are genuinely new rather than B1 re-treads (Zustandspassiv,
the position of *nicht*, adversative connectors, da-compounds, adjectives with a
fixed preposition), two C1, one C2, and the four most-tested points at A1/A2/B1.

- **`npm run corpus:gex` — a tool that does one job.** `grammar-supplement.ts`
  could already deepen a point through its `upgrade` flag, but that flag also
  overwrites the point's `summary`, `rule` and `sections`, so adding four
  questions meant restating the whole teaching text and any slip in the
  restatement silently rewrote what the learner reads. This appends exercises and
  touches nothing else.
- **Append-only is a correctness requirement here, not a style.**
  `lib/grammar.ts` mints exercise ids as `gex:<level>:<pointIndex>:<exerciseIndex>`
  — positions, not names — and every learner's FSRS schedule is keyed on them.
  Inserting anywhere but the end re-points every later schedule at a different
  question, silently. The tool only ever concatenates.
- **The batch is validated before it lands**: four-option kinds only, no duplicate
  options, an answer index inside the options, an explanation on every item, and —
  the commonest authoring slip — a `choose` prompt is rejected if it has no gap
  marker, because that reads as a complete sentence with an inexplicable set of
  choices underneath it.

Every one of these is a `choose` or `mc` item, which means they also flow straight
into the generated quiz engine: the grammar quiz now draws on 887 items rather
than 835, at every level.

### Shipped 2026-08-11 — Goethe A1, and the engine stopped being telc-shaped

A second paper, and the one that proved the exam engine was less general than it
claimed. **Goethe-Zertifikat A1 · Start Deutsch 1**: 30 objectively scored items
across Hören and Lesen, the short written message, and the three-part group oral —
authored from the published Modellsatz's structure, with none of its text.

**What the second paper broke, and how it was fixed rather than special-cased:**

- **`McPart` and `TfPart` had their stimulus baked in.** telc B1 is
  multiple-choice over an *article* and true/false over *audio*; Start Deutsch 1 is
  multiple-choice over a *dialogue* and true/false over a *sign*. Same two item
  shapes, four different stimuli. Both parts now carry an optional `audio` block, an
  optional read stimulus, and — for A1's Lesen Teil 2, which shows a pair of adverts
  per question — an optional per-question stimulus. The playback transport moved out
  into a shared `AudioBar`, since it belongs to neither item shape.
- **The mark scheme was a module constant.** Goethe A1 scales four skills of 25 to
  100, passes at 60, and — unlike telc B1 — sets **no separate floor on the oral**,
  so a strong written half genuinely can carry a weak spoken one. That rule now
  travels with the paper as a `Scheme`; `TELC_B1` stays the default so every
  existing call site reads unchanged.
- **`Model.band` was `'A2' | 'B1' | 'B2'`.** An A1 paper ladders A1/A2/B1. Widened
  to `CEFR`, and the speaking view now opens on the *middle* rung rather than on a
  hard-coded 'B1' that rendered an empty card.
- **Two hard-coded telc facts were being asserted on a Goethe paper**: the item
  counter said "0/60" on a 30-item paper, and the schedule promised "paarweise, 20
  Minuten Vorbereitung" for an exam that is a group with no preparation time. Both
  now come from the paper.

The structural test suite runs over **both** papers with `describe.each`: consecutive
item numbering, every key naming an option that exists, every item explained, every
part carrying something to read or hear, a perfect sheet scoring exactly the
objective maximum, and three graded models on every speaking prompt. 545 tests.

### Shipped 2026-08-11 — the authoring gate is now a machine, and 52 A1 cards went through it

Corpus growth was human-gated: *"needs a network- and LLM-enabled maintainer
machine plus human spot-checks of gender/plural/level — not an autonomous bulk
commit."* That rule was protecting something real. A generated card is a
plausible-looking sentence with a **gender** attached, and a wrong gender is worse
than a missing card, because it is taught, drilled and remembered.

So it is replaced rather than removed. The insight is that authoring a card is two
jobs wearing one name:

- **Facts** — gender, plural, part of speech, IPA — are *never generated*. They are
  read from de.wiktionary and copied, and a disagreement with the candidate is a
  hard reject.
- **Prose** — the gloss and the example — is written, then checked mechanically.
  The example must contain a real inflection of the headword, proved with the app's
  own matcher. A substring test would pass *"Meine Tochter möchte gern reiten
  lernen"* for `das Pferd`, which is how ~71 such cards shipped in the first place.

`scripts/authoring/verify.ts` + `npm run authoring:new`. Third member of the family
after fill-only `apply-authored.ts` and expect-guarded `fix-authored.ts`.

**52 A1 cards shipped through it** — `der Euro`, `das Ticket`, `der Familienname`,
`der Geburtsort`, `der Kilometer`, `das Prozent`, `der Kugelschreiber` and the rest
of the Goethe A1 syllabus that the corpus lacked. 6,373 → 6,425 cards.

**The gate caught three real defects, two of them mine:**

1. **A transient fetch failure was cached as "no entry"**, rejecting 40 perfectly
   good candidates for words that plainly exist (`Fahrer`, `Westen`, `Text`). The
   API saying *missingtitle* is a durable fact and is cached; a network error is
   not and now retries. A cache that remembers failures is worse than no cache.
2. **Reading only the first `Genus=` on a page** rejected `das Schild`, `das Alter`
   and `der Teil` as contradicting the dictionary. German has real gender pairs —
   `der Schild` is a shield, `das Schild` is a sign — so the parser now collects
   *every* attested gender, and refuses to guess when a page attests more than one.
   That refusal is the good part: the batch had to state those genders explicitly,
   which turns the dictionary from a source into a witness.
3. **Umlauts in an English translation** were read as German prose, rejecting
   *"Good afternoon, Mr Müller!"*. Capitalised words are names.

What remains un-machine-checkable is whether a sentence is *good* German, and that
is not pretended away — `--report` prints every verified card for reading. But
nothing now ships on anyone's say-so about a gender, which is what the human gate
actually existed to catch.

### Shipped 2026-08-11 — Tests: a quiz engine at every level, and a path to a pass

The exam surface shipped as one authored telc B1 paper, which shaped the whole
room around a 150-minute commitment at a single level. Two things were wrong with
that: a learner with twenty minutes could not use it at all, and A1, A2, B2, C1 and
C2 got an empty shelf and an apology.

- **`lib/quiz.ts` — five generated test kinds**, built from the corpus and the
  grammar bank rather than authored: German→English, English→German, der/die/das,
  a cloze made by blanking a headword in its own example sentence, and the
  multiple-choice half of the grammar bank. **Every level is testable today.** An
  authored paper is now the deep end rather than the only end.
- **Deterministic from a seed.** "Dieselben Fragen" replays the *same* twelve
  questions, which is what makes a second run a measurement rather than a
  different, possibly easier, quiz. It is also what lets the tests assert real
  behaviour instead of "it returned five things".
- **The quiz is a loop, the paper is a sheet**, and the difference is deliberate.
  A paper shows every item and marks nothing until you hand in, because that is
  the skill being rehearsed. A quiz answers immediately and moves on. Blurring them
  would give you a paper that spoils itself and a quiz that makes you wait.
- **`lib/readiness.ts` — the path.** Six strands (Wortschatz, Grammatik,
  Leseverstehen, Hörverstehen, Schreiben, Sprechen), a ranked list of what to do
  next, and an optional exam date. Each action carries its reason and is a link:
  a weak oral goes to the scripts, a weak Sprachbausteine to the context quiz, a
  repeated blind spot to that grammar concept.
- **Preparation and performance are two numbers and are never averaged.**
  Preparation is what FSRS knows about the level's material; performance is what a
  sitting measured. Blending them would let a learner with 90% preparation and no
  measured listening believe they were ready. **An unmeasured strand renders as a
  dash, not a zero** — "nobody has checked" and "you are bad at this" are different
  facts, and only one of them is true before you sit anything.
- The room now defaults to the learner's own level rather than to B1, remembers
  the target, and reports quiz scores against the same 60% both telc and Goethe
  pass at rather than inventing a friendlier line.

**One bug worth recording:** the readiness memo keyed only on its props, so it kept
its first-paint answer — and first paint happens before IndexedDB has hydrated,
which rendered a fully-studied learner at 0%. The store version has to be a
dependency, not just a subscription. That is the pattern the other views already
follow; this one had to relearn it.

### Shipped 2026-08-11 — 599 duplicate cards retired, and the matcher got better for free

**7,394 → 6,795 cards.** 516 groups where the same word existed two or three times
over, agreeing on gender, part of speech and gloss — `die Mutter` at A1 in *Family*
and again at B1 in *Family relationships*, each with its own FSRS schedule, so the
learner met and re-learned it.

- **Only the byte-identical class was merged**, which is BACKLOG Now #3's own
  instruction: *triage by group, never in bulk*. Of the 874 duplicate terms, 516
  agreed on everything, and the remaining **358 are written to `dupe-review.tsv`
  unmerged**, one line per group with every copy's level, sector and gloss. A gloss
  heuristic would have destroyed real homographs: `der Zug` is *train* **and** *move
  (in a game)*, `der Kurs` is *course* **and** *share price*, `der Satz` is
  *sentence* **and** *set of reps*. Most of the rest are en-GB against en-US —
  "theatre"/"theater", "colourful"/"colorful" — which is a different job again.
- **A merge never loses content.** The keeper absorbs whatever the retired copies
  had and it lacked: definition, German definition, IPA, plural, synonyms, and
  examples unioned to a cap of six.
- **The keeper is chosen by level, but not always by sector.** Keeping the lowest
  copy is right — it is the one an early learner can reach — but its sector comes
  along for the ride, and `putzen` would have kept A1/*Miscellaneous* over
  A2/*Home*. 53 keepers were rescued out of a catch-all sector; the other 438
  sector disagreements are flagged in `dupe-rulings.tsv` for `corpus:resector`
  rather than guessed at (`die Handschuhe` is A2/*Skiing and snowboarding* and
  B1/*Clothing*, and picking between two real sectors is a judgement call).
- **Six sectors emptied entirely** and were dropped — they existed only as copies
  of cards filed elsewhere.
- 599 `ID_MAP` entries plus 3 re-pointed; `sectors.json` counts and level lists
  refreshed; `provenance.json` re-pointed and de-duplicated.

**The unplanned win: the matcher got materially better.** `corpus:validate`'s reader
probe, unchanged, went **verb 0.75 → 0.83, plural 0.84 → 0.94, adjective 0.84 →
0.87**. Duplicates were shadowing each other in the matcher's first-wins index, so a
token resolved to whichever copy happened to come first — and that copy might be the
one with no plural recorded, or the one whose examples were thinner. Removing them
did not change a line of `matcher.ts`. It is also, precisely, the mechanism that made
the A1 probe lie two entries below.

---

### Shipped 2026-08-11 — the meter was counting "etwas" against the learner

Measured over the new B1 paper: **7.8% of content tokens** were failing to resolve
for reasons with nothing to do with vocabulary. Coverage of the paper against the
whole corpus: **83.6% → 87.6%**. This matters because it lands on Now #2, whose
entire competitive claim is that its number is honest.

- **`FUNCTION_WORDS` gained the closed class it was missing** — indefinite pronouns
  (*etwas, alles, nichts, jemand*), quantifiers (*jeder, andere, einige, mehr,
  viele*), demonstratives, and the inflected possessives. `ihre` was in the set from
  the start and `ihren`/`ihrem`/`ihrer` were not, so one word counted as known in one
  case and unknown in three.
- **Spelled-out cardinals join ordinals as neutral.** German writes them as one
  word, so the set is infinite and no corpus can list it; knowing *achtzig* is
  arithmetic, not vocabulary.
- **Three inflections that were silently dropped now resolve**: the feminine
  `-in`/`-innen` (exam texts use paired forms constantly — "acht Schülerinnen und
  fünf Schüler"), the genitive singular (*des Kurses, des Vaters, des Hauses*), and
  the adverbial `-s` on time nouns (*montags, samstags, nachmittags*).

**Two of my own mistakes are pinned as tests**, because both are the wrong-answer
class this file already warns about for verb homographs — worse than a miss, since a
miss is visible and a wrong lemma is not:

1. The genitive rule first claimed `festes` — the adjective in *"ein festes
   Programm"* — for the noun `das Fest`. Reordering it after adjective de-inflection
   was not enough, because the corpus has no `fest` adjective card for that rule to
   find. It is now gated on capitalisation, which is the signal German actually
   gives; the adverbial `-s` gets its own lowercase door, scoped to time nouns.
2. The `-in` derivation ran inside the base-form loop, where first-wins let it steal
   `die Freundin` and `die Ärztin` **from themselves** — 111 of those forms are real
   cards — and take `Freundinnen` off that card's own plural. `corpus:validate`
   caught it as a plural regression, 168/200 → 165/200. It derives last now, after
   every real form is indexed.

---

### Shipped 2026-08-11 — the Goethe A1 relevel, and a finding withdrawn

**162 words the Start Deutsch 1 syllabus examines now have an A1 card.** A1 word
cards 964 → 1,126; on an 82-word probe of the A1 exam's core lexicon, 85% → 91%.

- **The authority is Goethe's.** `scripts/corpus/data/goethe-a1-wordlist.txt` is the
  published Goethe-Zertifikat A1 / Start Deutsch 1 Wortliste — 657 lemmas, extracted
  from the official PDF **by column position** (headwords sit in their own column at
  x=375.8, examples at x=386.1), which is why it is a faithful list of *entries*
  rather than a scrape of every word on the page. Three heuristic parses were tried
  and thrown away first; the count landing on 657 against Goethe's stated "circa 650"
  is what says the fourth is right. Lemmas only — the example sentences are Goethe's
  copyrighted expression and are deliberately not reproduced.
- **A part-of-speech guard, found by reviewing the 34 largest jumps by hand.**
  Article-stripped matching let Goethe's noun `der Dank` find Lexi's *preposition*
  `dank`, `das Lokal` find the adjective `lokal`, the verb `reisen` find the
  nominalisation `das Reisen`, and the interjection `Achtung!` find the abstract noun
  `die Achtung` ("respect"). Four genuinely B1+ words would have been promoted on the
  authority of a homograph. Goethe prints the article for nouns and omits it
  otherwise, so the list itself carries the signal to catch all four.
- **A relevel is a schedule migration, and three files hold a card id.** Word ids
  embed the level (`voc:B1:der Tisch`), so this ships 162 new `ID_MAP` entries plus
  **nine existing ones re-pointed** — they aimed at ids this pass moved
  (`voc:A2:Oben` → `voc:A2:oben` → `voc:A1:oben`), and a broken chain silently resets
  a learner's schedule rather than erroring. `vocab.json`, `provenance.json` (37 rows)
  and the id map are all migrated by the script; `cards.json`/`detail.json` follow via
  `corpus:split`. `store-idmap.test.ts` and `provenance.test.ts` both caught this
  before it shipped, which is the entire argument for having them.
- **Nothing was demoted.** Lexi holding a word at A1 that Goethe omits is not an
  error, and pushing it up would take it from the learner who needs it most.

#### The finding that produced this was wrong, and the correction matters more

The pass was commissioned off a measurement that said *"an A1-placed learner reaches
34 of 82 core A1 words — 41%; one of thirteen in Wohnen"*. **That was an artefact.**
The probe looked each word up in a `Map` built by iterating the corpus, so for any
term on more than one card it kept whichever copy came last and reported *that*
card's level. 874 terms sit on more than one card: `der Tisch` is at A1 in *Home* and
at B1 in *Furniture*, `der Zug` at A1 in *Town & travel* and B1 in *Games*. Every
alarming row was a duplicate, not a gate. Measured properly — does an A1 card exist —
the real figure was 85%.

The relevel is still right and still shipped: all 162 promotions are words with **no**
A1 card at all. But it is a 6-point improvement, not the 50-point one that was
claimed, and what the probe actually rediscovered is the duplicate problem already
ranked as Now #3. Recorded at length in BACKLOG.md under "a withdrawn finding, kept
because the mistake is the lesson" — the top of that file already says *treat any
check that fires on thousands of rows as a bug in the check*, and this is what it
looks like to ignore your own rule.

**Also fixed:** `BlockClock` persisted the exam clock from inside a `setState`
updater, so the store emitted mid-render and React warned that `Exam` was being
updated while `BlockClock` rendered. The tick now lives in the interval callback; a
state updater has to be pure.

---

### Shipped 2026-08-11 — telc Deutsch B1: a real paper, and three answers to every question

Backlog item #43 has said the same thing for months: *"Goethe B1 is the most-taken
certificate in the category. The app knows his level, pace and weak modes and never
says 'your weakest area **for B1** is Kasus.'"* Exam conditions shipped; the
alignment did not. This is the alignment, and the paper it aligns to.

- **`#/exam` — a full telc Deutsch B1 sitting.** 60 objectively scored items across
  the five real Teile, a letter, and the paired oral. Two modes: *Übungsmodus*
  checks a Teil at a time and explains every key; *Prüfungsmodus* gives no feedback
  until you hand in, and the 90-minute block locks when it expires.
- **The format is telc's, taken from telc's own published Übungstest** — item
  ranges (1–20 · 21–40 · 41–60), options per gap, points per item (5 · 5 · 2,5 ·
  1,5 · 1,5 · 5 · 2,5 · 5), what is heard once and what is heard twice, the four
  criteria of the oral with their A/B/C/D point tables, and the 60%-of-each-half
  pass rule. **Every text is written for Lexi.** No telc passage, advert, cloze or
  item is reproduced — a licence question, and also the pedagogically better answer,
  since a learner who has memorised Übungstest 1 has learned Übungstest 1.
- **Three model answers to every speaking prompt, at A2, B1 and B2.** The feature
  the whole thing was built around. A single model answer hides the two facts that
  decide the mark: that a short, correct, complete answer *passes* (criterion 2 is
  Aufgabenbewältigung, not eloquence), and that the distance from pass to good mark
  is a small learnable set of moves — a reason, a connector, a question back — not a
  bigger vocabulary. So the ladder is visible and you can step down it under
  pressure instead of off it. 8 Kontaktaufnahme prompts, 3 Teil-2 topics with both
  partners' info sheets, 3 Teil-3 planning tasks with full graded dialogues, and a
  33-phrase Redemittel bank. **Reachable without starting a paper** — someone with
  the exam next week wants this at a bus stop, not behind a 90-minute reading test.
- **The two productive parts are self-assessed, and the screen says so.** Free
  composition cannot be graded honestly without a model, and a drill that marks
  correct German wrong is worse than no drill (the ruling already recorded under
  *Extended production*). So the app hands over the examiners' own grid with telc's
  published descriptors and refuses to pretend the number is a machine's judgement.
  Until both are marked, every total is labelled a **floor, not a score**.
- **The result screen leads with two numbers, never one.** telc's rule is 60% of
  *each* half independently, so a 240 with a weak oral is a fail and a screen
  headlining "240/300" would be lying by emphasis. The two hard rules on the letter
  are enforced rather than described: a D on criterion I or III zeroes it, and the
  discretionary points are unavailable to a letter already at full marks or graded
  C anywhere.
- **Listening is spoken by the device, and the limitation is stated on the card.**
  No recording can ship — licensed material, and 20 minutes of German would outweigh
  the app. Deliberately the *platform* voice rather than the HD Piper one:
  `speechSynthesis` has a real queue, so a fifteen-turn interview plays as one
  continuous track, its rate is adjustable for the slow replay, and it cannot put a
  ~25 MB download in the middle of a timed part. telc's playback count is enforced —
  Teil 1 plays **once** — because a practice run that lets you replay it has
  removed the hardest thing about the part. A watchdog polls the engine, because
  `end` is dropped by backgrounded Chrome and by iOS Safari, and a stuck "Stop"
  button during a timed listening part is the worst failure this surface has.
- **The paper is a dynamic import** — the second in the codebase after `three`.
  ~90 KB of German prose that nothing on the boot path reads, and six levels of it
  would be most of the bundle.
- **28 tests, and they pin the paper as well as the arithmetic.** Item numbering is
  1–60 with no gaps or repeats; each subtest sums to telc's maximum; every key
  names an option that exists; no advert or Sprachbausteine word is used twice;
  every cloze marker has an item and vice versa; every item has an explanation;
  every speaking prompt has exactly three bands. An authoring slip now fails CI
  instead of quietly changing what a learner's score means.
- **A tiny `Rich`** renders `**bold**` / `*italic*` in exam copy only. An
  explanation that points at a word — *bei* takes the dative, so the key is
  **mir** — is a worse explanation if it cannot mark which word it means. Two
  characters of markdown, no dependency, no `dangerouslySetInnerHTML`.

Verified in the browser at 1280 and 375, both themes: no horizontal overflow, the
verdict strips measure 5.8–13.5:1 contrast, the play limit holds, and the sheet
survives a reload mid-sitting (written through on every keystroke; the clock
persists every five seconds).

A1/A2/B2/C1/C2 render honestly as "no paper yet". They share this scoring engine
and these renderers, so adding one is authoring, not building.

---

### Shipped 2026-08-06 — das Gehirn: the lexicon as a brain

The app measured a great deal and let you *feel* almost none of it. Progress is a
treemap, a bar chart and a list — instruments that answer "how am I doing?"
precisely and answer "what have I built?" not at all. §7 of DESIGN.md named the
gap in the app's own words and marked it *not yet built*: **a number or area that
changed because the learner did something animates from its old value.**

- **A 3D brain made of your vocabulary**, at `#/brain` and as the hero on Today.
  One point of light per card, placed in the cortical region the literature
  associates with its meaning. Not a mesh with dots painted on: the brain *is* the
  point cloud, hull included.
- **Words are born in the hippocampus and migrate to the cortex.** This is the
  part that is not decoration. Complementary Learning Systems theory says a new
  memory is hippocampus-dependent and becomes neocortical through spaced
  reactivation; FSRS `stability` is a monotone estimate of exactly that, so
  `consolidation.ts` maps it (log-scaled) onto the journey from the centre
  outward. The visualisation renders the scheduler's own belief rather than
  inventing one. The result reads as coloured streams leaving a white core.
- **The atlas is rules, not a table** (`lib/brain/atlas.ts`). 291 authored sectors
  → 16 regions via ordered patterns over the *normalised* name, then the fine
  corpus group, then the angular gyrus. Total by construction; a new corpus sector
  cannot come out homeless. Guarded by `atlas.test.ts`: every sector resolves, no
  region goes unclaimed, the residual stays under 5% once the corpus's own
  `Miscellaneous` is excluded, no region holds more than a quarter of the lexicon.
- **Three defects the guard was written for, all found by printing the numbers
  rather than reading the code.** (1) The rules were first written
  `\b(?:stem|…)\b`, and the trailing boundary silently broke every plural and
  inflection in the file — "Animals" never reached the fusiform, "Communication"
  never reached Wernicke's, "Working Life" landed in the residual. (2) `ag` is both
  a real rule outcome and the fallback sentinel, so testing `out === RESIDUAL` to
  decide whether to fall back sent every legitimately abstract sector to its group
  instead. (3) `\bmigrat` cannot match inside "emigration". All three are pinned.
- **`three` is the first dynamic import in the codebase.** Reached only through
  `await import()` in `BrainScene.tsx`, so it lands in its own chunk (118KB gzip)
  and Today's first paint never waits on it. A 2D canvas renderer paints the same
  point set immediately and hands over when the chunk arrives — which also means
  the no-WebGL path is not a fallback anyone had to design, it is what shipped
  first.
- **The observatory is unconditionally dark**, in both themes. A documented
  exception to §2's hue discipline on the same grounds §8 uses to strip chrome off
  the session desk: a different room for a different activity. A bioluminescent
  field needs black to be luminous. Tokens live in `:root`, *not* `@theme` — see
  the `--heat-*` note directly above them for what happens otherwise.
- **`store.onCardEvent`** — a second, narrower channel beside the version counter.
  `subscribe()` says *something* changed, which is right for aggregates and
  useless to a consumer that must animate one card. Fired from `review()` and from
  `restoreCard()`, because a rewound review did not happen and its light has to go
  back out, for the same reason `unbumpReviewLog` exists.
- **Coming back from a session, the brain replays what changed.** The desk is a
  full-bleed early return, so nothing is mounted to see the flares while you
  study; a module-level log records them and the next brain to mount ignites them
  in sequence. §7's "Data change", finally built.
- **Reduced motion means less motion, not a lesser picture.** No idle spin, no
  breath, and the loop stops once nothing is changing — but the 3D scene still
  renders. Reading the preference as "show me less" would have been a different
  and worse thing.
- **Two rAF traps, both the defect class §7 already documents.** Substrate
  generation was deferred behind `requestAnimationFrame`, which never fires in a
  backgrounded tab, so a brain opened in one stayed black forever; it is a
  `setTimeout` now, and the first frame paints synchronously before any loop is
  scheduled. Verified with `rafTicksIn600ms: 0`, the same probe §7 was written
  from.
- **Two canvases, stacked in one grid cell.** A canvas hands out one kind of
  context for life, so the 2D renderer taking `getContext('2d')` for the first
  frame permanently poisoned the element and every later `WebGLRenderer` on it
  threw — the scene silently stayed 2D. Separate elements remove the race rather
  than trying to time it. (Stacking them with `position` would not do: an inline
  `position: relative` on the wrapper beats the `absolute inset-0` the room passes
  through `className`, which is how the room first rendered as a blank 300×150
  strip.)
- **`#/brain` is a View but not a nav destination**, like session/placement/
  profile. §8a's three destinations survive.
- **The canvas is `aria-hidden` and does not pretend otherwise.** The accessible
  surface — and the useful one — is the region rail: every number as text, with
  each association's confidence tier and citations, and a "Study this region"
  button that builds a custom target from the region's cards.
- **A detail pass, after the first version read as gauze.** Three causes, all
  separable. (1) No shading: every tissue point was lit identically, so no gyrus
  caught the light. Each point now carries a surface normal, taken by finite
  differences across the folded surface, and a signed relief value; the shader
  does a key light plus curvature darkening, which is how every neuroimaging tool
  renders a cortical surface and for the same reason. (2) No occlusion: additive
  blending has no notion of in-front-of, so the far hemisphere shone through the
  near one. (3) Isotropic noise gives round bumps; real gyri are elongated
  ridges, so the fold is now sampled through a stretched coordinate, and twelve
  *named* sulci are drawn rather than left to fbm — the eye identifies the named
  pattern, not the roughness.
- **The bright outline was a sampling artefact, not a rim light.** Sampling a
  surface uniformly by direction piles unbounded point density onto the
  silhouette, where the surface runs edge-on; additive blending turned that into
  a hard outline around every part, so the lobes read as separate bodies however
  the lighting was balanced. Scaling brightness by the cosine of the viewing
  angle is the exact compensation — it is the projected area a patch covers — and
  it disposes of back-facing points for free. Two evenings of "the rim is too
  strong" were the wrong diagnosis.
- **Density up to 130k points, generated in slices.** Each point now costs three
  surface evaluations rather than one (two are the finite differences behind its
  normal), so a single synchronous pass would block for most of a second. Slices
  of 15k are handed over as they finish and simply concatenated — the fold and
  the sulci are keyed to the seed while only the sampling stream varies, so two
  batches are two draws from the same brain. Sulcus lookup got per-sulcus
  bounding spheres, which took a slice from 261ms to 93ms.

- **A preview scrubber, behind `g` in the room.** A slider that renders the brain
  at any size of lexicon — "what does 5,000 words look like" without anybody
  having to learn 5,000 words, which is the only way to see the far end of the
  design. It substitutes the consolidation function (`simulatedConsolidation`,
  a pure function of the card id) and never reads or writes the store, so no
  amount of scrubbing can touch real progress. Ranks are stable in the id, so
  raising the fraction only ever *adds* words rather than reshuffling the sky.
  Hidden by default, and unmistakably labelled whenever it is on: a control that
  shows numbers which are not yours has to say so.
- **Sharpened, on four counts.** Antialiasing was off from when the scene was
  points only, where it bought nothing; with a mesh in it every gyral edge was
  stair-stepped, and at arm's length a staircase reads as blur rather than as
  aliasing. The point sprite was a wide halo carrying most of the energy — 7,394
  overlapping wide halos is not a constellation, it is fog — so the core is now
  the bright part and the halo a hint. The shell gained a specular term, which
  is what puts a hard edge on a gyral crown where diffuse alone gives a soft
  gradient. And `powerPreference` went to `high-performance`.

- **Words tile the cortex instead of clustering at sixteen points.** Each word
  was seated in a small gaussian around its region's MNI coordinate, so a full
  lexicon packed into sixteen dots and left the rest of the brain dark. Each
  surface region now takes the patch of cortex closer to its coordinate than to
  any other — a Voronoi partition of the shell — so a maxed-out lexicon covers
  the whole surface and the coordinates still decide which colour goes where.
  This is also the more accurate picture: Huth et al. found semantic categories
  *tiling* the cortex continuously, not clustering at peaks. Deep nuclei — the
  hippocampus, amygdala, insula, caudate — keep the gaussian, because they are
  small structures buried in the volume.
- **Cavity shading, so the grooves read as grooves.** Lighting from normals
  alone gives a sulcus and a gyral crown nearly the same value, because the
  bottom of a groove still faces roughly outward. Per-vertex concavity is now
  derived at load — the mean neighbour offset resolved along the normal, which
  is a discrete mean curvature and falls out of the walk that already computes
  normals — and the shell darkens by it. No format change, no larger download.
- **Click the brain to select a region.** A raycast against the shell, resolved
  by the same Voronoi rule that placed the words, so clicking a patch of cortex
  selects the region whose words are under the cursor. Press-and-drag still
  rotates; only a press that travels under 6px counts as a click.
- **A gesture now survives a re-render.** `onPickRegion` arrives as an inline
  arrow, so its identity changes every render; with it in the effect's
  dependency array the pointer listeners tore down and re-registered *mid
  gesture*, and the fresh closure began with no active pointer — so `pointerup`
  returned early and a click never selected anything. The callback lives in a
  ref now. `setPointerCapture` is also wrapped: it throws for a pointer the
  browser does not recognise, and an exception there aborted the whole gesture.

- **The pathways, finally drawn.** One arc per region per hemisphere, bowed
  outward from the hippocampus to the cortical seat, carrying a travelling pulse
  so the route reads as a *direction of travel*. Anatomically motivated rather
  than decorative: the hippocampal–neocortical projection is the pathway
  Complementary Learning Systems theory is about, and it is the direction a
  memory actually moves. They dim with the rest when a region is selected.
- **The far hemisphere stopped muddying the near one.** The lexicon draws with
  depth testing off so words inside the volume glow through the shell — which
  also let the *back* half's territories shine through the front, and two sets
  of colours superimposed is not a map, it is noise. The depth falloff is now
  steep enough that the far side reads as depth rather than as competition.
- **Tone-mapped instead of clipped.** Additive blending has no ceiling, so a
  dense patch of territory summed past 1.0 in every channel and went white —
  losing the colour that says which region it is. Reinhard keeps a bright region
  bright *and* coloured.
- **"A massive hole in the top" was not a hole.** The mesh is watertight — zero
  boundary edges, all 155,616 edges used by exactly two triangles. It was the
  interhemispheric fissure, a genuine canyon that 2% of the surface sits inside,
  rendered black by the new cavity shading. And because the shell is *additive*,
  black contributes nothing and the void shows straight through: a dark patch is
  not a shadow here, it is a hole. Every fragment now emits a floor, and the
  cavity darkening stops well short of black.

- **The shell is alpha-blended now, not additive — the fix the holes actually
  needed.** Under `ONE, ONE` a fragment that shades to black contributes
  nothing, so the darkest cortex became a window onto the void; the fissure read
  as a tear and every patch was a floor on how dark the surface was allowed to
  get. That is the wrong trade for an organ whose character *is* deep shadowed
  grooves. Alpha blending inverts it: dark is dark, because the fragment still
  replaces its share of what is behind it, and the silhouette is solid by
  construction. Translucency moved to the alpha channel — low face-on so the
  words read through, rising to opaque at grazing angles, which is how glass
  behaves and what makes a rim a rim. Three ordered passes: depth only, then the
  interior (words and tracts), then the shell over the top. Alpha blending is
  order-dependent, so the order is stated in `renderOrder` rather than left to
  the sort. Cavity darkening went back up now that it cannot punch through.

- **The selected region names itself on the brain.** A label anchored to the
  region's centre with a leader line, positioned from the render loop by writing
  a transform rather than through React state — it moves every frame the brain
  turns, and re-rendering the tree at 60fps to move one div is what the canvas
  exists to avoid. It dims rather than vanishing when the region rotates round
  the back, so it never blinks out mid-drag.
- **The recap says where the night's work landed.** One line under the tiles
  naming the regions this session touched, with their colours — then Today
  ignites those same neurons when you land back on it. Two views of one fact, in
  the order they happen. `peekChangedRegions` reads the change log *without*
  draining it, which is what lets both happen. Deliberately a sentence and not a
  fourth tile: the recap already has a row of numbers, and three names say more
  than another count would. This is the brain earning a place in the daily loop
  instead of being a room you visit.

- **`docs/BRAIN.md`** states precisely what the map claims and what it does not,
  including the joins worth arguing about (Work → TPJ is the loosest). The surface
  itself carries a standing, non-dismissible line: *a map of the published
  literature, not a map of your head — nobody has scanned you.*

---

### Shipped 2026-08-04 — the consolidation: four histories become one

- **Three stranded branches landed on `main`.** The July 27 work (20 commits — the
  definition programme, duplicate measurement, word families, structured rules, the
  four-grade scale, session resume, Lesen) had never been merged: `main` forked away
  from it on July 28 and the Atlas pass, the listening branch and the day-boundary fix
  were all written on top of the fork. The tell was that **both sides deleted the same
  archived Orbita and print-and-play trees, independently** — duplicated work is what a
  silent fork buys you. Merged in date order, each with typecheck + suite green.
- **What the merge caught that neither branch could see alone.** The time-budget chips
  ("3 min · 5 min · 10 min") from one branch had exactly the defect `Target.cap` from
  another branch existed to fix — slicing the id list bounds the flips, and the builder
  then weaves drills, blind spots, linked points and a remedy on top, so a chip
  promising three minutes served rather more. New `itemsForMinutes()` gives the chips
  the cap. Neither branch was wrong; they had simply never met.
- **A test broken correctly.** `store-idmap` asserts a corrected card id carries its
  schedule across and drops the old key; persistence became debounced on another
  branch, so the write no longer lands inside `hydrate()`. The behaviour is right and
  self-healing (`migrateIds` re-runs every hydrate, no-ops once the ids are gone), so
  the test outwaits the debounce rather than the API growing a `flushCards` export.
- **Conflicts resolved on the merits, not by recency.** The gender-ink retune was
  measured against a *dark* card that the Atlas inversion has since made `html.dark`'s
  job — superseded, but its durable finding survives as a comment: `--color-der` and
  `--color-a1` are the same hex in both themes, one colour carrying two meanings.
  `AnimatePresence` stayed out of the study loop. The audible example kept the human
  Tatoeba voice and regained the `aria-label` that the replaced `SpeakButton` had been
  providing.
- **BACKLOG split adopted, and reconciled.** This file's open/shipped split was the
  better shape and survived the merge; `BACKLOG.md` is now open work only, with the
  Atlas findings and the Fifty folded into it and every closed item moved here.

### Shipped 2026-08-01 — the day belongs to the learner's clock

- **`todayKey()` was the UTC calendar date.** An evening session west of Greenwich
  already belonged to tomorrow: 16:00 Tue then 18:00 Wed in Los Angeles produced keys
  08-04 and 08-06 — a one-day hole that **reset the streak after two genuinely
  consecutive days**. East of Greenwich it failed the other way and inflated it. The key
  now comes from local calendar components, with a `dayStart()` helper for
  `dueForecast`, the one place a day key meets a real timestamp.
- **The suite could not see it**, because every fake-timer test pinned 12:00Z — the one
  hour where UTC and local agree in every plausible timezone. Tests now also run at
  16:00/18:00 and 00:30/23:30 local; green under LA, New York, Berlin, Kolkata,
  Kiritimati, Midway and UTC, where before it passed under UTC alone.
- **Four things the instruments were hiding.** Vitest walked `.claude/worktrees/` and
  ran four stale branch checkouts alongside this one, reporting their failures as ours.
  The orphan-drill branch was unreachable on the only path sessions take. Undo rewound
  the card and the counters but left its review in the log, so it still fed
  `reviewedToday()`, Stats and recall. Every grade re-serialised the whole card map to
  IndexedDB — now debounced 400ms, flushed on `visibilitychange`/`pagehide`, cancelled
  on import so a restore cannot be clobbered.

### Shipped 2026-07-31 — listening, and the map that moves

- **Listening, phase 1 — the plumbing, not the skill (the Fifty #39).**
  > ⚠️ **Corrected 2026-08-05.** This entry originally claimed listening "makes the
  > number the whole app is organised around true". It does not, and the number that
  > says so is **10 of 7,389 cards — 0.14%** carrying a human recording. A learner
  > will almost certainly never meet one. What shipped is the licensing, fetching and
  > caching layer that makes real coverage *possible*; the coverage itself is unfunded
  > work, tracked as "Listening, phase 2" in the backlog. The original wording is the
  > kind of overclaim [CRITIQUE.md](CRITIQUE.md) exists to catch.

  Known has always meant "recognised in print";
  a learner with 2,300 Known words can still catch none of them spoken. `corpus:audio`
  joins the Tatoeba sentence ids already in `provenance.json` against the
  `sentences_with_audio` export and emits `public/data/audio.json` — **ids only, no
  audio bytes committed**. `lib/audio.ts` fetches a clip on first play and caches it in
  OPFS, mirroring `tts.ts`. **The licence is the interesting part:** Tatoeba's audio
  licence is *per recording*, and an empty field means the audio may not be reused — so
  the filter is an **allow-list, not a deny-list** (CC0 / CC BY / CC BY-SA / public
  domain kept; empty, unrecognised, NC and ND dropped). Too strict costs a card its
  human voice and falls back to synthesis; too loose redistributes someone's voice
  against their terms. Keyed by *card* id, not sentence id — `Word` has no provenance
  field and the app never loads the 596KB `provenance.json`.
- **The map moves because you studied (#2, #3).** Territories that changed since you
  last looked travel from the colour you last saw (`lexi.mapseen.v1`), and the Known
  headline counts up from the same baseline so the number and the map agree about what
  changed. Only tiles crossing a class boundary move. **The first version was wrong and
  a test caught it:** it animated `from { background-color: var(--was) }` on the
  transform-only-entrance reasoning, which does *not* transfer — here the colour **is**
  the data, so a stalled animation painted a 44% territory in the 23% band. It is now a
  transition: React writes the old colour, a timer writes the true one, and the
  animation only decides whether the change is gradual.
- **Two bugs found on the way.** `CountUp` had its own inline `toLocaleString('de-DE')`,
  so the Known headline still rendered "2.320" beside a `fmt()`-formatted "6,618" — the
  earlier P0 #4 fix missed it and it shipped. And classification ran on raw floats, so
  three territories all *displaying* 42% were split across two colours; it now
  classifies on the rounded percentage, so label and fill agree by construction.
- **Grammar credited for what a session taught (#7).** Two id namespaces that never met:
  `pointStats` counted only `gex:<level>:<point>:<exercise>` cards from Library drills,
  while the vocabulary→grammar loop grades the point's own `gram:<level>:<title>` card.
  The loop taught the concept and the Library denied it had happened — 0/40 started
  after forty days, on the app's most distinctive feature. `pointStats` now counts
  either; a concept met only in a session reads `· seen` rather than `—` or `0/7`
  (which would look like seven failures). Mastery stays a measure of the exercises:
  meeting is not drilling.
- **Touch targets, gated honestly (#4).** Sidebar rows, the primary *Start session* and
  the profile row get `.tap-44`; the mobile menu button goes 36→44 (pulled, so the
  header doesn't grow); the desktop collapse chevron keeps its 24px look and gains a
  44px hit area via `::before`. Gated on `any-pointer: coarse` — 44px is a *touch*
  guideline, and applying it to the desktop rail would add 10px to every row on a
  surface twelve personas already called too sparse. **Not verified that the query
  fires:** no browser viewport reports a coarse pointer, so this waits on real hardware
  alongside the "Tap the card" hint.
- **`corpus:fetch` takes one source** instead of all of them. And the dead GitHub Pages
  deploy — which always 404'd, because Pages was never switched on and production is
  Vercel — was replaced with `ci.yml` (typecheck, test, build).
- **One false positive retired (#6).** Every control on Profile *is* correctly labelled;
  the audit's check tested `aria-label || innerText || title`, and an `<input>` has no
  `innerText`, so a properly associated `<label for>` read as unnamed. Verified via
  `el.labels`. The third false positive from that audit.

### Shipped 2026-07-28 — the Atlas, the twelve personas, and the first P0s

- **The terminal retired for the Atlas.** Lexi looked like a market terminal for a year;
  it had never been *chosen* — it was the nearest available reference for "organise a
  vast information space well" from a precedent vocabulary of Salesforce dashboards and
  phone apps. Three traditions replace it, one per problem: **Aicher / HfG Ulm** for the
  system, **cartography** for the instrument, **the printed lexicon** for the desk.
  **Light is primary.** Rationale in [DESIGN.md §1](DESIGN.md).
- **The heatmap became a heat map.** It classified over a linear 0–100% ramp while real
  coverage spans ~26–45%, so ten genuinely different territories all rendered the same
  green. Five classes over the *observed* range (`makeHeatScale`), ink paired per class,
  and a legend stating the real domain.
- **PERSONAS.md** — 12 personas, 2 per CEFR level, desktop and mobile, the first round
  run against the *running app* rather than the code. Consolidates the two older persona
  docs. Produced the Fifty: 50 backlog items from a live DOM audit.
- **The P0s, and the rule that was wrong.** Route and desk entrances could strand a view
  at `opacity: 0` — DESIGN.md claimed no-fill-mode made an entrance safe, and it does
  not: **a stalled animation sits on its `from` frame**. All six entrances are now
  transform-only. The card swap was gated on `AnimatePresence` completing an exit
  (`review-structure.test.ts` now guards both). Plus `de-DE` separators in an English UI,
  and "Space to flip" shown on touch devices.
- **Every answer gets an acknowledgment (#2)**, and it says the interval the card just
  moved to rather than "well done" — the same machinery-not-magic trick as the
  grade-button previews, and the only form that survives being seen sixty times a
  session.

### Shipped 2026-07-27 — the repository tidy

- **The root is the project again.** `to_be_deleted_or_archived/` — 69 tracked
  files, 2.6 MB of superseded Orbita and Atlas application code plus a 1 MB
  replication dump — is gone. Three planning documents still referenced by open work
  moved to `docs/archive/`; git history holds the rest, which is what history is for.
  A folder named for an intention nobody acted on for months is not an archive.
- **`print-and-play/` moved to `docs/archive/print-and-play/`.** Lexi Duel was cut
  from the core loop; the PDFs and their generators are complete and worth keeping,
  but a cut side-product does not belong at the repository root.
- **BACKLOG split into BACKLOG + CHANGELOG.** The backlog had grown to 955 lines, of
  which 757 were shipped history — twenty lines of open work buried under everything
  that had already happened. `BACKLOG.md` is now open work only (197 lines);
  this file holds the history, newest first, with the reasoning intact, because the
  reasoning is what stops a decision being quietly undone. Sections were also
  re-sorted: they had drifted into three different orderings.
- **Authoring batches: audit trail kept, regenerable output dropped.** 60 empty
  batch files and the generated `inputs/` tree were removed and gitignored — both
  are one command away (`corpus:definitions --write`, `make-input.ts`). What stays
  is the 18 *authored* batches, which are the record of what changed in the corpus
  and why.
- **Docs brought level with the app.** The README still described a four-destination
  IA that became three, and claimed progress lived in `localStorage` when it moved
  to IndexedDB months ago. Added a repository-layout section and the corpus rule
  (never hand-edit `public/data/*.json`) to both the README and `CLAUDE.md`.

### Shipped 2026-07-27 — A2 definitions, and the queue drains

- **40 more authored definitions**, closing the A2 half of the German-definition
  migration. `die Haltestelle` — which had been sitting in the English field in
  German all along — now reads "The place where a bus or tram stops to let
  passengers on and off."
- Cards with no English definition: **368 → 286**. C1 and C2 are effectively
  finished at **0.2%** and **0.5%** flagged; A1 is at 15.6%, from 34% this morning.


### Shipped 2026-07-27 — a regression I caused, and the fourth copy of the rule

- **The migration moved eleven English annotations into the German field.**
  `der Kellner` → "female: die Kellnerin", `abfahren` → "separable: der Zug fährt
  … ab", `gehören` → "takes the dative: das gehört mir". Each quotes German, so the
  rule called it a German definition — but the German is the *illustration*, not
  the explanation, and those eleven cards were left with no definition at all.
  Found while reading the A2 queue rather than by any gate. `isGermanDefinition`
  now refuses a field that opens with an English annotation label, and the eleven
  are restored.
- **And the test was a fourth copy.** Pointing the validator at the shared rule
  left `grammar.test.ts` still carrying its own inline version, which disagreed
  within the hour and failed. It imports `isGermanDefinition` now. Four places had
  independently reimplemented "is this German": audit, migration, validator, test.


### Shipped 2026-07-27 — one rule for German-in-the-English-field, and the gate that uses it

- **Third copy, weakest copy.** Adding a validator gate for German definitions
  meant writing the test a third time (audit, migration, validator) — and the third
  one omitted `des` and `mit`, so regressing `der Apfel` back to German **sailed
  past a gate reporting PASS**. Exactly the failure the rule-length gate had that
  morning, and the same shape as the `ARCHAIC_SPELLING` drift before it. Three
  copies became one `isGermanDefinition` in `lib.ts`, used by `corpus:definitions`,
  `corpus:germandef` and `corpus:validate`.
- **The stronger rule found 36 more.** The migration had been *incomplete* because
  the rule was too weak — `die Haltestelle` → "Stelle, Ort, an dem Verkehrsmittel
  halten" was sitting in the English field the whole time. Migrated; the class is
  0 and the gate is now a hard **error**, verified by regressing a card and
  watching it fail.
- 336 cards now carry a German definition awaiting an English one, up from 300.


### Shipped 2026-07-27 — the definition classifier, corrected a fourth time

- **The measure was over-counting by 328, and the false positives were my own
  work.** The classifier flagged `kommen` → "To move towards the speaker, or to
  arrive somewhere." and `fünf` → "The number 5, one more than four." — definitions
  authored the same day *to fix its earlier findings*. Both split on commas into
  short segments, so the enumeration rule read them as translation lists. A
  definition written as a sentence (initial capital, terminal stop) is now exempt,
  because a scraped enumeration is never punctuated like prose. **1,871 → 1,543.**
- **A second A1 batch: 40 more of the most-seen words.** `der Bahnhof` went from
  "railway depot, railroad station, railway station, train station" to "The
  building and platforms where trains stop." One more sense bug caught in passing:
  `billig` was defined as "appropriate, meet, fair" — the archaic sense; the word
  now means cheap. A1 is down to **16% flagged** from 34% at the start of the day.


### Shipped 2026-07-27 — word families, derived rather than guessed (C1 #45)

- **`nehmen / annehmen / benehmen / unternehmen / entnehmen` is one system, told as
  fifteen unrelated cards.** At C1 the prefix *is* the lesson: the base carries the
  meaning and the prefix bends it. The reveal now shows the family.
- **Derived from the lexicon, and only for verbs.** The guard is the one the
  conjugation engine already uses: a prefix counts only if what remains is itself a
  verb the lexicon knows — which is why *antworten* is not *an* + *tworten*. That
  yields **146 families over 772 verb cards**, every base a real verb. Nouns and
  adjectives are excluded deliberately: *Nahme* and *angenehm* belong to the nehmen
  family too, but recovering them needs derivational morphology the app has no
  reliable model for, and a family that is 60% right teaches 40% wrong.
  *My first count said 219 — it double-counted lemmas the corpus carries at two
  levels. A family is a set of words, not of cards.*
- **Two implementation notes worth keeping.** The lookup is a prebuilt reverse
  index rather than a `useMemo` in the component: the memo version landed *after an
  early return*, which is the same rules-of-hooks violation fixed in `RulePanel`
  earlier the same day — the fix belonged in the library, not the view. And 10
  tests cover what the derivation must *refuse*, since a wrong family attaches the
  wrong story to a word and is worse than none.
- *Not visually confirmed:* the rendered `Family` line. Stepping a randomised
  session to a verb that has relatives cost more than the confirmation was worth;
  it reuses the `TermList` that renders `Syn`/`Opp` immediately above it.


### Shipped 2026-07-27 — #34 was already true, and is now pinned

- **Recognition and production were never one schedule.** The persona asked for
  them to be tracked apart; the app already did it, and more finely than asked —
  the flip card is keyed on the word id, and *every drill mode* gets its own
  `gym:<mode>:<wordId>` track, so conjugating a verb and rebuilding its sentence
  are separate schedules too. This was a property to verify, not a feature to
  build. Three tests pin it, because untested it is one refactor away from
  collapsing back into a single card — which would re-teach a word you can already
  recognise just because you fumbled producing it.


### Shipped 2026-07-27 — a German definition, for the readers who can use one (B2 #38)

- **367 German definitions were in the English field.** Real ones, from German
  Wiktionary — *der Apfel*: "rundliche Frucht des Apfelbaums mit Schale,
  Fruchtfleisch und Kerngehäuse". Exactly what a B2+ learner wants, and exactly
  what an A1 learner cannot read: **318 of the 367 sat at A1–B1**, on an app whose
  premise is an English base. The text was never the problem; the field was.
- **`defDe` is now its own field** (`corpus:germandef` migrates, never deletes),
  and the reveal shows it under **Auf Deutsch** — gated on the *learner's* placement
  level rather than the card's, because it is a fact about who is reading. That
  closes persona B2 #38, which asked for a German definition of a German word,
  using content the corpus already had and was showing to the wrong people.
- **The vacated cards became a visible queue, not a silence.** `corpus:definitions`
  now reports cards carrying no English definition (301, of which 300 have a German
  one waiting), so the migration shows up as work rather than disappearing from the
  numbers. **All 67 A1 cards were authored back the same day**, so the most-seen
  vocabulary never sat blank.
- **Two corpus bugs surfaced while reading them.** *die Geschwister* — siblings —
  was defined as "Gesamtheit der Schwestern", the sisters only. And *mir*, the
  dative of *ich*, carried the definition of **an oriental carpet**: a different
  word, wrongly attached. The first is corrected, the second removed, because a
  wrong definition is worse than none.
- *Verified:* the migration and the gate are pinned by tests (no German left in
  `def`, no card holding the same text twice, and the B2 threshold asserted at
  every level). *Not verified visually:* the `Auf Deutsch` block itself — the
  session queue is randomised and I could not deterministically surface one of the
  66 A1 cards that carry a `defDe` before the browser tooling became the expensive
  part. The block is six lines of JSX reusing `RevealBlock` exactly as the
  `Definition` block two lines above it does.


### Shipped 2026-07-27 — the definition audit, and the first batch (C1 #44)

- **`corpus:definitions` — a measure, because the old number was a guess.** My
  rough check said "~750 cards"; a real classifier says **2,234**, and splits them
  into kinds that need different fixes: **enumeration** (1,431 — "railway depot,
  railroad station, railway station, train station"), **bare** (415 — a single
  synonym standing in for a definition), **repeat** (138 — "to eat; to eat; to
  dine"), **german** (367 — a German definition on an English-facing card, which
  is a feature at C1 and a bug at A1), **echo** (0). C1/C2 are the *cleanest*
  levels (10–14%) because they were authored; A1–B2 run ~33%.
  The classifier took three calibration passes against real data, and each one
  removed false positives rather than finding more: `das Haus` → "A building
  **where** people live" was flagged until `where` joined the explanatory-word
  list; `sein` → "irregular copula: ich bin, du bist …" is a paradigm, not four
  ways of saying the word, so a colon now exempts a def the way a parenthetical
  already did; and an English definition that *quotes* German — "(Feminine die See
  means the sea.)" — was being called a German definition, so parentheticals are
  stripped before that test. That last one was flagging the exact disambiguation
  the audit exists to encourage.
- **First batch applied: 40 A1/A2 definitions**, the most-seen vocabulary in the
  corpus. `das Salz` went from "salt, table salt, sal; salt" to "Sodium chloride,
  used to season and preserve food." Two were outright **sense bugs**: `der See`
  (a lake) was defined as "sea, ocean" — that is *die* See — and now says so
  explicitly; `das Fleisch` (meat) is defined as "flesh". Applied through the
  expect-guarded path, 0 refused.
- **`fix-authored.ts` repairs definitions too**, with the same optimistic-concurrency
  guard and one added standard: a replacement that merely repeats the `en` gloss is
  refused, so a fix cannot reintroduce the defect it was written to remove.
- *Remaining:* 2,194 cards across 58 emitted batches in
  `scripts/authoring/batches/def/`. This is a content programme, not a task.


### Shipped 2026-07-27 — structured rules reach the surface built for reading them

- **Part E was only half-delivered, and the missing half was the important one.**
  `RuleCard` (the in-drill panel) rendered `sections`; the **Library syllabus** —
  the surface a learner opens to *read* a rule — had its own renderer that only
  knew `point.rule`. So every point carrying authored sections fell back to its
  paragraph exactly where the structure was meant to help. Two renderers, one of
  which had never heard of the feature. `RuleSectionBlock` is now exported from
  `RulePanel.tsx` and used by both; `rule` stays the fallback for genuine prose.
  Found by paying off a verification debt — I had shipped the C1/C2 sections
  having checked them structurally but never *looked* at them.
- **A phantom bug, recorded because the near-miss is the lesson.** While verifying,
  a light-theme contrast measurement on the Library point titles read **1.57**
  against a 4.5 floor, stable across re-measures, and I came close to filing it.
  It was an artifact of my own half-applied change: `PointRow` was throwing
  `ReferenceError: RuleSectionBlock is not defined` into the ErrorBoundary, and I
  was measuring the recovered tree. On a clean render the same element measures
  **15.68**. The console error was visible the whole time and I read the DOM before
  reading the log.


### Shipped 2026-07-27 — the advanced learners (personas B2 · C1 · C2)

Fifteen of the thirty B2/C1/C2 findings were already closed. This pass takes the
structural ones; what remains is listed under Next.

- **#36 — the Kasus drill taught the easy declension only.** German declines an
  adjective three ways depending on what precedes it, and the drill knew one: the
  weak table, which is nearly all `-en`. A learner could score well on it and still
  write *ein gute Mann*. Added **mixed** (after ein/kein/mein — where the article
  is ambiguous and the adjective carries the marking) and **strong** (no article at
  all). Strong is gated to a curated **mass-noun list**, because a bare countable
  singular is ungrammatical — *kaltes Wasser* is German, *alter Tisch* is not —
  the same over-exclusion `caseSafe` already prefers. The card now names which
  declension it is asking for, since "adjective ending" is three systems. 5 tests,
  including 200 rolls asserting a countable noun never declines strong and 450
  asserting the correct ending is always among the options.
- **#31 · #43 · #41 — the syllabus stopped above B2.** 12 C1 points and 8 C2, and
  the two the advanced personas named were one-line titles: *Verben mit
  Präpositionen* had 6 exercises for a system with hundreds of members, and
  *Funktionsverbgefüge* was "a title" where what C1 needs is **which noun takes
  which light verb**. Both are now **upgraded in place**, not duplicated —
  `grammar-supplement.ts` gained an `upgrade` mode, because authoring a second
  point beside a thin one is worse than the thin point: the learner meets the same
  system twice under two names. Keeping the title keeps the `gram:` card id and any
  FSRS progress riding on it. *Verben mit Präpositionen* 169 → 347 chars + 5
  exercises; *Funktionsverbgefüge* 168 → 401 + 6; *Nominalstil* 140 → 390 + 5.
- **#53 — a correction can now travel without the learner's history.** Flags rode
  the full backup, which closes the loop for a solo maintainer and not for a class:
  reporting one bad card meant handing your teacher your entire progress log.
  Profile → **Save the report** writes a flags-only file (`{app:'lexi-flags'}`) and
  `corpus:flags` reads both shapes. Verified end to end — a report file resolves
  through the maintainer script against live corpus data.
- **#32 · #47 — three new C2 points.** *Stilebenen* (register: erwerben · kaufen ·
  sich zulegen — the remaining vocabulary problem at C2 is not meaning but height,
  and a mismatch is the clearest non-native marker); *Idiomatik: wörtlich vs.
  übertragen* (the literal reading beside what it means, and that the phrase is
  frozen word for word); *Passiversatzformen* (`sein + zu`, `sich lassen`, `-bar` —
  formal German's three ways to avoid a modal passive). C2 8 → 11 points.
  Grammar bank **131 points · 805 exercises**; every new rule ships with authored
  `sections`, so the E4 gate passes by construction rather than by retro-fit.


### Shipped 2026-07-27 — the corpus is clean, and the gates that keep it clean

- **Every example-defect class is at zero.** The last two batches of the Part D
  cleanup: **52 over-long rows** (the corpus's longest example was a **795-char
  Luther passage on `die Frau`**, a first-hundred word) and 2 elided passages.
  10 were deleted where the card still kept two clean examples; **42 got an
  authored replacement**, because deleting them would have pushed the card back
  under the two-example standard. Applied through the expect-guarded
  `fix-authored.ts` — **0 refused**, so every row replaced was the row the batch
  was authored against. Longest example in the corpus is now **160 chars**.
  `newline · cruft · missing-en · too-long · archaic · elided` all read 0.
- **E4 — the rule-length gate** (completes Part E). The 20 rules over 280 chars
  all have authored `sections`; nothing stopped the next batch regressing to the
  547-character paragraph this started as. `corpus:validate` now fails on a rule
  over 280 chars without sections. *Written twice:* the first version wrapped the
  grammar load in a `try/catch`, which swallowed a missing import and reported
  **PASS while checking nothing**. Caught by deliberately stripping `sections`
  from a real point to watch the gate fire — it didn't. A check that cannot fail
  is worse than no check, because it is trusted; the catch is gone.
- **One rule for pre-1996 orthography, not two.** `validate.ts` and
  `corpus:examples` each carried their own copy and they had drifted: validate's
  had no trailing word boundary, so `thun` matched inside **Thunfisch** and
  reported tuna as 19th-century German. Now `ARCHAIC_SPELLING` in
  `scripts/corpus/lib.ts`, imported by both. Fixing the boundary then broke
  `häßliches` — a stem plus an inflectional ending is the same word, a compound is
  not — so the rule allows an optional ending in front of the boundary. Three
  tests pin both sides, including the ß the reform *kept* (`Fuß`, `groß`, `weiß`).


### Shipped 2026-07-27 — the persona leftovers and the last capitalisations

- **Capitalised function words — ruled, not inferred** (closes the casefix
  residue). The 64 cards `casefix` deliberately would not touch are now decided
  one at a time in [`scripts/corpus/case-rulings.tsv`](../scripts/corpus/case-rulings.tsv),
  each with its reason, applied by `corpus:casefix`. What the ruling found:
  **12 were not capitalisation bugs at all** but ordinary nouns whose `pos`,
  article and gender were missing (*Abenteuer*, *Floh*, *Moor*) — the capital was
  right and the card was simply incomplete, so they gained `der/die/das` and a
  plural; **13 more duplicated an article-carrying card** already in the corpus
  (*Epoche*, *Kindheit*, *Kontakt*) and were dropped; the pronouns, particles and
  prepositions were lowercased. **One is capitalised on purpose** — *Verzeihung!*
  is the noun used as an exclamation — and `corpus:validate` now reads the rulings
  so a `keep` stops warning. A warning nobody can ever clear is one everybody
  learns to scroll past. Corpus **7,402 → 7,386**; 0 capitalisation flags left.
- **The id map is cumulative.** `casefix` regenerated `idmap.ts` from scratch,
  which would have silently stripped the previous pass's 96 migrations the moment
  it ran again — the exact failure the map exists to prevent. It now carries
  earlier entries forward and re-points any that this pass moved again, so one hop
  is always enough at runtime, and throws if any entry would dangle. 159 entries.
- **F4 — the HD voice is offered where it's wanted.** It lived behind a Settings
  toggle, so the learners most in need of it were the least likely to find it: you
  go to Settings to change something you already know exists. `speak()` now reports
  when it fell back to the built-in voice, and the session offers the neural voice
  at that tap — once ever, whichever way it's answered. The download-and-prove-it
  flow moved to a shared `useHdVoice` hook so Settings and the offer can't drift.
- **The flagged-cards list** (friend-readiness leftover). Flagging shipped as a
  one-tap action and the flags then went nowhere the learner could see, which makes
  the gesture feel like shouting into a drawer. Profile now lists them, with
  unflagging, and says plainly that they travel in the backup file rather than over
  a network — there is no server to receive them, and implying otherwise is a lie
  the learner discovers by waiting.
- **S3 — the backup nudge.** Export was always passive. Today now asks once, after
  **7 distinct visit days and 100 known words** — late on purpose: asking on day one
  is asking someone to insure something they don't own yet. Taking a backup or
  dismissing both end it.
- **Typo tolerance, measured first — and the measurement changed the design.** The
  backlog said "edit-distance-1 on typed answers (measure over-forgiveness first)".
  Measured: **25% of typed targets have another real German word one edit away**,
  concentrated in exactly the beginner vocabulary being drilled — *Mutter/Butter*,
  *Haus/Hals*, *Brot/Boot*, *Uhr/Ohr*, *Zeit/weit*, *Kind/Kino*. The naive rule
  would accept *Butter* for *Mutter*: not kindness, but teaching the wrong word and
  calling it right. Shipped **guarded** instead — one edit *and* what was typed is
  not itself a word the app knows, so a real word stays a real (wrong) answer while
  "muter" reads as the slip it is. Graded as a near-miss that **names** it ("Right —
  just a typo"), separately from the umlaut fold, because an error forgiven silently
  is how it sets. 5 tests, mostly of what it must refuse.


### Shipped 2026-07-26 — the example pass

- **C1/C2 example + synonym pass** (was Next). Authored a second usage example for
  all **680** cards that shipped with one (C1 466 · C2 214) plus **426** synonym
  sets where they genuinely exist — never forced, since a loose pair mistaught in a
  learning tool is worse than a blank. **Every card at every level now carries ≥2
  examples** (mean 2.70 A1 → 2.00 C2). Fill-only application, verified: 0 existing
  examples overwritten, 0 ids changed, 0 other fields touched.
  Two maintainer helpers close the loop the authoring pipeline was missing:
  `authoring:input` (`make-input.ts` — selects the cards missing a field and
  splits them into reviewable batches) and a `.tsv` patch format in
  `apply-authored.ts` (`term ⇥ de ⇥ en ⇥ syn|syn`), which reads better in review
  than nested JSON. Batches kept as `scripts/authoring/batches/c{1,2}-ex-*.tsv`.
- **`corpus:examples`** (the *Example coverage backfill* item, closed from both
  ends). Two branches wrote this script independently and the merge kept the
  better one: the **quality** audit from the app-improvements branch (defect
  classes measured against the app's own sanitizer, `--write` emitting
  expect-guarded fix batches) now also carries the **coverage** report. Coverage is
  at zero under-two on every level; quality is down to 52 too-long and 2 elided.
  `corpus:validate` **fails** at zero examples and **warns** under two, so the
  standard can't quietly slip again. *Not built:* the build-time source merging
  that item also proposed (Tatoeba cap raise → Wiktextract usage examples →
  conjugation-derived sentences); it aimed at the same outcome, which authoring
  reached directly. Reach for it only if a future batch is too large to author.
- **Capitalisation defect: found on one branch, fixed on the other.** A legacy
  import batch had entered **91 adjectives/verbs/adverbs with capitalised
  headwords** ("Rot", "Wütend", "Packen") under its own sector names ("Colors" vs
  "Colours") — and **62 of them duplicated a correct lowercase card**, so the
  learner was shown *Rot* and *rot* as two cards to schedule separately. German
  writes these lowercase and the card face is where the spelling is read, so this
  taught the error. The reading index surfaced it (it resolved "Haben Sie …?" to
  `voc:A2:Haben` and offered it as a new word) and the app-improvements branch
  **flagged rather than deleted** it, correctly: "removing a card changes its FSRS
  id … that is a migration and a decision for the maintainer". This branch built
  that migration, so `corpus:casefix` could finish the job — delete the
  duplicates, lowercase the 29 unique ones, and keep the **earlier** CEFR claim
  where a pair disagreed (5 cards, e.g. *nah* back to A1). Corpus **7,464 →
  7,402**; sector counts rebuilt in place; `corpus:validate` **PASS** (was 1 hard
  error). Multi-word headwords are exempt — "Rad fahren" opens with a noun.
  Validate's severity now splits on whether the fix is mechanical: adj/verb/adverb
  is a hard **error** (casefix clears it), while pronouns/particles/determiners
  stay **warnings**, and the 64 of those were then ruled on by hand — see the
  2026-07-27 entry below.
- **Card ids survive corpus corrections.** Renaming or merging a card id used to
  reset that card's FSRS schedule to *new*, silently. `casefix` emits
  `src/data/idmap.ts`; `hydrate()` folds stored schedules onto the new ids (the
  more-practised one wins where both exist). 3 tests, including guards that no
  mapped id is still in the corpus and no target is dangling.


### Shipped 2026-07-26 — the lead example (post-merge)

- **No card leads with a scrape.** The flip face shows `ex[0]`, so the *first*
  example **is** the card — a question the quality audit doesn't ask, because a
  perfectly valid row can still be the wrong one to open with. 76 cards led with a
  fragment ("einen Antrag stellen"), a quoted passage, or a news paragraph.
  **45 needed no authoring at all**: a clean sibling was already on the card, so
  `corpus:frontfix` promotes it (preferring one at or below the card's level) and
  the scraped row simply stops being first. The remaining 23 got an authored lead,
  *prepended* rather than substituted — the scraped row is poor as a face but is
  still German the card can carry, and removing it would push the card back under
  the two-example standard. Now 0 across the corpus, pinned by a test.
  *The rule took two corrections to get right*, both caught before writing: an
  opening quote mark is **not** a defect — „Kohle“ ist Umgangssprache für Geld. is
  the *best* example that card could have, and a naive rule would have demoted it
  on exactly the words that need it. What reads as a scrape is a row that **is** a
  quotation, so the test is where the quote *closes*, not that it opens.
  `leadProblems` lives in `scripts/corpus/lib.ts` so the audit and the fixer can
  never disagree about what counts.


### Shipped 2026-07-26 — the persona pass (merged from `lexi-app-improvements`)

Sixteen commits working the A1/A2/B1 persona findings. None of it was recorded
here at the time; written up on merge.

- **Lesen — input, not only retrieval.** The app was entirely retrieval; nothing
  ever handed the learner a sentence to simply *read*. No new content: the corpus
  already ships 16,201 examples and `statusOf` knows which words have been met —
  what was missing was the join. Targets **i+1** deliberately (every word familiar
  but one: zero is a victory lap, four is a word list in disguise). Needs the
  opposite lookup from the rest of the app, so it builds a surface index from
  forms derivable with certainty — headwords, stored plurals, full verb paradigms;
  adjective declension deliberately absent, since a guessed form would attach the
  wrong card. 14,592 forms, 17 ms to build.
- **Teach the concept the first time it is tested, not the fifth.** Lexi tested
  and never taught: a beginner could be asked `der Vater → die ___` before
  anything said what a plural is. The teaching text was always in `grammar.json`
  behind a link nobody taps — because a learner who doesn't know the word has no
  reason to think it will help. Now the first time a drill mode appears for
  someone who has never *graded* one, the rule opens itself and the card says
  plainly that this one doesn't count. One introduction per mode per session.
- **Production drills completed.** Separable verbs (224 verbs — the system English
  has no equivalent of, drilling the part that confuses: the prefix *moves*) and
  reflexives (92 verbs — drilling omission, since English has no pronoun there to
  leave out). The corpus-wide test found a real engine bug: `regularPartizip`
  returned the *root's* participle for `-ieren` verbs and dropped the separable
  prefix, so *ausprobieren* yielded "probiert" — wrong German the conjugation
  drill had been teaching. It only surfaced when the test ran over every eligible
  verb in the shipped corpus, not the hand-picked ones.
- **Diktat — the first writing anywhere in Lexi.** Hear a sentence, type it: the
  form of written production whose target is known to the character, so it can be
  graded honestly. 6,748 sentences qualify, gated on what someone can spell from
  hearing once. Umlaut-tolerant like every typed answer.
- **Exam conditions (B1).** Lexi can't author a Goethe or telc paper, and inventing
  one would be worse than none — but it *can* remove the scaffolding, which is what
  an exam actually takes away: no hint ladder, no rule a tap away, no "why?" after
  a miss. Scored against the 60% both boards use, quoted as theirs. Not offered in
  week one or under 40 known words; a sitting is not resumable.
- **Session resume, properly.** Same-day resume was recorded as "emergent" — true
  of the cards, false of the session: the builder makes five randomised decisions,
  so a rebuild is a *different* queue. The queue is now stored and rehydrated
  (identities only, Words looked up again, refused across scopes/days or when any
  word no longer resolves).
- **Honesty fixes.** Interval previews state the precision they have ("~3 weeks"
  after one review, exact once the card has earned it) rather than claiming false
  precision; CEFR descriptors replace a coverage number as the answer to "am I B1
  yet", with a test pinning the copy so it never drifts into claiming competence
  from a word count; Settings admits the HD voice needs the network.
- **Per-learner control.** Three paces (gentle/steady/intense) over the daily caps,
  which were good defaults and also a ceiling; a weekly tense focus weighted 0.6 —
  a lean, not a filter, or the tenses you weren't thinking about quietly rot; the
  person index draws from the three singular persons until a card is consolidated,
  so it stops opening with "ihr werdet müssen".
- **The learner's own material.** Paste a class list (matched through the reader's
  surface index, unmatched words *named* rather than quietly dropped); export a
  word list as TSV for the tools Lexi is not; class packs — export a deck, import
  it elsewhere, carrying whole cards rather than ids, no progress, every field
  validated at the boundary because it is untrusted input from someone else's
  device.
- **Week one is quiet.** The guided chain used to end by dropping the learner onto
  eight sections that mean nothing without history. For the first week (by distinct
  visits, not streak) Today shows the session and their own list, nothing else.
- **False friends** (35 entries naming the trap on the reveal, with the German for
  the word they had in mind — a warning without a replacement leaves a hole);
  **gender ink everywhere** via one `GenderTerm` (the article always spelled out,
  so nothing rides on hue alone); **grammar terms glossed** in plain English for the
  sixteen a beginner meets cold; **near-miss grading names the substitution**
  ("oe → ö"), because an error forgiven silently is how it becomes permanent;
  **blind spots by word** rather than only by system ("verb conjugation 15×" is
  true and unactionable; the fix is to drill *nehmen*); **card sources** — the
  609 KB `provenance.json` that had shipped since the pipeline was built and the
  app had never loaded, now lazily fetched behind a disclosure, honest that it
  covers only 1,986 of 7,402 cards.
- **Example-quality audit + runtime guard.** `voc:A1:täglich` shipped with German
  and English spliced by a newline. `src/lib/examples.ts` sanitises at load (the
  net), `corpus:examples` measures the classes that actually exist against that
  same sanitizer (so the two can't drift), and `fix-authored.ts` applies
  expect-guarded repair batches. 31 corrupt rows repaired, 45 translations and 78
  replacements authored.


### Shipped 2026-07-25 / 26 — the design + IA pass

- **Typeface, surface hierarchy, working phone layout.** IBM Plex Mono + Fraunces
  self-hosted (the terminal identity only existed on macOS; Fraunces was fetched
  every load and never painted). Extracted `Button/Card/Chip/IconButton/Kicker`
  over ~41 retyped class strings. Fixed four real bugs: every view root overflowed
  a phone viewport (`mx-auto` on a flex item sizes to max-content), the word map
  drew 30 nodes on one ring, deck coverage bars had an invisible track, the
  maskable icon had no safe zone. Added hash routing (the Android back gesture
  used to close the installed PWA) and closed the a11y gaps — pinch-zoom,
  `lang="de"`, a real dialog drawer with focus trap and `inert`, a focusable flip
  card, 44pt targets, labels, skip link, `jsx-a11y` to hold the line.
- **Paper card tried and reverted** — see Parked decisions; the card is now
  distinguished by *material* inside one palette, and the rule it produced
  (*a nested scope may change ground and ink, never the brand hue*) is in
  [DESIGN.md](DESIGN.md). Light gained the three-step elevation ramp dark already
  had, reserving pure white for the study surface.
- **Two rooms, three destinations.** The session is its own room (early return in
  `App.tsx`, no sidebar/ticker/bottom bar) — one aesthetic cannot serve both
  scanning a heatmap and studying a single word. Nine surfaces collapse to
  **Today · Progress · Library**; Explore's hand-rolled `useState` back-stack
  became real routing, so a filtered deck list is linkable. Added ratcheted
  sector completion — the app finally contains something you can finish.
- **Provenance on every session item.** `SessionItem` carries a *required*
  discriminated `reason`, enforced at all seven construction sites: nothing
  enters a session without declaring why. Rendered as "because you just learned
  *obwohl*" / "you've missed Kasus 4× this month", with the line that names a
  weakness doubling as the way into the rule. Silence stays the answer for fresh
  cards and on-time reviews.


### Shipped 2026-07-18

- **DaF A2 batch** (Next-10 #10 / Now #1, same pass). Read the 10 A2 scans
  (L9–L18, IMG_4808–4826), extracted 1,281 lemmas (904 already covered), curated
  the 376 uncovered into the reference TSVs, built **179 more cards** (A1 8 ·
  A2 109 · B1 59 · B2 3) via the same reference-gated pipeline. Corpus now
  **7,123 words / 7,224 cards** (A2 1,587 → 1,771); validate PASS, 65/65,
  coverage 80.2% → 80.7%. Review artefact preserved as
  `data/out/new-cards-a2-batch.json`. *Still open:* L19–L30 (B1 scans), ~197 A2
  book lemmas below the frequency scan or example-less (30 skipped no-example —
  the examples-backfill item would recover them), C1/C2 register.
- **DaF A1 batch — first cut of the content depth arc** (Next-10 #10 / Now #1).
  Read the 8 A1 Lektionswortschatz scans (L1–L8, IMG_4792–4806), extracted 961
  lemmas, filtered against the live corpus (771 already covered) and curated the
  190 uncovered ones into `cefr-reference.tsv` (levels: book placement,
  honesty-bumped where DaF runs ahead of CEFR) + `sector-reference.tsv` (nouns
  mapped to existing sectors; verbs/adj fall to POS defaults). Standard
  `corpus:build` (reference-gated, scanN 250k) then authored **93 new cards**
  (A1 16 · A2 53 · B1 21 · B2 3) from Wiktextract/Tatoeba facts — zero
  hand-edited JSON, all with gender + ≥1 translated example. Corpus 6,851 →
  6,944 words; validate PASS; 65/65 tests; count strings bumped (README,
  `data/index.ts`). New maintainer helpers `scripts/corpus/daf-filter.ts`
  (lemma-list → covered/TODO split) and `daf-build.ts` (build against
  pre-filtered raw sources) for the coming A2/B1 passes. *Not done:* L9–L18 (A2)
  + L19–L30 (B1) scans; ~87 book lemmas below the frequency scan or without
  kaikki entries (incl. Familienname, Fahrkartenautomat — need the
  examples-backfill or LLM route); hand-authored C1/C2 register.
- **The vocabulary→grammar loop** (P0, user-approved direction). Vocabulary is
  the trigger, grammar the remediation. Two new edges in `session.ts`:
  `linkedGrammar()` — learning a function word pulls its grammar point into the
  session (learn *obwohl* → the Konzessivsätze exercise lands a few items later;
  12-entry `WORD_POINT` map, deliberately ignores the CEFR filter since the word
  in your queue licenses its structure) — and `remedyGrammar()` — ≥3 misses in a
  drill mode within 30 days pulls in the point that teaches the underlying system
  (gender misses → *Artikel & Genus*), candidates ordered easiest-first per
  Processability. Both capped (2 linked / 1 remedy per session), both self-limiting
  (once the point is reviewed, FSRS schedules it out). 4 new tests incl. a guard
  that every mapped `gram:` id exists in the shipped `vocab.json`. **Found gap:**
  no plural-formation grammar point exists — `MODE_REMEDY.plural` is empty (see
  grammar pass, Now #2).
- **Skip is now a signal** (from the archived COHESION-PLAN's "zu steil"). Skipping
  a drill or grammar exercise logs the mode's miss tag — you couldn't attempt it,
  which is blind-spot information — so skips feed weak-mode ranking and
  remediation. FSRS untouched (a skip is never a lapse); plain word-flip skips log
  nothing. `views/Review.tsx`.
- **Archive triage.** `to_be_deleted_or_archived/reference/` (DaF scans, karteto +
  design screenshots, study-method pages, ~260 MB) rescued to top-level
  `reference/` and gitignored — it's the source material for the A1/A2 corpus
  rebalance (Now #1). Orbita briefs + COHESION-PLAN moved to `docs/archive/`.
  Vitest now excludes `to_be_deleted_or_archived/**` (the parked atlas-app carried
  stale test files). Added `@types/node` (dev) for the map-validation test.
  What's left in the folder is deletable at will.
- **Sentence builder + transformation — the production drills** (was Next #1).
  The app was almost entirely recognition; these are the output half (Swain:
  production is where grammar restructures). Two new word-drill modes, built by
  *reusing* the authored-exercise widgets (`OrderItem`/`TypeItem` exported from
  `GrammarDrill.tsx` and fed fabricated exercise objects — zero new widget code):
  **order** rebuilds the card's own example sentence from tap-tiles (4–10 tokens,
  terminal punctuation stripped; real sentences carry real V2/verb-final order),
  and **transform** types a Präsens form into Präteritum / Perfekt / Futur I /
  Konjunktiv II (accepts the answer with or without any pronoun variant;
  umlaut-tolerant via the existing `norm`). Grounded gate: `canTransform`
  excludes separable and reflexive verbs, whose bare finite form would render a
  wrong sentence fragment. Wired through `eligibleModes`/`MODE_TAG`, so mixed
  sessions, blind spots, skips, and remediation picked them up for free —
  `MODE_REMEDY` now maps order-misses → *Wortstellung & Fragen* → *TeKaMoLo &
  Satzklammer* and transform-misses → the tense points. Fundamentals shows six
  drill tiles. 4 new tests (tokenization, transform gating, accept variants,
  eligibility); suite 52/52, build clean.
- **Near-miss grading + progressive hints** (was Next). Typed answers that match
  only through the umlaut/ß fold ("schoen" for *schön*) now read **"Right — just
  the spelling: …"** instead of a bare Correct; and `TypeItem` grew a
  three-step hint ladder (shape → first letter → first half) — a graceful path
  between blind guess and giving up. Hints never change the grade. Applies to
  every typed exercise incl. the new transform drill. `views/GrammarDrill.tsx`.
- **Pluralbildung grammar point** (was Next; found by the remediation loop).
  Authored A1 point *Pluralbildung (die Nomen im Plural)* — the five patterns
  (-e/-(e)n/-er/-s/no ending, umlaut, article always *die*) with 7 exercises —
  via `corpus:grammar --write`; `corpus:validate` PASS. `MODE_REMEDY.plural` now
  points at it, so plural misses no longer dead-end. Grammar: **101 cards, 99
  exercise points, 571 exercises**; count strings bumped (README 6,952 cards /
  A1 919, Fundamentals landing, `lib/grammar.ts`, `data/index.ts`). ⚠️ *Content
  pass rule: German + answer indices human-spot-checked in review — see the
  commit for the 7 exercises.*
- **Kasus drill — declined articles + adjective endings** (user-requested). New
  word-drill mode `case`: unambiguous case-forcing frames (für/ohne/gegen/durch →
  Akkusativ, mit/von/bei → Dativ, wegen/trotz/während → Genitiv, "Hier ist" →
  Nominativ), two flavors — pick the declined article ("mit ___ Tisch" → dem) or
  the weak adjective ending ("mit dem ___ Tisch (alt)" → alten; the weak table
  after definite articles is fully deterministic). Grounded by construction:
  genitive only for feminines (masc/neut nouns inflect +-(e)s), n-Deklination
  masculines excluded wholesale (`caseSafe`, over-exclusion is the safe
  direction). Wired through `eligibleModes`; `MODE_REMEDY.case` → Akkusativ →
  Dativ-Präpositionen → Adjektivdeklination (schwach) → Genitiv. Seven drill
  tiles now. 4 new tests (gate + pinned-rnd generator checks); 57/57.
- **UX path analysis + three fixes** (user-requested "final pass"). New
  `docs/UX-PATHS.md` (retired 2026-08-13; its table is preserved in this file's
  2026-08-13 entry): happy / sad / frustrated walkthroughs traced
  against the code, findings tables, priorities. Fixed in the pass: **F1** —
  Review's global Space handler made spaces untypeable in typed exercises
  (`habe gemacht`); key handling now ignores inputs. **S1** — Today's "All clear"
  dead end got an "Open decks" button (new `onDecks` prop). **H1** — stale "444
  exercises" → 571. Remaining findings graduated to Now/Next above.
- **Next-10 items 7 + 8** (closes the list — only the perpetual #10 content arc
  remains). (7) **Type scales with the reader**: codemod converted all 228
  hard-coded `text-[Npx]` classes to rem across 24 files, so the ramp keys off
  the root; `-apple-system-body` on `<html>` adopts iOS Dynamic Type (family
  re-asserted on body); Settings gained a **Text size** control
  (Compact/Standard/Large/Larger — Standard defers to the OS, an explicit
  choice overrides via `applyTextScale`, applied pre-paint, rides the backup).
  Plus one-time **coach marks** on the first session (tap to flip · swipe or
  buttons · skip is free). (8) **The feel layer**: opt-in sound (WebAudio blips,
  no assets — soft tick on correct, two-note chime at session end; Settings
  toggle, off by default); recap tiles now **count up** from zero (CountUp grew
  a `from` prop; honors reduced motion); **"Comeback of the day"** on the recap
  (a word missed ≥2 times before, graded right today); and the **F3 circuit
  breaker** — after 4 straight misses, one gentle banner ("Rough patch — that's
  the system finding your edge") offering *Stop here* at a natural break or
  *Keep going*, shown once per session. 65/65, build clean.
- **Next-10 items 5 + 6.** (5) **Share card**: `lib/sharecard.ts` renders a
  1200×630 PNG on canvas — the learner's market laid out by the tested
  `squarify`, tiles' cyan alpha tracking each territory's Known %, headline
  Known number, level, streak, wordmark; `navigator.share` (files) on mobile,
  PNG download elsewhere. Offered as a quiet "Share your progress" link on the
  session recap — the pride moment. (6) **Stats**: new sidebar destination with
  four SVG panels — reviews/day and recall (new per-day review log
  `lexi.reviewlog.v1`, bumped in `review()`, capped 60 days, rides the backup),
  the 7-day **due forecast** (`dueForecast`, overdue folds into today), and the
  **Known growth** curve (snapshots + live today). Empty panels say "starts
  counting from today" instead of pretending history exists. 2 new tests; 65/65.
- **Next-10 items 4 + 9.** (4) **The goal line**: `goal()`/`setGoal()` (level +
  date, `lexi.goal.v1`, rides the backup) with an editor card in Profile; daily
  snapshots now also record the **Known total**, and `goalProgress()` projects
  from the oldest ≤14-day snapshot ("B1 by 4. Okt — 61% known · at your pace:
  ~87% by then", green target icon when ≥90%; honest about negative pace; shows
  "pace appears after a day or two" until history exists). One-line render on
  Today above the session card. (9) **`corpus:flags`**: maintainer script
  ingesting backup files (`settings['lexi.flags.v1']`), deduping across
  learners, and printing each flagged card against its live corpus data
  (gender/plural/IPA/example) plus a not-in-corpus list — closes the loop
  flag-a-card opened; smoke-tested against a real backup fixture. 63/63.
- **Next-10 items 1–3** (from SIMULATED-SESSIONS-2). (1) **Interval previews** on
  the flip grade buttons ("Got it · 3 days") via the existing-but-unwired
  `previewInterval` (its sub-hour bucket fixed: "8 min", not "<1 min") — the
  scheduler is now machinery, not magic. (2) **Quick 5**: a second, quiet button
  on the session card serving the first five of today's queue — the session that
  fits a commute. *Finding:* same-day **resume is emergent** — grades persist at
  grade time and both due and fresh cards leave their pools once graded, so
  reopening Today's session naturally rebuilds the remainder; only cosmetic
  position is lost. UX-PATHS F5 downgraded accordingly. (3) **Comeback mode**:
  `longestStreak()` + `lastGapDays()`; after a ≥7-day gap with a ≥7-day record,
  Today greets "Willkommen zurück — N days away, nothing lost. Your best streak
  (M days) still stands"; plus a **backlog burn-down bar** ("190 of 312 backlog
  cleared", peak ratchets via `noteBacklog`, resets at zero). 4 new tests; 62/62.
- **Friend-readiness pass** (sharing analysis + simulated sessions). (1) **Storage
  durability:** `navigator.storage.persist()` at boot + an **install nudge** on
  Today (iOS Add-to-Home-Screen instructions / Chromium install prompt, backup
  escape hatch, dismissible) — Safari's 7-day ITP eviction of IndexedDB was
  silent total data loss for a casual friend. (2) **Flag-a-card:** one-tap flag in
  the session chrome (`lexi.flags.v1`, deduped, capped, rides the backup export) —
  the error-report loop a solo-maintained corpus needs. (3) **Simulated user
  sessions** (`SIMULATED-SESSION.md`, since folded into [PERSONAS.md](PERSONAS.md) —
  stand-in until a
  real friend is picked) drove five fixes: zero-seed placement copy ("Starting
  fresh at A1" instead of "Seeded 0 words"), **"Still learning / Got it"** labels
  on first-sight cards (new cards can't be "known"), ✓/✗ icons on all MC
  right/wrong states (colour never carries alone), bare-noun dative article items
  restricted to *mit* (von/bei contract in natural German), and *während* dropped
  from genitive frames (temporal nouns only — "während der Lampe" was nonsense).
  59/59 tests.
- **Due-cap shipped (UX-PATHS F2, was P0).** `buildBriefing` now serves the
  oldest-first `DAILY_DUE_CAP` (60) due reviews and reports the full backlog as
  `dueTotal`; Today frames it honestly when they differ ("312 reviews waiting in
  total — today serves the oldest 60. The rest keep."). FSRS tolerates the delay
  by design. New fake-timer test (70 overdue → 60 served / 70 reported); 58/58.


### Shipped 2026-07-12

- **High-frequency function words → exercises, not flashcards.** The coverage gap's
  top "missing" lemmas are dominated by function words that make poor translation
  cards (a bare "nur = only" teaches nothing about placement/nuance). Added **5
  curated grammar points / 25 exercises** via `grammar-supplement.ts` — Gradpartikeln
  (sehr/ganz/ziemlich/gar), Fokuspartikeln (nur/auch/sogar/selbst), Konjunktionen
  (sondern vs. aber, sowie), Textadverbien (bereits/nun/zunächst/schließlich),
  Modalpartikeln II (eigentlich/eben/halt/wohl). Chosen to *complement* not duplicate
  the existing connector/correlative points; pronouns, entities and filler
  interjections excluded. Grammar cards 84 → 89; `corpus:validate` green.
- **Fixed a broken C2 exercise.** The `Modalpartikeln` "error" drill had an
  out-of-range answer index (8 for an 8-token sentence), so it could never be graded
  correct; repointed to `sofort` (7), matching its own explanation. A schema sweep
  over all 509 exercises now passes clean.
- **Corrected stale headline counts.** The lexicon grew but three surfaces still
  read the old numbers. Root `README.md`: **5,213 → 6,468 cards** (real per-level
  A1 916 · A2 1,564 · B1 2,411 · B2 872 · C1 483 · C2 222) and **76 → 89 grammar
  points**. Also fixed the user-visible **Fundamentals landing** and the
  `lib/grammar.ts` header (`74 points · 444 exercises` → **87 · 509**) and the
  `data/index.ts` count comment. Note: "89 grammar points" counts `vocab.json`
  grammar *cards*; "87 points" counts `grammar.json` *exercise* points — two cards
  (`Der Verbstamm`, `Hilfsverben & Partizip II ohne ge-`) are flip-only with no
  exercise, hence the gap. Both numbers are correct for their meaning.
- **Onboarding interest selection (P1).** New guided step after placement: pick
  from the **16 fine corpus topics** (chips w/ live counts); `weakestSectors()`
  now floats sectors in chosen groups to the front of the daily fresh-vocabulary
  pick (stable sort → coverage order preserved within each band; no-op when none
  chosen, so the queue never starves). Persisted at `lexi.interests.v1` (added to
  backup keys) and **editable in Profile**. Fine group preserved pre-coarsening as
  `SECTOR_FINEGROUP` in `data/index.ts`. New `views/Interests.tsx` +
  `components/TopicPicker.tsx`; wired into `App.tsx` (`hero → placement → topics →
  first session → recap`). One new store/session test (38/38 green).


### Shipped 2026-07-11

- **Blind Spots expands in place** (P0). The Today "Blind spots" row is an inline
  accordion mirroring Grammar Fundamentals — ranked misses + one-tap drilling — no
  page jump. `components/BlindSpotList.tsx`; removed the `blindspots` route/view.
- **Blind Spots feed the session** (P1). `session.ts` weaves ≤4 drills in the Gym
  modes you miss most into every session; Today previews the count.
- **Weakest-sectors vs blind-spots split** (P1). Documented in `store.ts`:
  weakest-sectors picks fresh *vocabulary*; blind spots pick which *drills* ride along.
- **Desired-retention control** (P1). Settings → *Review intensity* (85 / 90 / 95%),
  applied to the FSRS engine.
- **Durable storage + backup** (P1). Progress (cards / misses / visits) moved to
  **IndexedDB** (`lib/idb.ts`) with localStorage migration + fallback; **Export /
  Import backup** in Settings. `main.tsx` awaits `hydrate()` before first paint.
- **Mobile drill-down treemap.** `Markt` is now a 2-level treemap: groups → tap →
  that group's sectors, with in-place back, the **%** as the primary glyph, and a
  **Markt / Liste** toggle for a plain ranked list on small screens. Right-click
  studies; "All decks →" keeps the full list reachable. *Not done: coarsening the
  16 groups to ~8–10 top-level categories (below), and on-device responsive polish.*
- **Housekeeping.** Filled the project `CLAUDE.md` context block; removed the stale
  **Mine** surface from the README; pointed the header **Support** link at the
  GitHub repo (was `href="#"`).
- **Market coarsened to 10 categories.** The 16 fine corpus groups roll up to 10
  balanced top-level categories at load (`GROUP_SUPER` in `src/data/index.ts`), so
  the treemap's first level reads on a phone. App-side only; the corpus JSON and the
  284 study sectors are untouched.
- **Gym → Fundamentals rename.** View id `gym`→`fundamentals`, `Gym.tsx`→
  `Fundamentals.tsx` (git-renamed), component + App state renamed. The persisted FSRS
  card namespace stays **`gym:`** (documented in `Fundamentals.tsx`) so existing
  drill schedules survive; `gymId`/`dueGymIds`/`gymDue` keep their names as they
  operate on that namespace.
- **Corpus pipeline unblocked.** Dropped its dependency on the deleted
  `src/lib/mining.ts`: ported the match half into a self-contained build-time
  `scripts/corpus/matcher.ts` (takes the corpus explicitly; imports only
  `conjugate`/`types`) and repointed `primeApp`. Deleted two obsolete diagnostics
  (`or-smoke.ts`, `ai-selftest.ts`) that also imported the removed `tutor.ts`.
  `corpus:selftest` passes 39/39 and `corpus:validate` passes on the real corpus.
- **Test harness.** Added Vitest (`npm test`) with 24 unit tests over the pure,
  high-risk logic: `conjugate.ts` (irregular/regular/separable/reflexive + the
  reliability gate), `treemap.ts` (proportional areas, full coverage, no overlap,
  bounds), and `scripts/corpus/matcher.ts` (inflection matching + heuristics).
- **Navigation redesign (user-requested).** Replaced the top header with a modern
  collapsible left **Sidebar** (desktop rail; mobile hamburger drawer). IA collapsed
  to one home screen (Today); **Study launches from "Start session"**; the market is
  its own **Explore** destination (split out of Home); **Fundamentals** is a
  destination; **Settings moved into a Profile** with an editable name + level +
  streak (built implicitly at onboarding). Logo enlarged; the "German Vocab
  Terminal" subtitle removed.
- **README refreshed for the sidebar IA** (was Next #3). Rewrote the intro + the
  "Surfaces" section around Home · Explore · Fundamentals · Profile, with Study via
  "Start session"; dropped the cut exam countdown and the old top-tab framing.
  `README.md`.
- **Settings AI-provider widget removed** (resolves the parked fold-in). The
  vestigial in-app provider form is gone from `Settings.tsx` along with its local
  orphans; `lib/ai.ts` stays for the build-time corpus enrichment. *Left in place,
  flagged:* the now-unused `aiConfig`/`setAiConfig`/`apiKey`/`setApiKey` in
  `store.ts` (remove when re-adding a tutor is truly off the table).
- **Store/session tests** (was Next #4). Added a Node-env Vitest harness — a
  localStorage shim (`src/test-setup.ts`) + per-test mocked IndexedDB and a fresh
  module graph — covering `buildBriefing`, `weakestSectors`, and `blindSpotDrills`
  (exercising the private `weakModes` ranking). `vitest.config.ts`,
  `src/store-session.test.ts`. Then extended to `buildMixedSession` (flip/drill
  interleaving, flip-order preservation, `MAX_FRESH_DRILLS` cap) and the streak/visit
  math (fake-timer consecutive-day + gap cases). Suite now 37/37.

### Earlier — the foundations

Undated, and predating this log. Listed because the archived strategy docs still
describe several of them as open work; they are not.

- **Known is the headline number** everywhere (Today, KPIs, decks, market), with
  per-card status pips (new / learning / known).
- **Unified `SessionRecap`** across the flip player and drills; **level
  milestones** fire once; **haptics** on grade commit.
- **First-run guided session** (placement → 10-card session → recap).
- **IA collapse**: Today + market merged into one `Home` scroll. Galaxy, Tutor,
  Lexi Duel and the exam countdown were **cut** here. *Two of those decisions were
  later reversed on evidence:* Lesen came back (the app was all retrieval and no
  input), and the nav settled at **Today · Progress · Library** rather than the
  Today · Study · More this line originally described.
- **Light/dark theme** + the new cyan logo/boot splash.
- **Corpus pipeline** (`scripts/corpus/`) — reproducible, licensed ingestion.
- **HD German voice** (Piper Thorsten, in-browser) and the **placement test**.

# The course — A1 → C2

*Built 2026-11-19 as a path of films. Made a place to stay on 2026-11-28. Practice sheets
added on 2026-12-25.*

Lexi's course is **66 units**: ten at each level from A1 to B2, eighteen at C1 and eight
at C2. Every one of the corpus's **13,497 cards** is taught in exactly one of them, at
its own level. Until 2026-11-28 a unit taught about 24 cards, its film's and its
sectors' commonest, and the course reached 1,220 of them, about a tenth. A unit is a
**situation** (*Beim Arzt*, *Recht und Verträge*) and six parts, in the order a good
lesson runs them:

| Part | What it is | Strand (Nation 2013) | What it writes |
|---|---|---|---|
| **Film** | Two minutes, learner-paced: one idea about German that the situation needs | language-focused | the seen-mark |
| **Übung** *(2026-12-25)* | A practice sheet on the film's idea: eight to ten items to choose, write or put in order, a reason under each, the wrong ones done again | language-focused | the best first pass (`lexi.kurs.v1`), never FSRS |
| **Kapitel** | A chapter of the serial, at the unit's level, set in its situation | meaning-focused input | the read-mark (`lexi.kurs.v1`) |
| **Lektionen** | Every card of the unit, at most twelve to a lesson, each an Üben session | language-focused, then spaced | **FSRS**, the only part that does |
| **Schreiben** | A task set in the situation, with phrases to build it from and the unit's words | meaning-focused output | the journal (`kurs:<unit>`) |
| **Test** | Fifteen questions on the unit's words: meaning both ways, gender, words in context | fluency, and a check | the best score (`lexi.quiz.v1`), never FSRS |

The unit page's one yellow button is always the next part for this learner, so someone
who sits down for three hours can keep pressing it. Nothing is locked: every part of
every unit opens in any order. By the app's own estimate (`unitMinutes`: the film, the
practice sheet, the chapter at a reading pace for the level, a first sitting of every
lesson, fifteen minutes of writing, and the test), the first pass through the course takes
about **99 hours** (2026-12-25): A1 11, A2 14, B1 20, B2 17, C1 31, C2 6. The reviews the lessons create come
back in *Heute* after that, and they are the other half of every day.

It lives in Üben (`#/kurs/<level>`, a unit at `#/kurs/<level>/<unit>`), beside the
day's session and the plan: *Heute | Kurs | Plan*. A unit is study with a direction, and study is Üben's
question. It lived under Themen from 2026-11-19 to 2026-11-27, and `#/words/kurs/<level>`
still lands. Üben's empty state and the session recap show a band pointing at your next
unit; Fortschritt's level card links to your level's course. The why is in
[VISION.md](VISION.md), Settled decisions: *The course returns, as films*, *The course
moves into Üben* and *The course becomes a place to stay*.

## Contents

- [The principles it is built on](#the-principles-it-is-built-on)
- [The serial](#the-serial)
- [C1 — three routes, one line](#c1--three-routes-one-line)
- [How a unit gets its words](#how-a-unit-gets-its-words)
- [The course index](#the-course-index)
- [Writing a film](#writing-a-film)
- [Writing a practice sheet](#writing-a-practice-sheet)
- [The plan](#the-plan)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

## The principles it is built on

1. **Thematic, not semantic.** A unit groups the words of one situation, not a set of
   near-synonyms: words that share a scene help each other, words that share a meaning
   interfere (Tinkham 1997; [TRAILS.md](TRAILS.md)).
2. **One idea per unit, chosen because the situation needs it.** You report symptoms with
   *müssen* and *dürfen*; you read a contract full of *haften für* and *verstoßen gegen*;
   you describe a chart with *steigen*, *sinken*, *stagnieren*. The idea earns its place
   by being *used* in the unit's German, and the chapter uses it.
3. **All four strands, in every unit.** A vocabulary course needs roughly equal time on
   meaning-focused input, meaning-focused output, language-focused study and fluency
   (Nation 2013). Lexi had the third and nothing else. The chapter is the first, the
   writing task the second, the test the fourth.
4. **Read what you were taught.** A chapter is built out of the words the course has
   taught by then, and it meets its own new words in context before the lessons drill
   them. That is the spiral a course book promises, and the tests below hold it.
5. **Explain, then space.** A film makes a pattern noticeable (Schmidt's noticing
   hypothesis); the scheduler then does what it always did with the items. Neither
   alone is as good.
6. **Segmented and learner-paced.** A film is a run of *beats*; each animates in, and the
   learner moves on when they have it (Mayer's segmenting principle). No clock, no
   autoplay.
7. **Guess before the answer.** Gender and choice beats hold the film until the learner
   commits: the generation effect, and the owner's "open the gap before the answer".
8. **Only the lessons grade.** A film's guess is a prediction, reading is not recall, a
   text a learner wrote is not scored, and the test reports a result without touching a
   schedule. Nothing but a lesson writes FSRS.
9. **Every fact comes from the corpus.** A film names cards, and their article, plural,
   gloss and examples are looked up. A chapter's words are read by the app's own
   matcher and held to the level. Only explanations and German sentences are written
   by hand, and the German is the Head of German's to read (BOARD.md).
10. **Nothing is locked.** Every unit at every level is open. The marked unit is a
    suggestion: the first whose words are not yet 80% known.

## The serial

One story runs through the whole course, one chapter a unit: 66 chapters, 17,377 words
of German. **Maya Collins**, from Manchester, arrives in Leipzig for a German course in
A1 (*Hallo, ich bin Maya*). From A1 to B1 she works, rents, falls ill, makes friends
and falls in love there. At B2 she is deputy head of her office. At C1 she runs it *and*
starts a part-time Master's, so the Beruf and Hochschule units are two halves of her
week. At C2 she defends her thesis, becomes a German citizen and writes about it. The
last line answers the first. Her friends' and neighbours' chapters carry the units that
are not hers: Leyla buys a pharmacy, Jonas runs a hospital ward and reads what the
Stasi kept on his grandmother, Oma Erika remembers 1989.

*Why one serial.* A reader who wants to know what happens next comes back. The people
carry a learner from a greeting to a works meeting and a seminar paper. And Maya is an
English speaker who moved to Germany, which is the learner's own position, so every
chapter is German they might need next week.

A chapter is a sequence of real genres: dialogues, messages, e-mails, notices, a
contract, minutes, a lecture transcript, a paper, a review, an obituary, a glossary.
Every line has its English, behind a toggle. Tapping a word opens its card (save it, or
practise it) or, for a word that is not a card, its dictionary entry. The chapter header
says how many of its words the learner knows, and how many the course teaches.

### What holds a chapter

`src/data/stories/stories.test.ts` checks every chapter with `check.ts`, which reads it
with the matcher the reader uses:

- **Readable at its level:** 90% or more of its counted words are cards at or below the
  level. Reading without help needs 95–98% of the words known (Hu & Nation 2000; Kremmel
  et al. 2023); a chapter read with taps and an English line can sit a little under it.
- **Built from what came before:** 75% or more are words the course has taught by this
  unit: earlier levels, this level's earlier units, and this chapter's own.
- **Few words from later levels or outside the corpus:** at most six and three. A word
  that lives only inside an idiom the chapter teaches (*Flinte* in *die Flinte ins Korn
  werfen*) is that idiom, not a gap.
- **Teaches eight or more cards** at its level, each found in the text by the matcher
  (a phrase card when one sentence holds all its words), each homed in this unit.
- **A sitting long:** A1 100–320 words, A2 150–420, B1 220–560, B2 260–640, C1 300–720,
  C2 300–760.
- **Names are declared** and used, so *Leipzig* is never counted as German to learn.
- **A writing task:** German and English, at least three phrases to build it from, at
  least four card words to use.

What no script checks is whether the German is good. That is the Head of German's seat
(BOARD.md), which is why chapters stay plain and standard, the way a course book's are.

### Writing a chapter

1. Write it in `src/data/stories/<level>.ts`, in course order.
2. `node scripts/probe/stories.ts <unit>` prints its report: coverage, the words above
   the level or absent, what it teaches. Reword rather than add a word the level lacks.
3. `node scripts/course-index.ts --write`, because the chapter decides where some
   building blocks are taught.
4. `npx vitest run src/data` and read it on the iPhone simulator.

The matcher's known misreadings, which a chapter can only work around, are in BACKLOG.

## C1 — three routes, one line

Language schools split C1: a general course, **business German** (telc Deutsch C1
Beruf; the business courses of the private schools) and **university German** (telc C1
Hochschule, DSH, TestDaF). They share most of what they teach: nominal style,
*Funktionsverbgefüge*, argument, hedging, describing data. Lexi does not make the
learner choose. C1 is one line through all three, six units each, in turn:

| Kern | Beruf | Hochschule |
|---|---|---|
| Nominalstil | Besprechung und Protokoll | Studium |
| Funktionsverbgefüge | Geschäftskorrespondenz | Wissenschaftlich schreiben |
| Argumentieren *(Brücke)* | Karriere und Verhandlung | Referat und Diskussion |
| Grafiken beschreiben *(Brücke)* | Projekte und Teams | Geschichte und Kultur |
| Politik und Gesellschaft | Wirtschaft und Verantwortung | Forschung und Ethik |
| Körper und Seele | Recht und Verträge | Natur und Umwelt |

Never two units of one route in a row; `films.test.ts` holds the balance and the
alternation. **Brücke** (bridge) units teach one skill in both settings side by side:
arguing (*zwar … aber* in a meeting and in a seminar) and describing a chart (a
quarter's turnover and a study's sample). The C1 page names each route and the exams
that test that kind of German. Lexi is affiliated with none of them, and it never says
a learner is ready for one.

Until 2026-11-28 each route had four units, and the work route was the one left
vague: this page named the university's exams and called the work route "telc C1, the
workplace", which is the general exam, and the C1 page named no route at all. Now each
route has six units and is named by what it covers and the exams that test it. Beruf
gained *Projekte und Teams* (deadlines, and the office's English with the articles its
loanwords take) and *Recht und Verträge* (contracts and liability), so it covers what a
business-German course covers: meetings and minutes, letters and complaints,
negotiation, projects, business ethics, contracts. Hochschule gained *Geschichte und
Kultur* and *Natur und Umwelt*; the Kern gained *Politik und Gesellschaft* and *Körper
und Seele*.

A switch (Beides / Beruf / Hochschule) was built and removed on 2026-11-19, before it
shipped, at the owner's direction: a C1 exam and a C1 life both mix the registers, and
the switch invited a learner to skip half of the German they will meet. It stays
removed.

## How a unit gets its words

Not hand-listed, so the plan cannot drift from the corpus (`unitCards` in
`data/course.ts`, whose header has the detail). Every card goes to exactly one unit at
its own level, in this order:

1. The unit that **names** it first: its own `terms`, its film's cards, its chapter's
   `teaches`. A film card more than one level below the unit is **scaffolding** (*Haus*
   and *Tür* in the compound film): shown in the film, taught where it belongs.
2. The unit that lists the card's **sector**, then the unit that claims the sector's
   **theme** (`data/themes.ts`).
3. A **building block** (*machen*, *gut*, *trotzdem*) belongs to no situation, so it is
   taught where the serial first uses it.
4. The building blocks no chapter uses are dealt across the level's units, commonest
   first.

A unit's cards are cut into lessons of at most twelve. A lesson session passes
`course: <unit id>` on its target, which marks the list as chosen: it bypasses the level
filter the way a scanned text's words do. `course.test.ts` asserts that every card has
exactly one home and one lesson.

## The course index

`src/data/course-index.ts` is generated by `node scripts/course-index.ts --write`. It
holds what the course needs from the serial and the films without their text: which
cards each chapter uses (`USES`), each chapter's number, title, length, teaches and task
(`CHAPTERS`), and each film's title, length and named cards (`FILM_INDEX`). The course
is drawn from it, so the level page, a unit page and Heute's Kurs band never wait on a
chapter. The chapters load a level at a time (`stories/load.ts`) and the films in one
chunk (`films/load.ts`), when a unit page opens; the level page fetches all of them
once it has drawn, so a course seen online reads offline, across a deploy too. A deploy
renames the Kurs chunk, and the worker fetches the new one, and any chapter that
changed, the first time the app is opened online after it (`public/sw.js`, *What the
learner held, renamed*). The Kurs chunk is 52.9 KB of
its 64 KB budget. `stories.test.ts` and `films.test.ts` fail while the index is stale.

## Writing a film

A film is data (`src/films/films.ts`) rendered by `components/film/FilmPlayer.tsx`. Beat
kinds (`src/films/types.ts`):

| Beat | Shows | Where its facts come from |
|---|---|---|
| `title` | The idea, in one sentence | Written |
| `words` | Cards dealt one by one | The cards |
| `gender` | Guess a card's article, then the reveal | The card |
| `choice` | Guess between written options | Written — grammar has no card |
| `plural` | Singular → plural, ending and umlaut lit | The cards' `plural` |
| `trap` | A false friend, asked first: the look-alike, the meaning and another trap's meaning; then looks like, means, say instead *(asks since 2026-11-30)* | `lib/falseFriends.ts` |
| `pattern` | How the corpus genders an ending, counted live | `films/measure.ts` over the corpus |
| `compound` | Parts slide together; the article comes from the last | The cards |
| `order` | Sentences stacked so one position lines up | Written |
| `bracket` | An arc between two words: a separable verb, a clause frame | Written |
| `move` | One sentence becomes another; shared words glide | Written |
| `pair` | Two columns — a row reads left → right, or `split` lists | Cards where items are cards |
| `scale` | One meaning at several registers | Written, cards where named |
| `example` | A card's own sentence, the point marked | The card's examples |
| `say` | One written German line and its English | Written |
| `chart` | A small bar chart and the sentence for it | Written |
| `shift` | German beside English, one sound correspondence marked in both (z ↔ t) | `transfer.json`: the English word, the marks and the count |
| `suffix` | German beside English, one Latinate ending marked in both (-ität ↔ -ity) | `suffixPairs` in `films/measure.ts`: the card's own gloss word, and the count of every such pair |
| `laut` | A card, the letters in question and the sound they make *(2026-12-25)* | The card's own IPA; the English comparison is written |
| `outro` | The hand-off to the unit's words | — |

**The contract** (`src/films/films.test.ts`, which fails the suite if any breaks): every
named card exists; gender beats ask only nouns; plurals exist and begin with *die*;
traps are in the false-friends list; every `shift` pair carries its rule in `transfer.json`, marked on both sides; every `suffix` ending holds over ≥ 12 measured pairs, and each shown word's gloss is one of them and its IPA stresses the ending; every pattern's claimed article is the corpus's
majority at ≥ 85% over ≥ 15 nouns; compounds are what they say they are and take the
last part's article; every example quotes a sentence the card really has, marks
included; choices are answerable; a film opens with a title, closes with an outro and
has 5–10 beats; the player imports nothing from the store but `markFilmSeen`.

**A prelude** is a film with no unit, shown before a level's unit 1 (`PRELUDES` in
`data/course.ts`). A1 has two. *Was du schon kannst* is the German an English speaker
already owns; *Wie man es spricht* *(2026-12-25)* is what German letters sound like, read
off the cards' IPA. Both explain how to read every unit after them and so belong to none:
they have no words and no session, and no unit counts them. C1 has the
third, *Das Latein, das du liest*: many of its new words are Latin and French, which
Wiktionary does not call English relatives, so it reads them by their endings instead.

**Before adding a film:** link it from its unit (`film:` in `data/course.ts`), run
`node scripts/course-index.ts --write` and `npm test`, then **play it on the iPhone
simulator** — three layout defects in the first films (wrapped pairs overlapping,
*Weiter* under the tab bar, a tap freezing the slide-in) were found that way.

## Writing a practice sheet

One file a level in `src/data/uebungen/`, one sheet a unit, in the text format described at
the top of `src/lib/uebung.ts`. `src/uebungen.test.ts` is the contract: every unit has a
sheet of eight to ten items; each sheet's own answers are accepted and its wrong options
are not; every accepted order uses the same pieces; a noun's article agrees with its card;
and nine words in ten are at the unit's level or below. Two things no test can see, so
read for them: a second option that is also correct German, and an order that is possible
and not listed.

## The plan

Generated from `data/course.ts` by `node scripts/course-plan.ts --write` on 2026-12-25. Every unit has a film.

### A1

10 units, 151 lessons, 1263 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Hallo!** | Greetings and first words | der, die, das | *Der, die, das* | *Hallo, ich bin Maya* | 22 | 187 |
| 2 | **Familie** | Family and friends | One noun, two forms: the plural | *Einer, viele* | *Fotos von der Familie* | 10 | 73 |
| 3 | **Essen und Trinken** | Food and drink | Compound nouns | *Mittag + Essen* | *Im Café* | 13 | 118 |
| 4 | **Meine Wohnung** | Home and furniture | ein, eine: the article family | *ein, eine, mein, kein* | *Meine Wohnung* | 13 | 111 |
| 5 | **Mein Tag** | Daily routine and time | The verb in position 2 | *Das Verb an Position 2* | *Mayas Tag* | 12 | 102 |
| 6 | **Arbeit und Kurs** | At work and in class | du or Sie | *du oder Sie* | *Der erste Arbeitstag* | 25 | 200 |
| 7 | **Einkaufen** | Shopping and prices | einen: the accusative | *einen, eine, ein* | *Auf dem Markt* | 17 | 154 |
| 8 | **Freizeit** | Free time | gern and können | *gern und können* | *Eine Einladung* | 17 | 146 |
| 9 | **Körper und Gesundheit** | The body and feeling ill | The imperative: Nehmen Sie … | *Nehmen Sie …* | *Maya ist krank* | 8 | 68 |
| 10 | **In der Stadt** | Around town | Questions: W-word, then verb | *Fragen stellen* | *Wo ist der Bahnhof?* | 14 | 104 |

### A2

10 units, 220 lessons, 1802 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Beim Arzt** | At the doctor’s | müssen, sollen, dürfen | *müssen, sollen, dürfen* | *Beim Arzt* | 17 | 137 |
| 2 | **Arbeit und Beruf** | Jobs and workplaces | -in: der Lehrer, die Lehrerin | *Der Lehrer, die Lehrerin* | *Neue Kollegen* | 26 | 220 |
| 3 | **Wohnungssuche** | Finding a flat | Compounds that name things | *Kaltmiete, Nebenkosten* | *Eine neue Wohnung* | 17 | 151 |
| 4 | **Einkaufen und Mode** | Shops, clothes and prices | Comparing: größer, am größten | *billiger, am billigsten* | *Ein Kleid für die Hochzeit* | 20 | 175 |
| 5 | **Was hast du gemacht?** | Talking about the past | Perfekt: haben or sein | *Das Perfekt* | *Was hast du am Wochenende gemacht?* | 22 | 168 |
| 6 | **Feste und Feiern** | Celebrations | Verbs with their preposition | *Verben mit Präposition* | *Die Hochzeit* | 36 | 307 |
| 7 | **Handy und Internet** | Phones and the internet | Loanwords and false friends | *Falsche Freunde* | *Der Bildschirm ist kaputt* | 22 | 179 |
| 8 | **Natur und Wetter** | Nature, animals and weather | Wo? or wohin? | *Wo? Wohin?* | *Wandern im Erzgebirge* | 16 | 122 |
| 9 | **Reisen** | Travel | weil, dass: the verb goes last | *weil und dass* | *Eine Reise an die Ostsee* | 29 | 236 |
| 10 | **Bank und Post** | Banks, post and offices | be-, ver-, er-: prefixes that stay | *be-, ver-, er-* | *Ein Konto eröffnen* | 15 | 107 |

### B1

10 units, 348 lessons, 3166 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Bewerbung** | Applying for work | Nouns and their verbs | *Nomen und ihre Verben* | *Die Bewerbung* | 27 | 229 |
| 2 | **Umwelt und Verkehr** | The environment and getting around | -ung, -heit, -keit: always die | *-ung, -heit, -keit* | *Mit dem Rad zur Arbeit* | 39 | 357 |
| 3 | **Bildung** | School, training, university | Word families | *Wortfamilien* | *Zurück an die Uni?* | 34 | 275 |
| 4 | **Gesund leben** | Healthy living | sich: reflexive verbs | *sich* | *Gesund leben* | 36 | 340 |
| 5 | **Gefühle und Beziehungen** | Feelings, friends and partners | als or wenn | *als oder wenn* | *Mehr als Freunde* | 24 | 228 |
| 6 | **Konsum** | Shopping and advertising | One verb, many prefixes | *Ein Verb, viele Präfixe* | *Kaufen auf Raten?* | 31 | 275 |
| 7 | **Freizeit und Reisen** | Free time, trips and games | The Präteritum: war, hatte, ging | *war, hatte, ging* | *Eine Woche in den Alpen* | 44 | 423 |
| 8 | **Nachrichten** | Following the news | deshalb, trotzdem: connectors | *deshalb, trotzdem* | *Was in der Zeitung steht* | 40 | 368 |
| 9 | **Zusammenleben** | Neighbours and society | Relative clauses: der, die, das again | *Relativsätze* | *Das Hoffest* | 40 | 358 |
| 10 | **Ämter und Herkunft** | Offices, forms and where you come from | Long words, short parts | *Lange Wörter* | *Leylas Weg* | 33 | 313 |

### B2

10 units, 298 lessons, 2509 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Arbeitswelt** | The changing workplace | From verb to noun | *Vom Verb zum Nomen* | *Homeoffice oder Büro?* | 29 | 232 |
| 2 | **Bildung und Wissenschaft** | Learning, science and technology | International endings | *Internationale Endungen* | *Wirkt Werbung?* | 29 | 238 |
| 3 | **Wirtschaft** | Economy and finance | Describing change | *Um oder auf?* | *Die Firma wächst* | 29 | 235 |
| 4 | **Politik** | Politics and elections | The passive: what happens | *Das Passiv* | *Die Wahl* | 27 | 245 |
| 5 | **Leben in der Stadt** | Getting around, living, going out | wegen, trotz, während | *wegen, trotz, während* | *Leipzig verändert sich* | 39 | 321 |
| 6 | **Meinung** | Opinions and debate | Phrases for an opinion | *Meiner Meinung nach* | *Eine Falschmeldung* | 26 | 213 |
| 7 | **Energie und Klima** | Energy and climate | Compounds for ideas | *Wörter für Ideen* | *Das Haus auf dem Land* | 23 | 199 |
| 8 | **Miteinander** | Feelings, relationships, society | je … desto: two-part connectors | *je … desto* | *Neunzig Jahre* | 44 | 396 |
| 9 | **Gesundheitssystem** | The health system | Prepositions that belong to verbs | *Worauf? Darauf.* | *Auf Station* | 24 | 178 |
| 10 | **Kultur und Freizeit** | Art, culture, sport and play | Konjunktiv II: würde, hätte, könnte | *Konjunktiv II* | *Ein Teufel im Anzug* | 28 | 252 |

### C1

18 units, 487 lessons, 4586 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Nominalstil** · *Kern* | How reports and papers sound | weil … → wegen … | *Nominalstil* | *Der Jahresbericht* | 18 | 203 |
| 2 | **Besprechung und Protokoll** · *Beruf* | Meetings and minutes | The words that run a meeting | *In der Besprechung* | *Die Leitungsrunde* | 17 | 171 |
| 3 | **Studium** · *Hochschule* | Lectures, seminars, office hours | The words of a university | *An der Uni* | *Das erste Semester* | 12 | 87 |
| 4 | **Funktionsverbgefüge** · *Kern* | Noun-verb expressions | eine Entscheidung treffen | *Funktionsverbgefüge* | *Eine Entscheidung* | 18 | 174 |
| 5 | **Geschäftskorrespondenz** · *Beruf* | Business letters and complaints | The formal register | *Das formelle Register* | *Eine Beschwerde* | 13 | 117 |
| 6 | **Wissenschaftlich schreiben** · *Hochschule* | Writing a paper | Konjunktiv I for other people’s claims | *Wissenschaftlich schreiben* | *Die Hausarbeit* | 14 | 109 |
| 7 | **Argumentieren** · *Brücke* | Arguing in a meeting and in a seminar | zwar … aber: conceding and countering | *Zwar … aber* | *Zwar …, aber* | 20 | 187 |
| 8 | **Karriere und Verhandlung** · *Beruf* | Career and negotiation | Negotiating politely | *Höflich verhandeln* | *Die Verhandlung* | 15 | 135 |
| 9 | **Referat und Diskussion** · *Hochschule* | Presenting and discussing | Phrases that structure a talk | *Ein Referat gliedern* | *Das Referat* | 13 | 101 |
| 10 | **Grafiken beschreiben** · *Brücke* | A chart at work and at university | steigen, sinken, stagnieren | *Eine Grafik, zwei Welten* | *Die Prognose* | 15 | 154 |
| 11 | **Projekte und Teams** · *Beruf* | Projects, deadlines and the office’s English | das Meeting, die Deadline: loanwords and their articles | *das Meeting, die Deadline* | *Die Deadline* | 25 | 227 |
| 12 | **Geschichte und Kultur** · *Hochschule* | History, art and ideas | The extended participle: die 1989 gefallene Mauer | *Die 1989 gefallene Mauer* | *Der 9. Oktober* | 45 | 456 |
| 13 | **Politik und Gesellschaft** · *Kern* | Politics, the press and public life | soll, will: the claims of others | *Er soll, sie will* | *Was in der Zeitung stand* | 76 | 715 |
| 14 | **Wirtschaft und Verantwortung** · *Beruf* | Business, ethics and digital work | Abstract nouns of responsibility | *Abstrakte Nomen* | *Ein großer Auftrag* | 24 | 218 |
| 15 | **Forschung und Ethik** · *Hochschule* | Research and its ethics | Hedging a claim | *Vorsichtig formulieren* | *Schreibt die Maschine besser?* | 31 | 291 |
| 16 | **Körper und Seele** · *Kern* | Feelings, health and sport | How strongly? Feelings by degree | *Ärger, Wut, Zorn* | *Abschied* | 64 | 584 |
| 17 | **Recht und Verträge** · *Beruf* | Contracts, liability and the law at work | haften für, verstoßen gegen | *verstoßen gegen* | *Der Vertrag* | 41 | 424 |
| 18 | **Natur und Umwelt** · *Hochschule* | Climate, energy and nature as a science | lässt sich, ist zu, -bar | *lässt sich, ist zu, -bar* | *Das Moor* | 26 | 233 |

### C2

8 units, 38 lessons, 289 cards taught (named cards a unit repeats are counted again).

| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |
|---|---|---|---|---|---|---|---|
| 1 | **Redewendungen** | Idioms | Pictures that mean something else | *Redewendungen* | *Die Flinte ins Korn* | 4 | 27 |
| 2 | **Register** | Casual, neutral, formal | kriegen, bekommen, erhalten | *kriegen, bekommen, erhalten* | *Kriegen, bekommen, erhalten* | 4 | 30 |
| 3 | **Wortbildung** | Prefixes and suffixes that carry meaning | -bar and -los | *-bar und -los* | *Was Silben versprechen* | 3 | 24 |
| 4 | **Recht** | The language of law | Legal compounds | *Recht und Gesetz* | *Die Akte* | 7 | 50 |
| 5 | **Finanzwelt** | Markets and the global economy | The register of finance | *Die Sprache der Börse* | *Das Ersparte* | 4 | 25 |
| 6 | **Wissenschaftssprache** | Scientific German | Precision words | *Präzise Wörter* | *Die Verteidigung* | 4 | 36 |
| 7 | **Modalpartikeln** | Small words that set the tone | doch, ja, mal, halt | *Modalpartikeln* | *Doch, ja, mal, halt* | 3 | 27 |
| 8 | **Stil und Ausdruck** | Style and expression | Words for nuance | *Verben des Sagens* | *Zu Hause* | 9 | 70 |

*66 units, 1542 lessons, 66 films, 66 chapters, as of this page.*

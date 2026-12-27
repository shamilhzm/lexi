# Lexi — design system

**This is a living doc.** It describes what is true in `src/` right now and the
rules new work is held to. If the code and this file disagree, one of them is a
bug — say which and fix it. Nothing here is settled by seniority; the useful
version of this document is one you can argue with.

> **And "argue with" includes losing.** *Added 2026-08-26, after this file was
> used to refuse a good idea.*
>
> Shown a folder of screenshots of a well-made vocabulary app, the first response
> was that §1 "forbids borrowing a look from another domain twice" — so nothing
> of its craft could be taken. That is a misreading, and the kind this document is
> most at risk of producing: **a rule written to prevent one specific failure,
> quoted later as a general prohibition.** §1 forbids *pastiche* — wearing another
> identity as a costume. It has never forbidden learning how someone else solved a
> problem well.
>
> The test for whether an outside idea is allowed is not where it came from. It is:
>
> 1. **Does it serve an identity this app already claims?** Warm paper and a serif
>    running head are not borrowed from a vocabulary app; they are what §1's own
>    third tradition — *the printed lexicon* — has been asking for since it was
>    written and not getting.
> 2. **Does it survive measurement?** Taste proposes; contrast ratios dispose.
> 3. **Is it the principle or the costume?** "Recognise a topic by a coloured mark
>    before reading its label" is the principle. Isometric two-tone halftone
>    illustration is the costume. Take the first, never the second.
>
> A rule in this file that cannot be restated as *what it prevents* has stopped
> being a rule and become a habit.

Its ancestor — `archive/DESIGN-REVIEW-2026-07.md`, deleted in the 2026-08-13 docs pass
and recoverable from git history — was a dated critique that mixed a design system with
a go-to-market strategy and framed itself as coming from inside a famous design org.
That framing invited deference instead of argument, which is roughly why one of its
recommendations survived a year longer than it should have (see *Hue discipline*,
below). Its B2B half lives on as [SCHOOL-PITCH.md](SCHOOL-PITCH.md); everything else in
it is either shipped or superseded by this file.

## Contents

- [1. The identity — **das Heft**](#1-the-identity--das-heft-changed-2026-11-26)
- [2. Colour](#2-colour)
- [3. The card is a material, not a colour](#3-the-card-is-a-material-not-a-colour)
- [4. Typography](#4-typography)
- [5. Radius carries hierarchy](#5-radius-carries-hierarchy)
- [6. Composition](#6-composition)
- [7. Motion](#7-motion)
- [8. Two moods, one room](#8-two-moods-one-room)
- [8a. Five destinations, and the first one is a feed](#8a-five-destinations-and-the-first-one-is-a-feed)
- [8b. The scheduler shows its work](#8b-the-scheduler-shows-its-work)
- [8c. Something you can finish](#8c-something-you-can-finish)
- [8d. Progress you can see](#8d-progress-you-can-see-added-2026-09-25)
- [9. Voice](#9-voice)
- [10. Accessibility](#10-accessibility)
- [11. Gotchas that cost us time](#11-gotchas-that-cost-us-time)
- [Verifying a token change](#verifying-a-token-change)
- [12. The shell is the frame; everything else moves inside it](#12-the-shell-is-the-frame-everything-else-moves-inside-it-2026-09-06)
- [13. Pictures: the Heftskizze](#13-pictures-the-heftskizze-2026-12-21)

*Paths checked against `0707fbe` on 2026-12-12 (`node scripts/docs-audit.ts`).*

---

## 1. The identity — **das Heft** *(changed 2026-11-26)*

> **The owner asked for it in one line:** make Lexi unbelievably beautiful and engaging,
> with better taste than the docs. The card box had the right method and the wrong
> object: a Karteikasten is where words are *kept*. The thing a German learner
> *works in* is the **Heft** — the school exercise book — and everything Lexi asks of a
> learner (mark the article, write the plural, sit the paper, get it back corrected)
> already happens in one.

| | In the Heft | In the app |
|---|---|---|
| The paper | an off-white page | `--color-bg` `#f4f1e8`, `--color-card` white; dark is *die Tafel*, the chalkboard: graphite `#16181d` and chalk ink `#efebe0` |
| The ink | the Königsblau of a school fountain pen | `--color-accent` `#2b3ea6` — links, rails, kickers, the heat ramp |
| The highlighter | yellow, for the one thing that matters | `--color-key` `#ffe45e` — the primary key, the active tab, the pressed state. One per screen |
| The article | three highlighters a learner colours der/die/das with | `.swash` + `markColor()`: `--color-mark-der/-die/-das` `#bfe0ff` / `#ffc8de` / `#bdeccd`, always under `--color-mark-ink`, drawn in with `.swash-in` when a word is saved or an article is answered |
| The red pen | corrections | `--color-red` / `--color-red-txt`, a strike-through on a wrong option |
| Squared paper | the maths Heft — and the exam sheet | `.karo`, a 20px grid in `--color-karo` `#d5dde6`: the paper cover and the runner's sheet in Prüfung |
| Ruled paper | the writing Heft, with its red margin | `.lined`: 2rem rules, margin `--color-margin` `#e8a4a0` — the letter in a paper |
| The stamp | the teacher's result | `.stamp`: a rotated double rule, ink speckled by a noise mask, pressed in by `.stamp-in` — quiz and paper verdicts, and *Erledigt* with the date on a finished session *(2026-11-27)*: the stamp a teacher puts on homework that was done, which says nothing about how well. Never on a card |
| The margin note | the teacher's note beside the line | `.heft-note`: a 2px rule in `--color-margin`, text left of it — a trap named beside the text it is about (Jetzt's *halb*) *(2026-11-27)* |

**The type.** **Bricolage Grotesque** (variable, opsz + wght; OFL) for the German and the
page titles — 700 for a headword, 800 for `.display` — because a grotesque with
ink-traps and an optical axis reads like a schoolbook's headings and holds up at 6xl on
a phone; Fraunces was a serif in an app whose subject is a modern language. IBM Plex
Mono stays for data. `lib/fit.ts` was re-measured for the new face (the ADVANCE table).

**Measured by script on 2026-11-26** (the WCAG formula over `src/index.css`; the pins
are in `palette.test.ts`). Light: txt/bg **15.70**, dim/bg **7.22**, dim/panel2 **6.47**,
accent/bg **7.94**, accent/panel2 **7.11**, key-ink/key **13.94**, mark-ink on the three
article highlighters **12.93 / 12.30 / 13.54**, red-txt/bg **6.43**, der/die/das ink on
bg **5.78 / 5.56 / 5.71**. Dark: txt/bg **14.91**, dim/bg **7.92**, accent/bg **9.60**,
key-ink/key **13.44**, mark-ink **10.22 / 9.58 / 11.53**. The gender inks and the CEFR
inks no longer collide (the palette test's known-collision list is empty): A is ochre,
B plum, C graphite.

**What the card box left, kept on purpose.** The key material (a hard edge and a lip),
`Card` for the study surface only, `Band` for grouping, light primary with dark fully
designed, every guard. The revert point for the whole look is the tag
`classic-2026-11-26`.

### The card box *(2026-10-11 → 2026-11-26)* — kept as history

> **The owner asked for it, with two reference folders** — `reference/karteto`
> (a German flashcard app: cream ground, white index cards, the whole screen washing
> green or salmon as you swipe) and `reference/lexi inspopics` (an English vocabulary
> app: charcoal and cream, a teal and a coral, keys with a hard lip, two-tone
> emblems on halftone pads). The preface above says how an outside look is let in:
> serve an identity the app claims, survive measurement, take the principle and
> not the costume. This is how each test was met.

**The idea is the Karteikasten** — the card box German learners have kept their
vocabulary in for a century, and the thing Leitner built spaced repetition out of.
It is the most literal identity this app could have, and both references are
already halfway to it:

| | In the box | In the app |
|---|---|---|
| The ground | the box's cream | `--color-bg` `#faf6e6` (Karteto's ground, a step deeper so white lifts off it) |
| The card | a white index card, lying flat | `--color-card` white, soft contact shadow, a stack under it in Üben |
| The ink | pencil | `--color-txt` charcoal `#2b2b2b`, not blue-black |
| The tabs | coloured *Reiter* that find a section before you read it | **teal** `--color-key` `#93c1c1` and **coral** `--color-coral` `#f39483` — the only colour in the room |
| The keys | — | everything you press has a hard charcoal edge and a lip (`.key`) |
| The verdict | sorting a card forward or back | the whole room washes green or salmon as the card travels |

**What was taken, and what was not.**

- *Taken:* the palette as a system (one neutral ground, two tabs), the key material,
  the swipe wash, the two-tone emblem on a halftone pad, the cream/white/charcoal
  values themselves. These are principles that happen to have exact values.
- *Not taken:* isometric scenes, mid-century editorial illustration, the journey
  map, either app's typefaces. The emblems are this app's own line art
  (`lib/illustration.tsx`) on two flat tabs. Fraunces stays: it is already the serif
  the vocabulary app's headwords are reaching for, with an optical-size axis theirs
  lacks.
- *The preface's own example changes sides.* It called "isometric two-tone halftone"
  the costume. The isometric half still is. A halftone **pad** under a mark is now
  the coral tab's one figurative use — the owner overruled the line, and the rule
  that survives is narrower and better: *borrow a mark system, never a drawing.*

**What the Atlas left behind, kept on purpose.** Light is primary; dark is fully
designed. The token architecture, the AA guard (`palette.test.ts`), the radius
hierarchy, §7 motion, §10 accessibility and §11 gotchas are unchanged in substance.
Aicher's *method* — colour as category, systematic construction — is exactly what
"two tabs and nothing else" is; only his blue went.

**Measured, not eyeballed.** Scripted against every guard before a line of CSS
changed, then pinned: every text pair ≥ 4.5 in both themes; `dim` on `panel2`
5.38 → **5.86**; `accent` on `panel2` 4.62 → **5.08**; `key-ink` on `key` **7.17**.
The teal tab is 2.0:1 on cream and therefore can never be ink: `accent` is the tab
deepened to `#2c6b6b` for text, and `key` is a fill that only ever carries
`key-ink`. On charcoal the tab is light enough to be both.

### The Atlas *(2026-07-28 → 2026-10-11)* — kept as history

> **Changed 2026-07-28.** Lexi looked like a **market terminal** for a year. That
> was never chosen; it was the nearest available reference for "organise a vast
> information space well," reached for by someone whose vocabulary of precedents
> was Salesforce dashboards and the apps on a modern phone. The instinct was
> sound. The reference was borrowed from the wrong domain, and a twelve-persona
> review found it half-built besides — see [PERSONAS.md](PERSONAS.md).

**Why the terminal was wrong here.** A trading terminal is built for *extraction
under time pressure*: scanning **other people's** data for anomalies, in a dim
room, across ten hours. Lexi is *accretion over years* — something of your own,
built slowly, in daylight, **reading text**. Applying the aesthetics of
surveillance to self-cultivation is why a persona said answering correctly "feels
like a spreadsheet": the room was built for watching, and a person trying to grow
something was put inside it.

**What the Atlas is.** Three traditions, one per problem:

| | Tradition | Solves |
|---|---|---|
| The system | **Otl Aicher / HfG Ulm** | a rigorous, humane, *German* visual method |
| The instrument | **cartography** | a large space, partially known, that you move through |
| The desk | **the printed lexicon** | headword · IPA · sense · citation — already the card's content model |

Aicher's Munich 1972 was built so Germany could present itself in "cheerful
colours and democratic forms" — deliberate counter-design to 1936, with an
"apolitical light blue" as its official hue. That is not a surface resemblance:
**the values match.** Systematic, humane, anti-authoritarian, adult without being
cold — the one thing the terminal structurally could not be, since the review's
personas wanted both its seriousness *and* warmth.

It also makes form match subject. An app that teaches German drawing on the
German design tradition *feels like* what it is; a Bloomberg terminal never can.

**Light is primary.** Dark is a real, fully-designed alternate, not an
afterthought — but the default inverted, because all three traditions are
light-ground, because this app is *read*, and because the review measured the
light theme as already carrying better hierarchy than the dark one (the session
card's headline number reads as data on light and as *disabled* on dark).

**The risk is pastiche.** The defence: take the *principles* — colour as
category, grid as structure, white as active space, systematic construction — not
a 1972 costume.

**What survived the change unaltered**, because none of it was ever about the
terminal: the token architecture (still zero hardcoded palette classes and zero
hex literals in `src/`), the two-rooms split, the radius hierarchy, §10
Accessibility in full, and the gotchas in §11.

That identity belongs to the **instrument** (Progress, the heatmap, the
forecast). It is deliberately *not* the whole app: see *Two rooms*.

## 2. Colour

### Tokens

Every colour is a semantic token in `src/index.css`. There are **no** hardcoded
Tailwind palette classes anywhere in `src/`, and it should stay that way.

| Token | Job |
|---|---|
| `--color-bg` | the floor |
| `--color-panel` | chrome surfaces |
| `--color-panel2` | sunken fills, nested rows |
| `--color-card` | **the study surface** — the thing you read from |
| `--color-line` | hairlines |
| `--color-txt` / `--color-dim` | primary / secondary ink |
| `--color-accent` | the brand **ink** — Königsblau (`#2b3ea6` light, `#aebbff` dark) *(2026-11-26; was the teal tab)* |
| `--color-key` / `--color-key-ink` | the yellow highlighter as a **fill** — the primary key, the active tab, a pressed state — and the only ink allowed on it |
| `--color-mark` / `--color-mark-der/-die/-das` / `--color-mark-ink` | the highlighters behind a `.swash`: yellow for a saved word, one per article; fills, never ink |
| `--color-karo` / `--color-margin` | the squared and ruled paper's lines; never ink |
| `--color-coral` | the mark's dot and the og image; never ink |
| `--color-lip` | the hard edge and lip under a key |
| `--color-knew` / `--color-again` | the swipe wash and the two grade keys; never ink |
| `--color-green` / `--color-red` / `--color-red-txt` | gains / losses / AA-safe small red |
| `--color-der` / `--color-die` / `--color-das` | grammatical gender |
| `--color-a1` … `--color-c2` | CEFR ink, deliberately decoupled from status colours |
| `--heat-0…4` / `--heat-ink-0…4` | the five-class coverage ramp, ink paired per class |

### The elevation ramp

Both themes use the **same three-step ramp**, so "raised" means the same thing in
each. Only luminance inverts.

| | light (primary) | dark |
|---|---|---|
| `bg` | `#f4f1e8` | `#16181d` |
| `panel` | `#faf8f2` | `#1c1f25` |
| `panel2` | `#e9e5d8` | `#111317` |
| `card` | `#ffffff` | `#252830` |

*(2026-11-26, the Heft. The card box's values were light `#faf6e6`/`#fdfbf2`/`#efead5`/`#fff`,
dark `#282828`/`#2e2e2e`/`#202020`/`#393939`. The paragraph below is the card box's
reasoning and still holds for the light ramp.)*

Since 2026-10-11 the light steps are small (bg→card **1.08**) and that is
deliberate: Karteto's card is set apart by a shadow, not by a value step, and an
index card lies *on* the box rather than glowing out of it. The guard only requires
the ramp to be monotonic. Dark is neutral charcoal — no blue, no glow, no grid — so
the two tabs are the only colour in either room. *(The Atlas values, for the record:
light `#eeeae3`/`#fbf9f6`/`#e6e1d8`/`#fff`, dark `#101619`/`#192327`/`#0b1013`/`#1f2b30`.)*

### The ground is paper *(changed 2026-08-26)*

The light neutrals were a cool grey-blue — `#e7ecee`, commented "biased toward the
accent". That is a screen colour, and it made the instrument read as a dashboard,
which is the exact thing §1 spent a section retiring. Two of the three traditions
this palette descends from are **ink on paper**, and paper is warm.

**This is not the cream that §2 rejected.** That failure was a nested `.paper`
*scope* carrying its own accent, which swung the brand hue 153° on entering a
card. Here the accent is byte-identical (`#1d6a8c`, hue 198°), it is the global
ground, and no scope overrides anything. The rule that case study produced — *a
nested scope may never change the brand hue* — is untouched and still correct.

It shipped because it measured better, not because it looked nicer:

| pair | cool (was) | paper (is) |
|---|---|---|
| `dim` on `bg` | 5.18 | **5.85** |
| `dim` on `panel` | 5.84 | **6.67** |
| `dim` on `panel2` | 4.74 | **5.38** |
| `dim` on `card` | 6.17 | **7.01** |
| `accent` on `panel2` | 4.62 | 4.62 |
| `accent` on `bg` | 5.05 | 5.01 |
| `txt` on everything | 12.3–16.1 | 12.3–16.0 |

`dim` on `panel2` was the closest pair in the app to failing AA. It is now the
warm palette's comfortable one.

Two pairs move *down* by a rounding error — `accent` on `bg` by 0.04, `txt` by up
to 0.13 while sitting at three times the requirement. They are in the table because
"every other pair: pass" was the first draft of this row and it was true in the way
that hides something. Neither is perceptible; neither approaches the floor. The
guard's tolerance is 0.1 for exactly this reason, and that number is argued in the
test rather than picked.

**One value in this table exists because a test caught it.** The first `panel2`
tried was `#e3ded4`, which put *accent on panel2* at **4.49** — under AA by a
hundredth, on the fill every nested row in the app uses. It was invisible by eye,
and the throwaway script used to design the palette had not tested that pair.
`palette.test.ts` failed on its first run and named it.

Pure white is **reserved for the study surface** in light. Panel and card were
both `#ffffff` for a while, which gave the card exactly 1.00 contrast against the
chrome it sat on — no figure/ground at all.

### Rule: hue discipline

> **A nested scope may change ground and ink. It may never change the brand hue.**

The case study: a `.paper` scope re-skinned the flip card in warm cream. Because
it was authored as a *standalone whole-app theme*, nesting it also nested its
accent — `#38cde8` (hue 189°) became `#8a5300` (hue 36°). A **153° swing**, near
complementary. The speaker button, kicker, "New ·" label and status pip all
inverted cyan→brown on entering a card, and for those seconds it was not the same
product. It also only worked in one theme: 18.4 contrast against the dark room,
**1.07** against the light one, where it read as a stain rather than an object.

Every text pair must clear **4.5:1**, and this is now **enforced by
`src/lib/palette.test.ts`**, not by a snippet at the bottom of this file.

That matters more than it sounds. The rule has been stated here since the file was
written and was checked by *pasting JavaScript into a browser console* — which
means nothing ran it, it could not fail a build, and it survived at least one
whole palette inversion unverified. The test covers `txt` / `dim` / `accent`
against `bg` / `panel` / `panel2` / `card` in **both** themes, and separately pins
the elevation ramp as monotonic so a card can never again sit at 1.00 against the
panel it is on. Both halves are mutation-checked.

**A fade is a new pair.** `text-dim/80` or `opacity-70` on ink renders below the
token pair the test passed, and no token test can see it. On 2026-11-20 seven such
sites read 2.90–4.15:1. Make a quieter line with size, weight or face (`text-2xs`,
`font-normal`, mono), never with alpha. `src/lib/design-rules.test.ts` refuses a fade
on ink, and lists the three it allows (a disabled control, the voiceless speaker,
the speaking drill's look-ahead) with the reason for each.

## 3. The card is a material, not a colour

The study surface sits only ~1.05–1.07 luminance steps above its panel. Luminance
alone cannot carry that — which is precisely what tempted the cream. Four things
carry it instead, none of them hue:

1. **Grain.** A neutral `feTurbulence` noise, `background-blend-mode: soft-light`,
   composited into the card's own surface. It lightens where the ground is light
   and darkens where it's dark, so one texture serves both themes.
   It is a **background layer, not a pseudo-element overlay** — an overlay with
   `mix-blend-mode` paints on top of the text and quietly modulates the headword.
2. **Radius.** `rounded-lg` (16px), one step above every control.
3. **Elevation.** A deeper drop than a panel, plus a top-light inset.
4. **The serif headword** — Fraunces, `font-optical-sizing: auto`.

### Rule: a status colour is a mark, never a ground

> **Green means "you got this right." It may ink a word, rule an edge, or label a
> block. It may not fill a surface the learner hasn't been graded on yet.**

The flip card's back face used to set `background: var(--color-green-d)` inline —
which also meant it never applied `.bg-card`, so it had no grain and no top-light
gradient. Turning the card over changed what it was made of, and painted a verdict
across a card you might be about to fail. It also collided with the drills, where
the same fill means "correct answer" two seconds later.

The back is now the same material as the front, marked with a 4px green edge rule,
a green `ANSWER` kicker, and the translation in green ink. Verify by sampling
`background-color` and `background-image` on both `.flip-face` elements: they must
match.

### The front presents; the back is read

The front is centred — it shows one object. The back is flush-left on a single
gutter, because it is a dictionary entry you read: hairline-separated blocks, mono
labels (`SYN` / `OPP`), the English indented under its German. That asymmetry is
deliberate and replaces an accidental one — the old face was `items-center` with a
`text-left` examples block and centred synonyms, three alignments in 400px.

Reading faces start at the top. `justify-center` with `overflow-y-auto` scrolls
from the middle and clips silently, which is what a C1 card (definition + two
bilingual examples + synonyms + antonyms) did.

## 4. Typography

> *Changed 2026-11-26:* **Bricolage Grotesque** replaced Fraunces as the German and the
> page title — 700 for `.headword`, 800 for `.display` (§1). Read every "Fraunces" below
> as Bricolage; the reasoning about where the display face goes is unchanged, and the
> fit table in `lib/fit.ts` was re-measured for it.

Self-hosted, so the identity survives offline and is identical on every OS.
Previously `--font-mono` resolved to SF Mono on macOS, Consolas on Windows and
Roboto Mono on Android — the terminal look only actually existed on a Mac.

| Role | Face | Where |
|---|---|---|
| Data | **IBM Plex Mono** (400/700) | every stat, CEFR badge, numeral, interval |
| Kicker | system sans, semibold, tracked caps | `ui/Kicker` — *was mono until 2026-10-11; a kicker is a label, not a measurement* |
| UI | system sans | body, labels, controls, **section headings** |
| The German | **Bricolage Grotesque** variable, 700 | `.headword` — the flip faces **and the exercise prompt** |
| The page title | **Bricolage Grotesque** variable, 800 | `.display` — one per surface |

`.headword` was scoped to the flip faces alone: two lines per screen, on the app's
only warm typeface, while the German being *tested* was set in system sans. The
prompt is a headword too. Fraunces is what makes German read as the subject of the
app rather than as data inside it, so it goes wherever the German is the point.

### `.display` — the running head *(added 2026-08-26)*

Every page title in the app was **system sans at 20px**, which is the register of
an admin panel. §1's third tradition is *the printed lexicon*, and a lexicon sets
its running heads in the same serif as its headwords — so the app was claiming an
identity in prose that its own type never expressed.

Page titles are now Fraunces at `text-3xl`/`4xl`. The rule, and its boundary:

> **Serif is the app speaking. Sans is the app labelling.**
> `h1` page titles and the German get Fraunces. `h2` section headings, rows,
> chips and controls stay sans.

**It does not dilute "Fraunces means German."** §9 already requires surfaces to be
named with German nouns — *Wortschatz*, *Üben*, *Lesen*, *Heute*, *Drucken*, *Dein
Wortschatz* — so the face still lands on German almost everywhere it appears. The
three English exceptions (*Progress*, *Profile*, *Tests*) are the ones §9 has not
got to yet, which is a naming question, not a type one.

`font-optical-sizing: auto` is the point of the variable face and applies here for
the same reason it does on the headword: at 26–34px Fraunces draws with higher
contrast and tighter joins than the same face scaled up from caption size.

**Mono means data.** If it isn't a measurement, it isn't mono. Eleven tracked-caps
labels were still mono on 2026-11-15, the session card's front among them — the same
three words changed face when the card was turned. `lib/design-rules.test.ts` now
refuses `font-mono` beside `uppercase` in any class string.

### A headword shrinks before it breaks *(2026-11-15)*

German compounds are long and a phone is narrow. At the ramp's display sizes on a
390pt phone, 758 feed headwords, 410 session-card headwords and 138 entry headwords
were wider than their measure, and `break-words` cut each one at whichever letter ran
out of room — *der Bundespräsiden / t*.

> **A word is one object.** Set it smaller until it fits; past a floor, break it where
> German does — at a syllable, with a hyphen. Never at an arbitrary letter.

`.hw-fit` does the first with `clamp(72% of size, 100cqi / widest-run-in-em, size)`
inside a `.hw-box` container, and `hyphens: auto` with `lang="de"` does the second.
`lib/fit.ts` supplies the widest run, from the display face's advance widths
**measured at 40px** — Fraunces's optical-size axis makes it 16–17% wider per em at
display sizes than at 100px. `GenderTerm fit` and the drill `Prompt`'s `fit` use it;
anything else that sets a single German word large should too.

### Gender ink goes on the article

The colour is for *der/die/das*, so it marks the article and nothing else — on the
card, the entry, the drills, search, saved words and the reader alike (`GenderTerm`,
`InkedArticle`). A row that coloured the whole noun said less, not more: the article,
the one mark the colour exists for, was no more marked than the word.

The ramp in `@theme` (`--text-2xs` … `--text-6xl`) is the **only** set of sizes.
No arbitrary `text-[…]`.

## 5. Radius carries hierarchy

| Radius | Means |
|---|---|
| `rounded-lg` (16px) | a **surface you read** — or a tile-sized key |
| `rounded-key` (28px) | a **key you press** (buttons, options, grade keys) — a full pill at any default height, a rounded rectangle once large text makes the key taller than 56px *(2026-10-16; was `rounded-full`, which turned a tall narrow key into a circle its word ran past)* |
| `rounded-full` | a chip, and fixed-height pills that cannot grow |
| `rounded-md` (10px) | a row nested inside a surface |

**Since 2026-10-11 the material says "press", not the radius.** A key (`.key`,
index.css) has a 1.5px charcoal edge and a 3px lip that disappears under the thumb;
a card has a soft shadow and no edge. A Themen tile is `rounded-lg` because it holds
a picture, and is still unmistakably a key. `.key` lives in `@layer components` so a
verdict utility (`border-green`) on an answered option still wins.

Before this rule everything was 10px and `--radius-lg` was used zero times, so
nothing read as more important than anything else.

## 6. Composition

Shared primitives live in `src/components/ui/`: `Button`, `IconButton`, `Card`,
`Chip`, `Kicker`. Reach for these before writing a class string. The tokens were
always consistent; it was the *composition* that drifted — eight variants of the
primary button, nine card paddings, five chip paddings.

Touch targets are **44×44 minimum** (`IconButton` enforces it; use `pull` to keep
a big target from inflating a tight row).

## 7. Motion

"Motion should explain, not decorate" was the whole of this section for a year,
and it got *applied* as "motion should be minimal" — a different rule. The result:
the session player and the recap got real craft, and the instrument room got
nothing. Below is a system rather than a restraint.

### The safety rule (rewritten — the old one was wrong)

> **An entrance may animate `transform`. It may never animate `opacity`, or scale
> to zero, on anything that holds content.**

The previous rule said no fill-mode was sufficient. It isn't. **A stalled
animation sits on its `from` frame** — so `from { opacity: 0 }` renders nothing
whether or not a fill-mode is set. That is not theoretical: the route container
was caught holding **1,769px of fully laid-out Progress at `opacity: 0`**, enter
transform frozen mid-flight, because a hash change landed while the tab was
backgrounded and rAF was throttled.

`.bar-grow` and `.node-in` were cited *in this document* as the safe pattern and
had the same defect (`scaleY(0)`, `opacity: 0`). All five entrances are now
transform-only: worst case is content 8px low, or at 94%, or a bar at 8% height —
always visible. Verify with a paused probe, which is the real test:

```js
const p = document.createElement('div');
p.className = 'route-in'; p.style.animationPlayState = 'paused';
document.body.appendChild(p);
getComputedStyle(p).opacity; // must be "1"
```

### The corollary (found 2026-08-05, by measuring instead of reasoning)

> **An entrance may translate. It must not *scale* a subtree that contains sized
> touch targets.**

Transform-only is necessary and **not sufficient**. It guarantees a stalled
entrance stays *visible*; it says nothing about whether the resting geometry is
correct — and a scale applies to the entire subtree.

`.desk-in` scaled from `.985`. Caught in a coarse-pointer viewport with animations
stalled (`playState: "running"`, `currentTime` pinned at 0 two minutes after load),
the desk sat on its `from` frame indefinitely, and **every 44px control inside the
session rendered at 43.34px** — the five chrome `IconButton`s included. Their
computed CSS read `width: 44px` throughout; only `getBoundingClientRect` disagreed.
So §6's "IconButton enforces 44×44" was false on the app's primary surface, and no
amount of reading the CSS would have shown it.

The fix cost nothing, which is the tell: **1.5% is below the perceptual threshold**
— the same fact that moved `.tile-in` off 1.5% to 6%. It was an animation nobody
could see that shrank every target in the session whenever it stalled. `.desk-in`
now translates 6px.

**`.card-in` had the same defect and kept it for ten days** *(fixed 2026-08-15)*.
`@keyframes cardin` still read `translateX(…) scale(.985)` after `deskin` had been
reduced to a pure translate — and it wraps the flip card, the most interactive
subtree in the app, holding the 44px pronunciation button and the graded speaker
controls. The rule was written, the guard in `review-structure.test.ts` was written,
and its list read `['routein', 'deskin']`. **A guard that enumerates its subjects is
only as strong as the enumeration**; the list now includes `cardin` and must gain a
name whenever an entrance is added over interactive content.

Verified under the real failure condition rather than by reading the CSS: with the
document timeline stopped (`cardin` at `playState: "running"`, `currentTime: 0`), the
`from` frame now computes to `matrix(1, 0, 0, 1, 0, 0)` and every sized control in the
session renders at exactly its CSS width — the pronunciation button at **44.00×44.00**
where it measured 43.34. A frozen timeline is an excellent test rig for this rule: it
*is* the stall.

`.tile-in` and `.node-in` keep their scales: they scale the target *itself* rather
than a container of targets, both are far larger than 44px, and both are
perceptible animations doing real work. `.bar-grow` animates a chart bar, which is
not a control at all.

Guarded in `views/review-structure.test.ts`, mutation-checked. **The lesson worth
keeping:** the first version of this rule was derived by reasoning about
fill-modes, and was wrong. The second was derived by reasoning about visibility,
and was incomplete. Both gaps were found by measuring rendered geometry under the
failure condition — a paused probe for the first, a stalled tab for this one.

### The scale

One easing, `cubic-bezier(.32,.72,0,1)`, at three weights. If a duration isn't on
this scale, it needs a reason.

| Tier | Duration | For |
|---|---|---|
| **micro** | 80–120ms | press, toggle, hover — feedback you feel, not watch |
| **transition** | 200–320ms | route (`.route-in` 200), desk (`.desk-in` 280), panels |
| **narrative** | 400–700ms | tiles (`.tile-in` 420), recap, milestones, a chart's first paint |

### Continuity

> **Two views showing the same object transform that object. They do not
> cross-fade.**

Navigation went visible → invisible → visible, which is why the app read as a
slideshow of states rather than one place. **Built 2026-08-13** for the case that
most obviously wanted it: the heatmap tile → sector drill-down. Tapping a group
expands that group's own frame from the tile into the panel that holds its
sectors, so the second set visibly lives *inside* the first.

One rule came out of building it, and it is the third correction this section has
needed:

> **A `layout` animation may not drive a control. Put the shared element on
> something inert, and give it a timer backstop.**

Everything above protects a stalled animation by making its resting frame the
correct one. A framer `layout` animation cannot be protected that way, because
the transform *is* the mechanism — there is no resting frame to fall back to.
Measured in a hidden tab: rAF throttles, the projection freezes on its `from`
transform (`matrix(0.254, 0, 0, 0.936, -399.5, 0)`), `getAnimations()` is empty,
and it sits there indefinitely while the layout box is already correct.

So the shared element is a decorative outline rather than the tile itself — a
frozen projection then misplaces decoration, not a 44px target — and a
`setTimeout` past the duration clears the transform, which works because timers
keep running when rAF does not. That is the same backstop `CountUp` already runs,
for the same reason. Guarded in `views/karte-motion.test.ts`.

### Data change

> **A number or area that changed because the learner did something animates from
> its old value.**

`CountUp` fired only in the recap, so the number that moves for exactly one
reason — the learner studied — sat there already changed on every surface that
showed it.

**Built 2026-08-13 for the headline on Today**, which is the first number a
learner sees each day and the one a session moves. It counts from what *Today*
last showed, tracked separately from the map's own last-seen: `markSeen` fires
when the treemap paints, so a shared number would let whichever surface you
opened first eat the change and leave the other silently already moved. Each
surface reports it once, on its own terms. Pinned in `store-seen.test.ts`.

*Still open:* the treemap tile's **percentage** does not count up — the tile
animates its *colour* across a class boundary and its number snaps. That is the
remaining half of this rule.

### Still true

- Everything obeys `prefers-reduced-motion`, including route transitions.
- Motion should explain, not decorate. The graded card leaves in the direction it
  was judged; that is the standard to match.

### Films *(2026-11-19)*

The course's films (`components/film/FilmPlayer.tsx`) are the most animated surface in
the app, and they keep §7's safety rule literally:

- **Beats translate in** (`x: 18 → 0`, a spring) and never fade or scale from zero; a
  stalled animation leaves every word visible and every key full-size. Rows stagger by
  0.08–0.15 s. Bars (pattern counts, charts) grow from `scaleX/scaleY 0.08`, the one
  non-zero start the rule allows.
- **The controls never scroll away.** *Weiter* lives in `Layer`'s `footer`, positioned
  against the layer box — not `sticky` inside the padded scroller, which on iOS Safari
  cleared the bar twice (LESSONS).
- **A layer is draggable only once it has arrived** — a tap during the slide-in used to
  freeze it.
- **Plural *die* is set in plain ink.** The plural article is not the feminine one, and
  pink would teach that it is.
- **Phrases are not headwords.** A pair item that is a card is set in the display face in
  its gender ink; a clause is set in the text face, because Fraunces at headword size
  turns a clause into a tower.
- **A guess holds the film.** Gender and choice beats disable *Weiter* ("Guess first")
  until answered; nothing is graded.

### The save, made visible *(2026-11-27)*

Saving is the one instruction the feed takes, and it happened in place: the bookmark
filled, the word went yellow, and where the word went was a sentence nobody read. Now
the loop is shown as it happens.

- **The word flies to Üben** (`lib/flight.ts`, narrative tier, 560ms). A copy of the
  highlighted word lifts off the headword and drops into Üben's tab icon, scaling to
  0.28 on the way. It is a copy (aria-hidden, `pointer-events: none`, removed on
  landing), so the headword stays put and stays yellow. It is transform-only with no
  fade, so a stalled frame shows a word in mid-air, never a missing one. A timer removes
  it if a hidden page holds the animation. Reduced motion skips the trip; the save is
  the same. *Save these* in Jetzt sends each word 70ms after the last.
- **The tab takes it** (`.tab-receive`, transition tier, 240ms): a 3px dip and back.
  At 120ms the dip was over before the eye had followed the word down.
- **The greeting rises in layers** (`.greet-in`, 600ms). The welcome's three lines rise
  18, 12 and 6px over the same duration and start together, so the depth comes from
  distance, not from a stagger that would hold the bottom line back.
- **A finished session is stamped**, not ticked. The recap's green check entered from
  `scale(.4)` and `opacity: 0`, which is the entrance the safety rule above forbids,
  and the motion test carried an exemption for it. It is now *Erledigt* with the date,
  pressed in by `.stamp-in`, and the exemption is gone.

### Reactions: the paper answers *(2026-12-27)*

The owner asked for Lexi to come closer to Duolingo's level of animation. What Duolingo
animates is mostly *replies*: every press, answer and finish gets one at once. Lexi had
good motion between places and almost none in reply. Reactions are that missing kind. They
live in `src/lively.css`, `lib/lively.ts` (`components/Snips.tsx`) and
`components/GansWalk.tsx`.

| The learner | The paper |
|---|---|
| answers right | the key hops, the tick is written, paper snips fly from it (in the article's own pen for a gender question) |
| answers wrong | the key shakes its head once, and nothing more |
| recalls a card | snips from the card's edge, and the session's bar springs on. A word just met moves only the bar: it was shown, not recalled |
| finishes a session, passes a test, finds a level | the stamp comes down, the page takes the blow, forty snips fly, and Gans walks in (an exam paper gets all but Gans) |
| saves a word | the bookmark hops and throws yellow snips, as the word flies to Üben |
| arrives somewhere | the tab's icon does what it pictures; the page's rows rise from different depths; rings and bars grow |
| scrolls the feed | the picture leans upright and each line catches up with the one above |
| wonders what is next | the suggested step nods three times and a light crosses its key twice |

- **A reaction starts and ends at rest.** Its keyframes have no `from`, so a stalled one
  leaves everything where it belongs. An arrival may have a `from`, and then the safety
  rule above holds: it moves, it never fades, and it never scales a control.
- **A second easing, for reactions only:** `--spring` (`cubic-bezier(.3, 1.7, .5, 1)`)
  overshoots once. What travels keeps the one easing of the scale.
- **Nothing loops for ever, and nothing waits.** The longest is over in under five seconds,
  no reaction delays the next question, and none is on the boot path.
- **A reaction may not claim more than the event did.** No snips for a self-grade on a
  first sight, none for a session skipped to its end, none for a failed test.
- **Reduced motion gets none of it**, and the same page. `lib/lively.test.ts` holds all
  of this except the last sentence of the rule before, which is the caller's to keep.

## 8. Two moods, one room

> **Rewritten 2026-09-05.** This section was called *Two rooms* and its rule was that
> the session is an **early return** in `App.tsx` — full-bleed, no navigation, nothing
> from the instrument following you in.
>
> **That rule died the day the session became the app's front door.** The default route
> is the card now (see VISION § the refocus): a learner opens Lexi and lands there, and
> **a room the app opens into cannot be a room you have to know how to leave.** The
> early return would have shipped a first screen with no navigation on it at all.
>
> The observation underneath the rule was right, and it survives — it was just about
> *density*, not about chrome:

One aesthetic cannot serve two opposite activities.

| | Scanning | Meeting a word |
|---|---|---|
| Where | Themen, Fortschritt | the feed, the session |
| Wants | density, comparison, many things at once | calm, focus, one object |
| Gets | mono, hairlines, tiles, tabular numerals, a wide column | one 100%-height slot, generous air, the serif headword |

All of it renders inside the same shell, and the difference is carried by **the content
column and the type**, not by the presence or absence of navigation. The bars cost ~52px
at the top and ~56px at the bottom on a phone, and every good vocabulary app pays that
willingly, because the alternative is a dead end.

What does *not* change: **nothing competes with the word.** The streak and the day's goal
sit in the top bar at the size of a caption, the word owns the vertical centre of the
viewport, and no number on either study surface is bigger than the German on it.

### 8·1 Liquid Glass — the chrome material

*Added 2026-09-05, following Apple's iOS 26 material, on an iPhone 16 Pro Max.*

**The rule the material comes with: glass is for chrome, paper is for content.**
iOS 26 makes the *floating* layer translucent — bars, tab bars, pills, sheets — and
leaves the layer you read opaque. A definition set over a moving background is a
definition you read twice. So `.glass` is worn by the top bar, the tab bar, the IPA
pill and the sheet's close button, and **never by `ui/Card`**.

It introduces no colour. `--glass` is a `color-mix` of `--color-panel` with
transparency, so §2's hue discipline is untouched: what is new is a *transparency* of a
token that already existed.

Three parts, and the third is the one people skip:

1. **`color-mix` of the panel colour**, so it inherits the theme rather than being a
   second grey nobody maintains.
2. **`backdrop-filter: blur(22px) saturate(180%)`.** The saturation is what makes it read
   as glass rather than fog — it lifts the colour of what is behind, which is what a lens
   does.
3. **A specular rim**: `inset 0 1px 0` of light on the top edge, and a soft shadow below.
   Without it the element is a blurry rectangle; with it, it is an object with thickness.

**The bars had to become overlays for any of this to be real.** They were flex siblings
of the content, which means a translucent bar with *nothing behind it* — a grey
rectangle. They are `absolute` now and the content pays for them in scroll padding, so a
headword passes **under** the glass instead of stopping at it. `--bar-t` / `--bar-b` on
the shell are the two numbers that keep the bars, the padding and the feed's slot height
agreeing.

**Two alphas, both measured, neither chosen by eye.** Light 78%, dark 82% — dark needs
more because a dark ground has less luminance to lend and the same alpha reads as a
smear. `palette.test.ts` composites each alpha over both grounds a bar ever sits on (the
page, and a card) and asserts `dim`, `txt` and `accent` clear AA on all four. **The alpha
is a contrast decision wearing a taste decision's clothes**, and it gets the same guard
every other pair in that file gets.

**Two fallbacks, in order.** No `backdrop-filter` (older Firefox, some webviews) → the
bar goes opaque, because a translucent panel with nothing blurring behind it is not a
weaker glass, it is unreadable type over a moving word. Then
`prefers-reduced-transparency: reduce` → opaque as well, because that is a real
accessibility setting and not a preference about taste.

**Radii are capsules where the shape allows and concentric otherwise.** `--radius-xl`
(22px) is the container step this added: a floating bar wants a radius that reads as *an
object resting on the page* rather than a panel let into it, and 16px at 430px wide does
not. A 10px control inset 6px inside a 22px container shares its centre.

#### 8·1·1 A bar materialises *(2026-09-06)*

**Glass over a flat ground is not glass.** `backdrop-filter` on an unmoving colour
returns that same colour, so on the warm paper theme the two bars were opaque panels
wearing a blur with nothing to blur — the material was costing a compositor layer and
paying back nothing. A persona pass on a real phone found it by the only route available:
it *looked* fine in dark, where the fill differs enough from the ground to fake it, and
inert in light, which is the theme that ships.

So the bars now do what every iOS bar does. `.glass-bar` — worn by the top bar and the
tab capsule, and by nothing else — is **nearly transparent while the content is at the
top and materialises as it slides underneath**, driven by `data-scrolled` on `<html>`.
The material stops being decoration and becomes information: it means *there is more
above this*.

Three rules came out of building it:

- **Receding is not vanishing.** The first values (30% fill, no edge) dissolved the tab
  capsule far enough that it stopped reading as pressable, which trades a real affordance
  for an effect. 55% and a quarter-strength edge moves visibly under the finger and is
  never in doubt at rest.
- **Repoint a variable, never restate a colour.** `--glass-full` / `--glass-edge-full` /
  `--glass-blur-full` are the engaged values; `--glass` and friends alias them, and
  `.glass-bar` swaps the alias. `--glass: initial` was the first attempt and is a trap —
  on an unregistered custom property it resolves to guaranteed-invalid, not to the
  inherited value, so the bar loses its background entirely.
- **Do not transition `backdrop-filter`.** Animating a blur radius is the one thing that
  reliably drops frames on a phone. The fill and the edge carry the change; the blur
  steps.

**The rim needed a second hairline.** A pane lit only from the top is a piece of paper
with a highlight on it — glass has thickness, so its lower inner edge sits in its own
shadow. `--glass-underside` is one pixel and it is most of what separates *translucent
rectangle* from *object*. On dark it inverts: there is no ambient light below to occlude,
so thickness reads as the far edge catching the same highlight more weakly.

`--glass-sheen` is a linear top-down wash, not a radial hotspot: a capsule is an extruded
cylinder, and a radial highlight reads as a bubble, which is a different material.

The tab bar's selected state moved with the material: it was a 2px rule across the top
edge, and a capsule has no top edge. The active tab now sits in its own recessed capsule
— which is also the honest signal, because it is *a place you are*, not a boundary.

### 8·2 The feed has no chrome of its own

The reference app floats three round controls and a goal pill over its feed. Lexi does
not, and the reason is that Lexi *has* an app bar and that app bar is 52px: a second row
of floating controls over the word would be two rows of chrome for one word, which is
the density this surface exists to refuse. The day's goal lives in `TopBar`, where it is
the only thing in the bar that changes; the level filter lives on Fortschritt beside the
level strip it belongs to.

The rules the feed does own:

- **`snap-y snap-mandatory` with `snap-always`.** The premise is that a word owns the
  screen, so a rest position halfway between two of them is a screen with two half-words
  on it — and `snap-always` is what stops a fast flick skating past four words, which on
  a feed whose unit is "a word you met" is the same defect as skipping cards.
- **`content-visibility: auto` on every slot,** with a real `contain-intrinsic-size`. A
  6,500-slot feed is otherwise 6,500 layout boxes for one visible word.
- **No scrollbar.** Not decoration: the track reports the length of a list nobody is
  meant to be measuring, and on 6,500 slots it renders as a sliver saying *you have made
  no progress*.

> **Corrected 2026-08-27.** This passage read *"the terminal metaphor is earned in
> the instrument"*, and the table above promised the instrument **"the terminal:
> mono, cool, hairlines, nav, ticker."* §1 retired the market terminal on
> 2026-07-28 as borrowed from the wrong domain. **The document contradicted itself
> for a month, and the contradiction was load-bearing:** a scrolling ticker of
> coverage percentages — whose own header said it streamed symbols "the way a
> market terminal" does — and a treemap view named `Markt`, "die Wörterbörse",
> both survived by pointing at §8 while §1 said they should not exist. Both are
> gone; the treemap is `Karte`.
>
> What §8 was reaching for is real and survives without the word: the instrument is
> **dense, mono, cool and comparative**, because scanning wants that. That is a
> description of a *room*, not a licence to borrow a trading floor's furniture.

## 8a. Five destinations, and the first one is a feed

> **Changed 2026-12-25.** Üben has a third part, **Plan** (`#/plan`): *Heute | Kurs | Plan*.
> The session asks what is due, the course what comes next, and the plan what a date asks of
> a day. The switch keeps its place and its rules. The **Bibliothek** (`#/bibliothek`) is a
> page of the course, opened from a band under its units and from the plan's *Lesen*.
> Three new materials, all of them things in a school bag: **cloth spines** on a board (one
> cloth a kind of book, the same in both themes; the label on a spine has one meaning, the
> words a reader has met in every hundred; an open book carries a yellow ribbon), the
> **ruler** that measures the way to a level, and the **practice sheet**, squared paper with
> a number in the red margin, where a slip is struck out in red pen and the right word stands
> beside it in the highlighter. Their CSS is lazy, with their views.

> **Changed 2026-11-27.** Still five doors, and two of them changed shape. **Üben has two
> halves**: *Heute*, the session the scheduler builds, and *Kurs*, the course
> (`#/kurs/<level>`). Üben now answers two questions: *test me on what I've met* and
> *take me through my level*. A tab control (`UebenSwitch`) moves between the halves and
> replaces the history entry instead of pushing one. It is a control, not a swipe,
> because a second horizontal axis would break the gesture grammar. It sits at the same
> height on both halves, and the tab bar lights Üben inside the course. **Themen is for
> browsing** again: decks, the word map and the scanner. **The feed has a Wortbau slot**
> (position 8, then every 12): two cards joined into a compound after the learner
> guesses. It never grades (VISION, *Wortbau*).

> **Changed 2026-11-26.** **Prüfung** joins as the fifth: *what does my level look like on
> paper?* It is a room the learner chooses to enter, like the four, and it grades nothing
> the scheduler reads — so it does not compete with Üben for the day's twenty minutes, it
> answers a different question. The bottom bar holds five at 375px.

> **Changed 2026-09-05.** This section said three, then four, then five, and now four
> again — and the set is not any of the old ones. The rule never changed; what changed
> is what the app is for (VISION § the refocus), and therefore which questions count.
>
> | | Answers |
> |---|---|
> | **Wörter** | show me German words. The feed, and the default route. |
> | **Themen** | what words are there / what does this one mean? |
> | **Üben** | test me on what I've met. |
> | **Fortschritt** | how far have I come, and what do I keep missing? |
>
> **Wörter and Üben are two halves of one loop and are deliberately not one tab.**
> Browsing asks nothing of you and testing asks everything, and a single door onto both
> would have to guess which mood you are in. The bookmark is what connects them.
>
> **There is no Start button anywhere in the app**, and that is the strongest form of
> the rule below: a destination whose job was to launch a session is a session you have
> not started yet. `Heute` — a greeting, a date, a streak, a level strip, a goal line, a
> backlog bar, a queued count, three time budgets and a Start button — was deleted by
> going where its button went.
>
> Four tabs at 375px is ~94px each, which is why the labels can be the German surface
> names in full (*Wörter · Themen · Üben · Fortschritt*) rather than one clipped English
> word. The five-tab set had *Words* in the bar and *Wortschatz* on the page it opened,
> which taught nothing and matched nothing.
>
> *The 2026-08-26 note that used to head this section — arguing the set up from three to
> five — is preserved below, because the reasoning is still the right reasoning and it
> is worth seeing it reach a different answer under a different goal.*

### What the three-destination rule got right, and where it went wrong

The rule is unchanged and still the only one that matters:

> **One destination per question a learner actually asks. Not one per module in
> `store.ts`.**

The IA it replaced deserved replacing — Home / Explore / Grammar / Stats, with Decks and
Wortkarte underneath Explore and a KPI strip riding on one of them, was nine places
answering four questions, and `Explore.tsx` had to hand-roll a back-stack because the
router didn't model the depth.

**But three doors did not make the app three places.** It made it three doors with
everything else *behind* them, and the measure of that is what a learner had to guess:

| What | Where it actually lived | Taps from cold |
|---|---|---|
| The comprehension meter — *the flagship*, BACKLOG Now #2 | a card inside a **collapsed accordion** on Today | 3 |
| Lesen, the reading list | the same accordion | 2 |
| The lexicon — 6,622 cards, 274 decks | `#/progress/decks/<group>` | 2, via the page that measures you |
| Looking a word up | **did not exist** | — |
| Grammar | an accordion on Today **and** the Library tab | 2 / 1 |
| One typing game | its own tab, alone | 1 |

Today carried **twelve stacked cards**, two of which were disclosure triangles hiding a
whole feature each. That is not density; density is Progress, where everything visible is
information. An accordion on the home screen is a destination the designer could not
place, and the cost lands on the learner who does not know it is there.

### The five, and the question each answers

| Destination | The question | Absorbs |
|---|---|---|
| **Today** | what do I do now? | the briefing, the path, the goal, the one Start button |
| **Words** | what words are there / what does this one mean? | search, the theme index, decks, the word map |
| **Practice** | drill me on something specific | **the journey** — six chapters, one node per grammar concept — plus quick drills, Redemittel, the exam paper, worksheets, Tipprennen |
| **Read** | give me real German | the reading list and the comprehension meter, side by side |
| **Progress** | how am I doing? | the heatmap, trends, blind spots, finished sectors, the observatory |

Five is also what the furniture holds: at 375px each tab gets 75px, which fits a 19px
icon over a `text-2xs` label — verified rendered, not computed. The nav labels are one
word each for that reason. Above `md` the same five sit in the top bar beside the mark,
*Start session* and the avatar; the breakpoint moved `sm`→`md` when the set grew, because
a navigation that wraps is worse than one that delegates to the bottom bar.

### The rules that came out of it

> **A destination is a place, not a resume.** Tapping *Words* goes to the index, never to
> whatever deck you were last inside. `go()` resets the sub-route.

> **Browsing is not self-assessment.** A learner opening *Essen* wants to see what it
> teaches. Filing the corpus under Progress made the only route to it run through the
> page that measures you, and left Progress answering two questions under one name.

> **Nothing on Today is behind a disclosure triangle.** If it needs hiding, it belongs on
> another surface. If it belongs on Today, it is visible.

### The syllabus is a path *(changed 2026-08-26)*

Practice's centre was six collapsed accordions, one per CEFR level. That is a
**filing cabinet**: it answers "where is Konjunktiv II" and says nothing about
where you are, what you finished, or what to do next — and it opened as six closed
grey rows, one of which you were expected to know was yours.

It is now a journey. **Chapter = CEFR level, node = one grammar concept**, in the
order the bank authors them. That mapping is not a metaphor imposed on the data;
it is what the data already was. A level *is* the unit a learner moves through and
the concepts inside it *are* ordered, and neither fact was rendered anywhere.

Three rules came out of building it:

> **Geometry gets one source of truth.** Node positions and the connectors are
> computed from the same `nodeX/nodeY` pair, in pixels, inside a 300px ribbon that
> is 300px at every viewport. A percentage layout with an SVG overlay needs
> `preserveAspectRatio="none"`, which distorts stroke width and lets the connector
> disagree with the nodes at *some* widths — a defect you find on one device.

> **Connectors are stubs, not a ribbon.** The first version drew one curve through
> every node centre, which is the obvious thing and was wrong: Lexi's nodes carry
> captions, so the curve ran through the words. Found by looking at it — "sein &
> haben" had a 3px line through it — not by reasoning. Each stub now starts below
> one caption and ends at the next tile, which is also what the reference draws.

> **A node may not be unlabelled.** The reference's nodes are bare tiles and can be,
> because *its* chapters are the content and its nodes are just games. Lexi's nodes
> are concepts, and stripping the labels would undo the one thing this surface was
> built for — its own header comment: "a learner arriving at A1 could be asked to
> choose between den/dem/der/des without the app ever having said what Nominativ
> is." Every node carries its title, and every chapter keeps a *read the rules*
> list beneath the path.

**Nothing is locked**, exactly as before. Every node on every chapter is tappable
at any level; the marked one is a suggestion, not a gate. And the path is
deliberately long — six chapters and ~140 nodes — because that is the honest shape
of "the grammar of a language". Length is made navigable by anchors, not by
hiding: the chapter jump bar scrolls, and it does not try to also report which
chapter you are scrolled into, because the scrollbar already answers that.

> **Tapping the tab you are already on returns it to its root.** Practice holds a
> drill in local state — a scoped exercise set is not a linkable thing — so before
> this, tapping *Practice* from inside a drill did nothing at all. `go()` bumps a
> nonce in the route container's key, so every destination remounts on a
> same-tab tap.

Depth is real routing everywhere: `#/words/g/<group>`, `#/words/map/<sector>`. Every
retired hash is aliased rather than 404'd — `#/library` and `#/games` resolve to Practice,
`#/progress/decks/<group>` to `#/words/g/<group>` — so a bookmark, a PWA shortcut or a
shared deck link from before the move still lands where it meant to. A cold load
canonicalises the URL; an in-session hash edit is left alone.

Two decisions the earlier merge forced, both still right:

- **The KPI strip is gone.** Putting the heatmap and the stats page on one surface made
  it obvious they were showing the same four numbers twice. The Known headline says it
  once.
- **The bottom bar holds places and nothing else.** Embedding an *action* among *places*
  is a category error — and so, it turned out, was floating the action just above them.
  *(Changed 2026-08-26.)* The float was a viewport-anchored 56px circle over scrollable
  content; with five destinations it sat on top of real controls. **Start session lives in
  the top bar at every width**, which is where §TopBar has always said actions belong:
  places on the left, the action on the right, the person at the end. See BACKLOG #31.

### What is still not a destination

Session, placement, interests, profile, brain, exam and print. Each is opened
deliberately from one place and each has a URL that survives a reload — a sitting in
progress is the one piece of state worth restoring. The observatory moved from Today to
Progress in this pass: it is a picture of what you have built, which is that surface's
subject, and it had been sitting *above the greeting* — the first thing a learner saw
before being told what to do.

## 8b. The scheduler shows its work

`session.ts` makes five pedagogical decisions per session — an interleaved drill,
grammar linked to a function word you just met, the rule for a system you keep
missing, drills in your worst modes, orphaned due drills — and every item carries
a `reason` recording which. `WhyThisCard` renders one line for it.

Two rules for that line:

- **Silence is a valid answer.** A new card already says "New ·"; a review that
  arrived on time needs no explanation. A caption on every card becomes wallpaper
  within one session.
- **Where the reason names a weakness, the line is also the way into the rule.**

The copy lives in one pure function (`whyLine`) rather than in JSX, so it is
unit-tested and there is exactly one source of truth for it.

## 8c. Something you can finish

FSRS never ends, and "session complete" recurs daily until it means nothing. A
fully-known sector is finite and earned. Completion is **ratcheted** — a later
lapse takes the card out of Review but cannot take back what you finished — using
the same high-water-mark pattern as `checkMilestones`, and measured across all
levels so narrowing the CEFR filter can't manufacture one.

## 8d. Progress you can see *(added 2026-09-25)*

Fortschritt leads with **Dein Deutsch**, a sky of every word, and the recap ends with a
small one. Rules it keeps, so a later change does not quietly turn it into decoration:

- **Every visual variable is a fact.** Position is frequency rank; lit is "FSRS has
  seen it"; brightness is recall today; size is stability; the breathing ring is
  "below your retention target"; a glint is "reviewed in the last day". Nothing
  twinkles for its own sake. A new effect needs a fact to carry, or it does not go in.
- **The resting frame is the truth.** Motion (replay, flares, glints, breathing) is
  added on top of a sky that is already complete, per §7. The replay ends on the same
  frame the page rests on.
- **Night glows, paper prints.** Dark mode uses additive light (bloom, `lighter`
  compositing, white-hot cores in the longest-lasting words); light mode draws ink
  on paper — no cores (a white centre reads as a hole), a quieter bloom.
- **The painter is one module** (`components/skyPaint.ts`) and the model is one
  (`components/skyModel.ts`), shared by both skies, so they cannot disagree.

## 9. Voice

- **German nouns for surfaces, English for actions.** *Karte*, *Wortkarte*,
  *Üben*, *Lesen*, *Wortschatz*, *Fortschritt* name places; buttons say *Study*,
  *Open decks*, *Practise*. Each primary surface carries its English nav label as a
  kicker above the German title, so the pairing is taught rather than assumed —
  *Progress* over **Fortschritt**. Added 2026-08-27, when Progress was found to be
  the one primary surface still titled in English.
- Curly apostrophes (`’`). Consistently.
- No emoji in UI strings. The illustration layer exists for this
  (`src/lib/illustration.tsx`).
- Say what is true. "0/6" beats "0%" when one correct answer has already
  happened; the interval preview on the grade buttons is the model — machinery,
  not magic.

## 10. Accessibility

Non-negotiable. The target is WCAG 2.2 AA. `eslint-plugin-jsx-a11y` (`npm run lint`) checks
what markup alone can show; the tests named below check the rest.

- `lang="de"` on **every** German string: spread `DE` from `lib/german.ts`, or `langOf(text)`
  where a text may be either language. Without it a screen reader pronounces the entire
  lexicon of a German app in an English voice. `german-tagged.test.ts` reads the JSX; German
  that arrives in a variable is yours to tag.
- Focus never falls to the top of the page. `lib/keepFocus.ts` places it when a control goes:
  mark a next step with `data-focus-next`, and a part that should take focus itself with
  `data-focus-scope`.
- A letter or digit that acts without a modifier asks `singleKeysOn()` first.
- A result is announced by a `role="status"` that was on the page before it.
- A field's edge is `--color-field`, at 3:1 (`palette.test.ts`). `--color-line` only separates.
- Text hidden because it does not fit is hidden from the eye, never with `display: none` when it
  is a control's name.
- No `maximum-scale` — pinch-zoom stays available (WCAG 1.4.4).
- Icon-only controls carry a real name. `title` alone is not reliably announced
  and is invisible on touch.
- The mobile drawer is a real dialog: focus trap, Escape, `inert` when closed.
- Colour is never the only signal — the drills pair ✓/✗ icons with it.

## 11. Gotchas that cost us time

- **A scoped token override does not change already-inherited `color`.**
  `.scope { --color-txt: … }` leaves text at whatever `<body>` resolved. Re-assert
  `color` in the scope.
- **`mx-auto` on a flex item sizes it to max-content**, not the container. Every
  view root overflowed the phone viewport this way — `w-full` restores stretch.
- **`animation-duration: 0` with `fill-mode: both` freezes at the `from` frame**,
  which is how you end up with invisible content instead of instant content.
- **Vite rewrites `content=` attributes** for the base path, not just `href`/`src`
  — so absolute `/icon.png` in an OG tag is correct on both deploy targets.

---

## Verifying a token change

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

`npm test` is the contrast check now — `src/lib/palette.test.ts` parses this
file's tokens out of `index.css` and fails the build on any text pair under 4.5,
in either theme, plus a non-monotonic elevation ramp. The browser-console snippet
that used to live here is gone: it was a check nobody ran.

Two things still regress silently and still need an eye:

1. **The accent must not change between chrome and card.** Sample the computed
   accent colour on a panel and inside a card, in both themes. The hue must match.
2. **The card must still separate.** Panel→card is only ~1.05; confirm grain,
   radius and shadow are all still doing their share.

---

## 12. The shell is the frame; everything else moves inside it *(2026-09-06)*

### 12·1 Layers, not sheets

A word's entry and its practice were `fixed inset-0 z-[200]` portals to
`document.body`. They covered the bars, so opening one took away the search, the
streak, the tab bar and any sense of place — to show a page of text on a phone with
room to spare.

They render into `#layer-root` **inside the shell** now, at `z-40` under the bars at
`z-50`, padded by `--bar-t` / `--bar-b`. `aria-modal` is gone with the full-screen
sheet, deliberately: the navigation behind is still live and still usable, and
claiming otherwise told a screen reader the opposite of the truth.

### 12·2 One horizontal axis

    [ the entry ]        [ THE WORD ]        [ practice ]

Drag the strip toward what you want; the opposite drag returns. The back control is
an **arrow pointing at the word**, not an ×: nothing is being destroyed, you are
moving one step along a strip. It points where the word is (right from the entry,
left from practice) even though the thumb travels the other way — which is how every
carousel already works.

Two things this got wrong first, both found on a phone and neither visible in the
source: the drag surface wrapped the *content column* rather than the slot, so a
drag starting above the headword hit nothing; and the panels had **no exit animation
at all** — they entered from 40px and left by unmounting. `AnimatePresence` in the
caller is what makes an exit possible.

### 12·3 `Card` has one job

It was the default wrapper for everything, which is why every surface looked like
every other surface and none of them looked like the feed. A card drawn inside a
page that is itself a surface is a box in a box: it spends a border, a radius and two
gutters to say "these things belong together", which a hairline says for free.

`Card` keeps the **study surface** — where the metaphor is literal and the object is
meant to feel picked up. Everything that was only ever grouping uses
`components/ui/Band.tsx`: full-bleed rows, hairline separated, the negative margin
cancelling the page gutter so a rule runs edge to edge while the text still aligns
with the heading above it.

### 12·4 Vertical space is not what the browser pane says it is

The session card's height was `clamp(330px, 100dvh - bars - 470px, 460px)`, where 470
was the rest of the column measured once. Any notice added above it broke that — and
notices were added. It takes the space actually left now (`flex-1`, floor 260, ceiling
460).

The floor is 260 and not 300 because **the pane reported zero overflow on a layout
that clipped the grade buttons on a real iPhone**: it has no status bar (~59pt) and no
Safari toolbar (~50pt). Grade buttons off screen are not survivable — they are the
primary action of the primary loop.

**A feed slot fits an SE, measured** *(2026-11-27)*. A slot is one snap stop: what
runs past its box sits under the tab bar, and the snap never lets the learner reach it.
Measure in the pane at 375×550 (the height Safari leaves on an SE) and at 375×701 (just
above `short:`): the slot's height less `--bar-t` and `--bar-b`, against its content
box, at the content's longest. For a slot that changes with the clock, that means the
minutes that make it longest, with `Date` faked in the page. Word slots measured 0px
over. Jetzt measured 140px over and the welcome 23px. Jetzt now takes four words on a
short screen, chosen in JS so its button counts what it shows, and lets the *halb* note
take the date's place. Its kickers are `block`, because an inline kicker sits in a 24px
line box. With those changes the least spare room was 12px at 375×550 and 24px at
375×701.

### 12·5 Every place opens at its own scroll offset *(2026-11-15)*

`<main>` is the one scroller, and it outlives every route — the keyed container
inside it remounts, `<main>` does not. So a tab opened wherever the previous page had
been left: Fortschritt scrolled to 1500px made *Themen* open at its bottom. The shell
keeps an offset per place (view, tab press, Themen depth): a tab press is a new place
and opens at the top; going back finds the list where you were reading it.

### 12·6 Clamp the text, not the row

`line-clamp` is a `display` (`-webkit-box`, vertical). On a flex row it replaces
`flex`, and the icon that led the line stacks above it — which is what the *why this
card* line did on every viewport under 700pt. `design-rules.test.ts` refuses the
combination.

## 13. Pictures: the Heftskizze *(2026-12-21)*

A word's picture is a Heftskizze: a Königsblau fountain-pen line over coloured pencil, as
if drawn in the learner's own Heft. `docs/PICTOGRAMS.md`, Part II, is the hand and its
gates; this is how it sits in the interface.

- **The meaning, above the word and never instead of it,** and only where the learner
  already has the meaning: the feed slot, the full entry (captioned *AI-drawn*) and the
  card's back in Üben, in the answer's right margin. Never a card's front, a drill, a
  unit's test, Prüfung or a dictionary entry, where it would answer the question the
  screen asks. A word without one shows no picture.
- **Its colours are its own.** The ink is the accent (lifted on die Tafel) and the paper is
  the surface it sits on. Its twelve pencils leave out the article highlighters
  (`#bfe0ff`, `#ffc8de`, `#bdeccd`) and the key yellow (`#ffe45e`): a picture must not
  say *der*, *die* or *das*, or look like the one primary thing, and a gate checks that no
  pencil predicts the article.
- **The text keeps its room.** In the feed the picture takes the height the word leaves,
  up to 260 px, and is not shown below 96 px, the size every picture was reviewed at. On
  the entry it gives way from 180 to 120 px on a short screen. It is `aria-hidden`: the
  word is the content.
- **Drawn once.** Its filters cost frames when set inline, so `components/Heft.tsx` draws
  each picture once per theme to an image.

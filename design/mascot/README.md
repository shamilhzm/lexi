# Gans — Lexi's goose

![The four poses: stand, talk, alarm, tilt](sheet.svg)

**Why a goose.** German calls quotation marks *Gänsefüßchen*, "little goose feet". Every
line of dialogue written in German sits between her footprints, „like this“. And *goose*
and *Gans* are one word that has lived in two mouths: English lost the *n* before *s*, as
it did in *tooth · Zahn*, *mouth · Mund* and *five · fünf*. So the mascot is herself a
cognate pair, which is the theme of the page she lives on: *language is always in
dialogue with itself*.

She is a card. *die Gans* (A2) and her family, *das Gänsefüßchen*, *die Gänsehaut*,
*das Gänseblümchen* and *der Ganter*, went through the authoring gate on 2026-11-23
(`scripts/authoring/batches/gans-family-2026-11-23.json`), so a learner who meets her
can study her. The about page draws them in a card's solid frame, each linked to its
word page, and says in words that a dictionary entry wears a dashed one: the two layers
never wear the same clothes (VISION, *Two layers*), the mascot included.

## How she is built

One source, [`src/lib/gans.ts`](../../src/lib/gans.ts), shared by the app and the pages. It is
a pure function that returns SVG, and `node scripts/pages/gans.ts --write` redraws every file in this
folder.

- **The Heft's materials and nothing else** *(2026-11-26)*. The study card's white for
  her body, the Heft's blue-black ink (`#16181f`) for her one outline, the *die*
  highlighter (`#ffc8de`) for her wing, and her own coral (`#ff9466`, `--color-coral`)
  for her beak and feet. The wing is the pedagogy: she is *die Gans*, and every noun in
  Lexi wears its article's highlighter. Before the Heft she wore the card box's
  charcoal, teal and coral (tag `classic-2026-11-26`).
- **One outline, like a sticker's.** Every shape is drawn twice, ink first and then
  fill, so a single line runs around the whole silhouette and never crosses inside it.
- **No gradient, no texture.** She has to read at 24 px.
- **Her feet are quotation marks.** `footprints()` draws „ (two coral commas on the
  baseline) and, with `closing`, “ (high on the line). They are the page's quotation
  marks and the trail she leaves between sections.
- **No ids in the markup.** Any number of geese can share a page.

| Pose | Use |
|---|---|
| `stand` | The default. The hero, and anywhere she is simply present. |
| `talk` | Beak open. With `talk: true` she carries both beaks and a script toggles `.talking`. |
| `alarm` | Eyes wide, three startle lines. Only beside a false friend: a word that looks English and isn't. |
| `tilt` | Head cocked. A question, an aside, a "what is this?". |

## What she never does

These carry over from the Dackel in [TRAILS.md](../../docs/TRAILS.md), which she replaces,
and from the panel's ruling that a mascot appears at milestones and nowhere else
([PANEL-2026-10-04.md](../../docs/PANEL-2026-10-04.md)).

- **She never guilt-trips** and never mourns a streak. No sad goose, no "she misses you".
- **She never grades**, and never treats scrolling as evidence. Pressing her honks; it
  writes nothing.
- **She never says more than a check proved.** Every German word in her mouth on the
  about page is checked against the shipped data when the page is built.
- **She never passes off an entry as a card.**
- **She never asks who you are.** No name, no account, no tracking.

## Where she lives

- **`/about`** ([`scripts/pages/about.ts`](../../scripts/pages/about.ts)), a static page
  written after the build. She honks when pressed (a sound synthesised in the browser,
  with no audio file), answers in German and then in English, and follows the pointer
  with her head.
- **`public/og-gans.jpg`**, the picture a link to `/about` unfurls as
  (`npm run og:gans`).
- **Inside the app, at a finish** *(2026-12-27)*: a session done, a quiz passed, a level
  found by the placement test (`src/components/GansWalk.tsx`). She walks in, hops, flaps
  and says nothing. That follows the panel's answer, at milestones and nowhere else, which
  stands until the owner decides VISION open decision 3c.

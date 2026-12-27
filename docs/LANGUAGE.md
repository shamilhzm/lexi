# The language Lexi is written in

**Kind: Systems.** Lexi stays in TypeScript. This file says what was measured before
deciding that, and what would change it.

*Decided 2026-12-27. The owner asked for a rewrite "in rust or c++ or whatever is optimal",
and left the choice to the measurement.*

## The answer

Rust and C++ reach a browser the same way: compiled to WebAssembly, which computes and
cannot touch the page. Everything a learner sees still goes through JavaScript. So the
question is how much of Lexi's work is computing.

`node scripts/probe/work.ts <build>` profiles the main journeys and maps every sample back
to its source file. Milliseconds of work with the processor slowed four times, for a learner
with 1,600 words in review, after the changes below:

| | Lexi's own code | React, Motion, icons | The browser |
|---|---|---|---|
| Launch | 387 | 616 | 584 |
| Opening Üben | 189 | 118 | 574 |
| Opening the course | 226 | 84 | 580 |
| Opening Fortschritt | 435 | 156 | 834 |
| The first search | 130 | 105 | 602 |

About a quarter of a launch is Lexi's own code. If Rust made that quarter free, three
quarters would remain, and it would not be free. Most of it is looking cards up in maps and
building what React draws, and each card would have to be copied across the boundary first.

## The part that was tried in Rust

Search is the friendliest case Lexi has: plain text in, a short list out. Its kernel was
written in Rust and timed against the TypeScript over the 14,037 words, on the same machine
at full speed.

| | TypeScript before | TypeScript now | Rust |
|---|---|---|---|
| Building the index, once a visit | 66–81 ms | 34–39 ms | 30–34 ms |
| One query, median | 1.8–1.9 ms | 1.7–1.9 ms | 1.5 ms |
| To download, gzipped | in the bundle | in the bundle | 88 KB more |

The Rust was not tuned for size, and most of its 88 KB is probably Unicode tables the browser
already has. Even at a tenth of that, it saves a few milliseconds once a visit. In exchange
every contributor would need a second toolchain, and the app a second place for a bug in the
German. The kernel is not in the repository.

## What was changed instead

The profile named the slow lines, and they were slow for ordinary reasons. Lexi's own work
fell from 502 to 387 ms at launch, from 243 to 189 opening Üben, and from 351 to 130 on the
first search. The course page did not measurably change.

- Search ran Unicode normalisation over words that are plain letters.
- Counting the learner's words built a text key for every word in the lexicon, at every count.
- Frequency ranks were turned into an object and back into a map, and the feed's sort asked
  for two ranks at every comparison.
- The avatar's initial loaded the browser's text segmenter to find the first letter of a name.
- The course compared every card with every named card of its unit.

Each was checked against the code it replaced, over the whole corpus: the same search hits,
lessons, word families and order.

## What would change the answer

- **A slow loop over numbers or text that a learner waits for**, after the algorithm is
  right. The nearest is `buildMatcher`, which indexes every form of every word the first time
  a text is opened: 152–338 ms at full speed on the machine above, and several times that on a
  slow phone. Try building part of it ahead of time, or a worker, first. If neither is enough,
  this is the piece to write in Rust, behind the same function signature.
- **A model on the learner's device** ([LOCAL-AI.md](LOCAL-AI.md)). Those runtimes are
  already WebAssembly or WebGPU, and Lexi would load one, not write one.
- **Leaving the web.** The web is the product (VISION), and the Mac app wraps the same build.

Before arguing for a rewrite, run the probe and quote the first column.

# Heftskizze QA: nature-1

<!-- Written by scripts/heft/qa.ts from nature-1.answers.json and nature-1.accept.json. Do not edit by hand. -->

13 drawn · **8 passed** · 0 failed · 5 untested · 7 skipped · 4 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (nature-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| … | die Sonne | sun · die Sonne | ✓ | 1 | der Sommer ✓ fairly sure; der Sommer ✓ sure; heiß ✓ sure | ochre 100% | 435 |
| ✓ | der Mond | moon · der Mond | ✓ | 2 | der Stern ✓ sure; die Nacht ✓ sure | ochre 100% | 462 |
| ✓ | der Stern | star · der Stern | ✓ | 1 | der Mond ✓ sure; der Mond ✓ sure; die Nacht ✓ sure | ochre 100% | 650 |
| … | der Himmel | sky · der Himmel | ✓ | 1 | die Nacht ✓ sure | sky 93% | 830 |
| … | der Regen | rain · der Regen | ✓ | 1 | der Regenschirm ✓ sure; das Wetter ✓ sure | graphite 86% | 2719 |
| … | der Schnee | snow · der Schnee | ✓ | 2 | der Winter ✓ sure; das Wetter ✗ sure; das Wetter ✓ sure | graphite 92% | 1366 |
| … | der Wind | wind · der Wind | ✓ | 1 | der Herbst ✓ sure | leaf 100% | 1316 |
| ✓ | das Wetter | weather · das Wetter | ✓ | 1 | der Regen ✓ sure; der Schnee ✗ sure; der Schnee ✓ sure | graphite 77% | 1951 |
| ✓ | das Feuer | fire · das Feuer | ✓ | 1 | die Kerze ✓ sure | coral 50% | 1420 |
| ✓ | der Frühling | spring · der Frühling | ✓ | 2 | der Sommer ✓ sure; die Blume ✓ sure | brown 54% | 3141 |
| ✓ | der Sommer | summer · der Sommer | ✓ | 2 | heiß ✓ sure; die Sonne ✓ sure; der Frühling ✓ sure; heiß ✗ guessing; die Jahreszeit ✓ fairly sure | ochre 34% | 1845 |
| ✓ | der Herbst | autumn · der Herbst | ✓ | 1 | der Wind ✓ sure; der Baum ✓ sure; die Jahreszeit ✓ sure; der Baum ✗ sure | coral 70% | 3417 |
| ✓ | der Winter | winter · der Winter | ✓ | 2 | der Schnee ✓ sure; die Jahreszeit ✓ sure | coral 66% | 2240 |

## Open

- **die Sonne** (untested): test it beside der Sonnenuntergang.
- **der Himmel** (untested): test it beside die Wolke.
- **der Regen** (untested): test it beside das Gewitter.
- **der Schnee** (untested): test it beside der Hagel.
- **der Wind** (untested): test it beside der Sturm.

## Redrawn after a blind failure

- **der Mond**: round 1, drawing ee31ebda2b: “snow” · der Schnee ✗ → round 2, drawing ee31ebda2b: “night sky” · die Nacht ✗ → round 3, drawing 10e2c36a9e: “moon” · der Mond ✓.
- **der Schnee**: round 1, drawing 80d8c5c7bc: “winter” · der Winter ✗ → round 2, drawing 1024c55f8f: “snow” · der Schnee ✓ → round 4, drawing 1024c55f8f: “snow” · der Schnee ✓.
- **der Frühling**: round 1, drawing aea7baead1: “tree” · der Baum ✗ → round 2, drawing 188b512ef6: “spring” · der Frühling ✓ → round 4, drawing 188b512ef6: “spring” · der Frühling ✓.
- **der Sommer**: round 1, drawing ca54a490ee: “tree” · der Baum ✗ → round 2, drawing 705da0d268: “summer” · der Sommer ✓ → round 4, drawing 705da0d268: “summer” · der Sommer ✓.
- **der Winter**: round 1, drawing f6ffd258ef: “moon” · der Mond ✗ → round 2, drawing 325ef430e1: “winter” · der Winter ✓ → round 4, drawing 325ef430e1: “winter” · der Winter ✓.

## Skipped

- **regnen** (DOUBT): It rains is der Regen falling, which is drawn.
- **schneien** (DOUBT): It snows is der Schnee falling, which is drawn.
- **scheinen** (DOUBT): The sun shining is die Sonne, which is drawn.
- **der Grad** (NUMBER): A degree is a number on a thermometer.
- **der Norden** (TEXT): A direction is its letter on the compass.
- **der Osten** (TEXT): A direction is its letter on the compass.
- **der Süden** (TEXT): A direction is its letter on the compass.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk nature-1: 13 nouns
  pencil      der  die  das
  brown         1    ·    ·
  coral         2    ·    1
  graphite      2    ·    1
  leaf          1    ·    ·
  ochre         3    1    ·
  sky           1    ·    ·
  all          10    1    2
  leave-one-out: pencil predicts 10/13, base rate 10/13, lift 0 points
  next to a highlighter: sky→der 1/1 · coral→die 0/3 · leaf→das 0/1
```

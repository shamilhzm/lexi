# Heftskizze QA: a2-tools-1

<!-- Written by scripts/heft/qa.ts from a2-tools-1.answers.json and a2-tools-1.accept.json. Do not edit by hand. -->

25 drawn · **20 passed** · 1 failed · 4 untested · 0 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-tools-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Werkzeug | tools · das Werkzeug | ✓ | 1 | – | graphite 60% | 2134 |
| ✓ | der Nagel | nail · der Nagel | ✓ | 1 | die Schraube ✓ sure | camel 78% | 1221 |
| ✓ | die Schraube | screw · die Schraube | ✓ | 1 | der Nagel ✓ sure | graphite 79% | 2021 |
| … | die Schere | – | (none) | 1 | – | coral 65% | 2398 |
| ✓ | die Taschenlampe | flashlight · die Taschenlampe | ✓ | 1 | – | ochre 50% | 1437 |
| ✓ | der Stock | walking stick · der Stock | ✓ | 1 | – | brown 77% | 718 |
| ✓ | das Loch | hole · das Loch | ✓ | 1 | – | leaf 60% | 1658 |
| ✓ | das Schloss | lock · das Schloss | ✓ | 1 | – | ochre 70% | 1645 |
| ✓ | die Batterie | battery · die Batterie | ✓ | 1 | – | graphite 80% | 1339 |
| ✓ | das Kabel | cable · das Kabel | ✓ | 1 | das Ladegerät ✓ sure | coral 86% | 2408 |
| ✓ | das Ladegerät | charger · das Ladegerät | ✓ | 1 | das Kabel ✓ sure; aufladen ✓ sure | sky 68% | 2301 |
| ✓ | aufladen | to charge · aufladen | – | 1 | das Ladegerät ✓ sure | sky 74% | 2098 |
| ✓ | der USB-Stick | USB stick · der USB-Stick | ✓ | 1 | – | coral 82% | 2226 |
| ✓ | die SIM-Karte | SIM card · die SIM-Karte | ✓ | 1 | – | sky 75% | 937 |
| ✓ | der Roboter | robot · der Roboter | ✓ | 1 | – | sky 71% | 3416 |
| ✓ | der Motor | engine · der Motor | ✓ | 1 | – | graphite 80% | 2093 |
| ✓ | der Reifen | tire · der Reifen | ✓ | 1 | das Rad ✓ sure | graphite 100% | 1362 |
| ✓ | das Rad | wheel · das Rad | ✓ | 1 | der Reifen ✓ sure; das Fahrrad ✓ sure | camel 54% | 1953 |
| ✓ | das Benzin | petrol · das Benzin | ✓ | 1 | – | brick 95% | 1367 |
| ✓ | lenken | to steer · lenken | – | 1 | fahren ✓ sure | graphite 64% | 3260 |
| … | messen | – | – | 1 | – | camel 55% | 2048 |
| ✓ | aufhängen | to hang up laundry · die Wäsche aufhängen | – | 1 | – | sky 79% | 2752 |
| … | der Handwerker | handyman · der Handwerker | ✓ | 1 | der Mechaniker ✓ sure; der Elektriker ✓ sure | ochre 63% | 2927 |
| ✗ | der Mechaniker | to repair · reparieren | (none) | 1 | der Handwerker ✓ sure | sky 91% | 2739 |
| … | der Elektriker | – | (none) | 1 | – | coral 79% | 3870 |

## Open

- **die Schere** (untested): redrawn since its test: test it again.
- **messen** (untested): redrawn since its test: test it again.
- **der Handwerker** (untested): test it beside der Elektriker.
- **der Mechaniker** (failed): redraw it.
- **der Elektriker** (untested): redrawn since its test: test it again.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-tools-1: 21 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         1    ·    ·
  camel         1    ·    1
  coral         2    1    1
  graphite      2    2    1
  leaf          ·    ·    1
  ochre         1    1    1
  sky           2    1    1
  all           9    5    7
  leave-one-out: pencil predicts 6/21, base rate 9/21, lift -14 points
  next to a highlighter: sky→der 2/4 · coral→die 1/4 · leaf→das 1/1
```

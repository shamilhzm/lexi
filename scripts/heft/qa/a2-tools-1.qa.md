# Heftskizze QA: a2-tools-1

<!-- Written by scripts/heft/qa.ts from a2-tools-1.answers.json and a2-tools-1.accept.json. Do not edit by hand. -->

25 drawn · **25 passed** · 0 failed · 0 untested · 0 skipped · 4 of them on a later drawing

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
| ✓ | die Schere | scissors · die Schere | ✓ | 2 | – | coral 65% | 2398 |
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
| ✓ | messen | to measure · messen | – | 2 | – | camel 55% | 2048 |
| ✓ | aufhängen | to hang up laundry · die Wäsche aufhängen | – | 1 | das Poster ✓ sure | sky 79% | 2752 |
| ✓ | der Handwerker | handyman · der Handwerker | ✓ | 1 | der Mechaniker ✓ sure; der Elektriker ✓ sure; der Mechaniker ✓ sure; der Elektriker ✓ sure; der Arbeiter ✓ sure | ochre 63% | 2927 |
| ✓ | der Mechaniker | mechanic · der Mechaniker | ✓ | 2 | der Handwerker ✓ sure | sky 49% | 3959 |
| ✓ | der Elektriker | electrician · die Elektrikerin | ✗ die | 2 | der Handwerker ✓ sure | coral 79% | 3870 |

## Redrawn after a blind failure

- **die Schere**: round 1, drawing acf8b565b1: “scissors” · die Schere ✓ → round 2, drawing 073b8e2554: “scissors” · die Schere ✓.
- **messen**: round 1, drawing 5e4975f35e: “to measure” · messen ✓ → round 2, drawing aaa2abfe1d: “to measure” · messen ✓.
- **der Mechaniker**: round 1, drawing b434fc265a: “to repair” · reparieren ✗ → round 2, drawing e4502d3bca: “mechanic” · der Mechaniker ✓.
- **der Elektriker**: round 1, drawing 0b721ba453: “electrician” · die Elektrikerin ✓ → round 2, drawing e36cc610cb: “electrician” · die Elektrikerin ✓.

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

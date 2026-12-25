# Heftskizze QA: a2-health-1

<!-- Written by scripts/heft/qa.ts from a2-health-1.answers.json and a2-health-1.accept.json. Do not edit by hand. -->

25 drawn · **25 passed** · 0 failed · 0 untested · 0 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-health-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | husten | to cough · husten | – | 1 | die Allergie ✓ sure | leaf 66% | 1735 |
| ✓ | die Erkältung | a cold · die Erkältung | ✓ | 1 | krank ✓ sure | leaf 63% | 2861 |
| ✓ | der Kopfschmerz | headache · die Kopfschmerzen | ✗ die | 1 | gestresst ✓ sure | skin3 66% | 3009 |
| ✓ | das Pflaster | plaster · das Pflaster | ✓ | 1 | die Verletzung ✓ sure | camel 100% | 1773 |
| ✓ | die Verletzung | injured · verletzt | (none) | 1 | das Pflaster ✓ sure | coral 41% | 2398 |
| ✓ | das Medikament | medicine · das Medikament | ✓ | 1 | die Tablette ✓ sure | brown 51% | 2032 |
| ✓ | die Tablette | tablet · die Tablette | ✓ | 1 | das Medikament ✓ sure | graphite 61% | 2382 |
| ✓ | der Tropfen | drop · der Tropfen | ✓ | 1 | das Blut ✓ sure | sky 91% | 997 |
| ✓ | das Blut | blood · das Blut | ✓ | 1 | der Tropfen ✓ sure | skin1 88% | 1298 |
| ✓ | die Impfung | vaccination · die Impfung | ✓ | 1 | – | sky 65% | 3118 |
| ✓ | untersuchen | to examine · untersuchen | – | 1 | der Arzt ✓ sure | skin3 69% | 2568 |
| ✓ | die Operation | operation · die Operation | ✓ | 1 | – | leaf 56% | 2249 |
| ✓ | die Allergie | allergy · die Allergie | ✓ | 1 | husten ✓ sure | coral 48% | 2680 |
| ✓ | der Knochen | bone · der Knochen | ✓ | 1 | – | camel 88% | 900 |
| ✓ | der Muskel | muscle · der Muskel | ✓ | 1 | stark ✓ sure | coral 100% | 1019 |
| ✓ | die Lunge | lungs · die Lunge | ✓ | 1 | – | coral 100% | 930 |
| ✓ | der Magen | stomach · der Magen | ✓ | 1 | – | ochre 100% | 913 |
| ✓ | der Darm | intestine · der Darm | ✓ | 1 | – | brick 60% | 1714 |
| ✓ | der Zeh | toe · der Zeh | ✓ | 1 | der Fuß ✓ sure | skin3 100% | 858 |
| ✓ | der Daumen | thumb · der Daumen | ✓ | 1 | die Hand ✓ sure | skin2 100% | 1023 |
| ✓ | die Schulter | shoulder · die Schulter | ✓ | 1 | – | skin2 100% | 661 |
| ✓ | die Sauna | sauna · die Sauna | ✓ | 1 | – | camel 79% | 3165 |
| ✓ | aufwachen | to wake up · aufwachen | – | 1 | aufstehen ✓ sure; der Wecker ✓ sure | sky 75% | 3235 |
| ✓ | die Windel | diaper · die Windel | ✓ | 1 | – | sky 49% | 1183 |
| ✓ | der Wickeltisch | changing table · der Wickeltisch | ✓ | 1 | – | camel 72% | 1732 |

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-health-1: 22 nouns
  pencil      der  die  das
  brick         1    ·    ·
  brown         ·    ·    1
  camel         2    1    1
  coral         1    3    ·
  graphite      ·    1    ·
  leaf          ·    2    ·
  ochre         1    ·    ·
  skin1         ·    ·    1
  skin2         1    1    ·
  skin3         2    ·    ·
  sky           1    2    ·
  all           9   10    3
  leave-one-out: pencil predicts 10/22, base rate 10/22, lift 0 points
  next to a highlighter: sky→der 1/3 · coral→die 3/4 · leaf→das 0/2
```

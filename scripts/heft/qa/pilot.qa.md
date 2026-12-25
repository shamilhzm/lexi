# Heftskizze QA: pilot

<!-- Written by scripts/heft/qa.ts from pilot.answers.json and pilot.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 3 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (pilot.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Mantel | coat · der Mantel | ✓ | 1 | die Jacke ✓ sure | camel 100% | 1074 |
| ✓ | die Jacke | jacket · die Jacke | ✓ | 1 | die Lederjacke ✓ sure; der Mantel ✓ sure | leaf 100% | 1599 |
| ✓ | die Tasse | cup · die Tasse | ✓ | 2 | der Kaffee ✓ sure; das Glas ✓ sure | sky 62% | 694 |
| ✓ | das Glas | glass · das Glas | ✓ | 2 | das Eis ✓ sure; leer ✓ fairly sure; das Wasser ✓ sure; die Tasse ✓ sure; anstoßen ✓ sure | sky 55% | 478 |
| ✓ | das Brötchen | bread roll · das Brötchen | ✓ | 2 | das Brot ✓ sure | camel 83% | 1527 |
| ✓ | der Stuhl | chair · der Stuhl | ✓ | 1 | der Sessel ✓ sure; sitzen ✓ sure; die Gartenmöbel ✓ sure | brown 88% | 1037 |
| ✓ | der Sessel | armchair · der Sessel | ✓ | 1 | gemütlich ✓ sure; das Sofa ✓ sure; der Stuhl ✓ sure | coral 93% | 2043 |
| ✓ | das Fenster | window · das Fenster | ✓ | 1 | – | coral 56% | 2386 |
| ✓ | der Schlüssel | key · der Schlüssel | ✓ | 1 | – | coral 59% | 1829 |
| ✓ | die Uhr | clock · die Uhr | ✓ | 1 | der Wecker ✓ sure; die Prüfung ✓ sure | brick 100% | 873 |
| ✓ | das Fahrrad | bicycle · das Fahrrad | ✓ | 1 | der Radfahrer ✓ sure; der Radfahrer ✓ sure; das Rad ✓ sure; reparieren ✓ sure | graphite 64% | 1418 |
| ✓ | der Bahnhof | train station · der Bahnhof | ✓ | 1 | der Bahnsteig ✓ fairly sure; der Bahnsteig ✓ fairly sure | sky 56% | 1789 |
| ✓ | die Küche | kitchen · die Küche | ✓ | 1 | – | graphite 65% | 1454 |
| ✓ | der Lehrer | teacher · der Lehrer | ✓ | 1 | die Präsentation ✓ sure; die Lehrerin ✓ fairly sure; der Schüler ✓ sure | leaf 67% | 2856 |
| ✓ | die Lehrerin | teacher · die Lehrerin | ✓ | 1 | der Lehrer ✓ fairly sure | leaf 67% | 2956 |
| ✓ | der Koch | cook (chef) · der Koch | ✓ | 1 | die Köchin ✓ sure; kochen ✓ fairly sure; kochen ✓ fairly sure; der Bäcker ✓ sure | camel 41% | 2720 |
| ✓ | gehen | to walk · gehen | – | 1 | der Spaziergang ✓ sure; laufen ✓ sure | leaf 57% | 1820 |
| ✓ | laufen | to run · laufen | – | 1 | springen ✓ sure; das Rennen ✓ sure; sich beeilen ✓ sure; gehen ✓ sure; wandern (Freizeit) ✓ sure | coral 51% | 1619 |
| ✓ | schlafen | sleep · schlafen | – | 1 | träumen ✓ sure; krank ✓ sure; krank ✓ sure; das Bett ✓ sure; liegen ✓ fairly sure; aufstehen ✓ sure; aufstehen ✓ sure | sky 56% | 2025 |
| ✓ | trinken | to drink · trinken | – | 1 | essen ✓ sure | sky 44% | 2367 |
| ✓ | lesen | to read · lesen | – | 1 | lernen ✓ fairly sure | coral 55% | 2914 |
| ✓ | nass | wet · nass | – | 1 | neu ✓ sure; voll ✓ fairly sure | coral 63% | 2451 |
| ✓ | kalt | cold · kalt | – | 1 | heiß ✓ sure | sky 70% | 3808 |
| ✓ | kaputt | broken · kaputt | – | 1 | alt ✓ fairly sure; reparieren ✓ sure | graphite 63% | 1861 |

## Redrawn after a blind failure

- **die Tasse**: round 1, drawing 8646bdc141: “coffee” · der Kaffee ✗ → round 2, drawing c6811f1505: “cup” · die Tasse ✓. Round 1 named the cup of coffee with steam "coffee". Redrawn empty, the spoon on its saucer, so the vessel is the subject.
- **das Glas**: round 1, drawing 624b5ce28e: “water” · das Wasser ✗ → round 2, drawing 95d6e86c12: “glass” · das Glas ✓. Round 1 named the tumbler of bubbly water "water". Redrawn empty: a tinted base and light down its side.
- **das Brötchen**: round 1, drawing ce8b77dd15: “bread” · das Brot ✗ → round 2, drawing 20b1418101: “bread roll” · das Brötchen ✓. On the sheet a cut half read as a pie, so it became one roll on a board with a knife; round 1 named that "bread". Two rolls on a breakfast plate give the size that makes a roll a roll.

## Changed at the taste test, before the blind test

- **das Fenster**: On the sheet the bare frame read as a glass cabinet. Drawn from inside the room, with curtains, a sill and a cloud outside.
- **die Uhr**: Two glints on the glass read as extra ticks; removed.
- **der Koch**: His shoes showed under the counter; the legs now end behind it.
- **gehen**: On the sheet a bun of paper-white hair read as a beanie with a pompom. The hair is pencilled; the trousers went to ink to stay within three pencils.
- **trinken**: On the sheet a glass at the mouth read as a phone or a camera held to the face, at any size. A bottle tipped up, the head back, reads as drinking.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk pilot: 16 nouns
  pencil      der  die  das
  brick         ·    1    ·
  brown         1    ·    ·
  camel         2    ·    1
  coral         2    ·    1
  graphite      ·    1    1
  leaf          1    2    ·
  sky           1    1    1
  all           7    5    4
  leave-one-out: pencil predicts 6/16, base rate 7/16, lift -6 points
  next to a highlighter: sky→der 1/3 · coral→die 0/3 · leaf→das 0/3
```

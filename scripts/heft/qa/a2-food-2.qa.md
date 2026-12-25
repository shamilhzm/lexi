# Heftskizze QA: a2-food-2

<!-- Written by scripts/heft/qa.ts from a2-food-2.answers.json and a2-food-2.accept.json. Do not edit by hand. -->

23 drawn · **23 passed** · 0 failed · 0 untested · 0 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-food-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Kakao | hot chocolate · der Kakao | ✓ | 1 | der Kaffee ✓ sure | coral 64% | 1571 |
| ✓ | die Limonade | lemonade · die Limonade | ✓ | 1 | der Saft ✓ sure | ochre 86% | 2176 |
| ✓ | der Alkohol | alcohol · der Alkohol | ✓ | 1 | – | brown 47% | 2277 |
| ✓ | das Büfett | buffet · das Büfett | ✓ | 1 | – | graphite 40% | 1911 |
| ✓ | die Schale | banana peel · die Bananenschale | ✓ | 1 | – | ochre 86% | 1542 |
| ✓ | scharf | spicy · scharf | – | 1 | – | brick 49% | 1619 |
| ✓ | das Getreide | grain · das Getreide | ✓ | 1 | das Feld ✓ sure | ochre 72% | 3989 |
| ✓ | das Feld | field · das Feld | ✓ | 1 | das Getreide ✓ sure | ochre 52% | 1039 |
| ✓ | durstig | thirst · der Durst | – | 1 | – | coral 43% | 2651 |
| ✓ | satt | full · satt | – | 1 | – | sky 60% | 3143 |
| ✓ | die Kantine | canteen · die Kantine | ✓ | 1 | – | coral 63% | 4674 |
| ✓ | der Kellner | waiter · der Kellner | ✓ | 1 | die Kellnerin ✓ sure | graphite 50% | 2608 |
| ✓ | die Köchin | cook · die Köchin | ✓ | 1 | der Koch ✓ sure | coral 49% | 3766 |
| ✓ | der Konditor | pastry chef · der Konditor | ✓ | 1 | der Bäcker ✓ sure | coral 56% | 3100 |
| ✓ | die Kneipe | pub · die Kneipe | ✓ | 1 | die Theke ✓ sure | brown 46% | 1761 |
| ✓ | die Theke | bar · die Kneipe | ✓ | 1 | die Kneipe ✓ sure | ochre 72% | 2070 |
| ✓ | der Biergarten | beer garden · der Biergarten | ✓ | 1 | die Gartenmöbel ✓ sure | leaf 63% | 2422 |
| ✓ | das Bierfass | barrel of beer · das Fass | ✓ | 1 | – | camel 60% | 1766 |
| ✓ | das Eis | ice cubes · das Eis | ✓ | 1 | das Glas ✓ sure | sky 100% | 1916 |
| ✓ | die Metzgerei | butcher's shop · die Metzgerei | ✓ | 1 | die Bäckerei ✓ sure | coral 50% | 3409 |
| ✓ | das Rauchverbot | no smoking · das Rauchverbot | ✓ | 1 | die Zigarette ✓ sure | brick 95% | 832 |
| ✓ | trocknen | to dry the dishes · abtrocknen | – | 1 | die Wäsche ✓ sure | sky 78% | 3139 |
| ✓ | der Abstellraum | storage room · die Abstellkammer | ✗ die | 1 | – | camel 66% | 1251 |

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-food-2: 19 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         1    1    ·
  camel         1    ·    1
  coral         2    3    ·
  graphite      1    ·    1
  leaf          1    ·    ·
  ochre         ·    3    2
  sky           ·    ·    1
  all           6    7    6
  leave-one-out: pencil predicts 6/19, base rate 7/19, lift -5 points
  next to a highlighter: sky→der 0/1 · coral→die 3/5 · leaf→das 0/1
```

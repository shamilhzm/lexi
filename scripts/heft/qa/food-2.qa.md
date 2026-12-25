# Heftskizze QA: food-2

<!-- Written by scripts/heft/qa.ts from food-2.answers.json and food-2.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 10 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (food-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Wasser | water · das Wasser | ✓ | 1 | voll ✓ fairly sure; das Glas ✓ sure | sky 91% | 786 |
| ✓ | der Kaffee | coffee · der Kaffee | ✓ | 1 | der Kakao ✓ sure; die Tasse ✓ sure; der Tee ✓ sure; das Café ✓ sure | sky 74% | 888 |
| ✓ | der Tee | tea · der Tee | ✓ | 1 | der Kaffee ✓ sure | coral 92% | 2198 |
| ✓ | der Saft | apple juice · der Apfelsaft | ✓ | 1 | die Limonade ✓ sure; der Orangensaft ✓ fairly sure; das Getränk ✓ sure | ochre 54% | 1710 |
| ✓ | der Orangensaft | orange juice · der Orangensaft | ✓ | 1 | der Saft ✓ fairly sure | coral 88% | 902 |
| ✓ | die Milch | milk · die Milch | ✓ | 1 | – | sky 52% | 976 |
| ✓ | der Wein | wine · der Wein | ✓ | 1 | die Flasche ✓ sure | leaf 68% | 1015 |
| ✓ | das Bier | beer · das Bier | ✓ | 1 | die Kellnerin ✓ sure | ochre 87% | 881 |
| ✓ | die Cola | cola · die Cola | ✓ | 1 | – | brown 75% | 1470 |
| ✓ | das Getränk | drinks · das Getränk | ✓ | 1 | der Saft ✓ sure | graphite 48% | 1658 |
| ✓ | die Suppe | soup · die Suppe | ✓ | 1 | essen ✓ sure | sky 61% | 830 |
| ✓ | der Kuchen | cake · der Kuchen | ✓ | 1 | die Torte ✓ sure; der Geburtstag ✓ fairly sure | ochre 60% | 1552 |
| ✓ | die Pizza | pizza · die Pizza | ✓ | 1 | – | camel 56% | 1658 |
| ✓ | der Salat | salad · der Salat | ✓ | 1 | – | leaf 49% | 1447 |
| ✓ | das Hähnchen | chicken · das Hähnchen | ✓ | 1 | das Fleisch ✓ sure | camel 82% | 2565 |
| ✓ | das Frühstück | breakfast · das Frühstück | ✓ | 1 | frühstücken ✓ sure; frühstücken ✓ sure | sky 43% | 2237 |
| ✓ | der Teller | plate · der Teller | ✓ | 1 | das Geschirr ✓ sure; sauber ✓ sure; schmutzig ✓ sure | sky 89% | 378 |
| ✓ | das Messer | knife · das Messer | ✓ | 1 | – | graphite 70% | 1180 |
| ✓ | die Gabel | fork · die Gabel | ✓ | 1 | – | graphite 100% | 1147 |
| ✓ | der Löffel | spoon · der Löffel | ✓ | 1 | – | graphite 100% | 841 |
| ✓ | die Flasche | bottle · die Flasche | ✓ | 1 | leer ✓ fairly sure; der Wein ✓ sure; die Dose ✓ sure | leaf 91% | 818 |
| ✓ | der Joghurt | yogurt · der Joghurt | ✓ | 1 | – | sky 76% | 932 |
| ✓ | die Marmelade | jam · die Marmelade | ✓ | 1 | – | brick 63% | 1536 |
| ✓ | die Schokolade | chocolate · die Schokolade | ✓ | 1 | – | brown 54% | 1318 |

## Skipped

- **das Essen** (DOUBT): Food in general: a spread of dishes is read as a meal or as one of the dishes.
- **die Speisekarte** (TEXT): A menu is its writing.
- **schmecken** (FACE): Tasting good is in the face, and the figures have none.
- **das Gericht (Essen)** (DOUBT): A dish is whichever dish is drawn.
- **die Vorspeise** (DOUBT): A starter is a small plate of something; nothing says it comes first.
- **das Trinkgeld** (DOUBT): Coins left on a saucer are read as money.
- **bestellen** (DOUBT): Ordering is a guest speaking and a waiter writing; the picture says waiter.
- **das Lokal** (DOUBT): A Lokal is drawn as a restaurant or a pub, both their own cards.
- **die Rechnung** (TEXT): A bill is its writing.
- **frühstücken** (BLIND): Drawn twice, a person at the breakfast table with a cup and then biting a roll; both testers named the meal ("breakfast", the act only as an alternative), so English names the verb and the noun alike and the picture cannot part them.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk food-2: 24 nouns
  pencil      der  die  das
  brick         ·    1    ·
  brown         ·    2    ·
  camel         ·    1    1
  coral         2    ·    ·
  graphite      1    1    2
  leaf          2    1    ·
  ochre         2    ·    1
  sky           3    2    2
  all          10    8    6
  leave-one-out: pencil predicts 11/24, base rate 10/24, lift 4 points
  next to a highlighter: sky→der 3/7 · coral→die 0/2 · leaf→das 0/3
```

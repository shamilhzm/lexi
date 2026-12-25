# Heftskizze QA: a2-feste-1

<!-- Written by scripts/heft/qa.ts from a2-feste-1.answers.json and a2-feste-1.accept.json. Do not edit by hand. -->

22 drawn · **22 passed** · 0 failed · 0 untested · 2 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-feste-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Weihnachtsmann | Santa Claus · der Weihnachtsmann | ✓ | 1 | – | brick 55% | 3309 |
| ✓ | der Weihnachtsbaum | Christmas tree · der Weihnachtsbaum | ✓ | 2 | der Tannenbaum ✓ sure; schmücken ✓ sure | leaf 78% | 4352 |
| ✓ | der Tannenbaum | fir tree · die Tanne | ✗ die | 1 | der Weihnachtsbaum ✓ sure; der Weihnachtsbaum ✓ sure | leaf 91% | 3551 |
| ✓ | schmücken | to decorate · schmücken | – | 1 | der Weihnachtsbaum ✓ sure; der Weihnachtsbaum ✓ sure | leaf 61% | 3361 |
| ✓ | der Osterhase | Easter bunny · der Osterhase | ✓ | 1 | das Kaninchen ✓ sure | camel 83% | 3863 |
| ✓ | Ostern | Easter · Ostern | (none) | 1 | das Nest ✓ sure | sky 55% | 4377 |
| ✓ | das Feuerwerk | fireworks · das Feuerwerk | ✓ | 1 | – | coral 46% | 3567 |
| ✓ | die Dekoration | decoration · die Dekoration | ✓ | 1 | die Party ✓ fairly sure | coral 38% | 7165 |
| ✓ | der Luftballon | balloon · der Luftballon | ✓ | 1 | – | coral 96% | 1306 |
| ✓ | schenken | to give a present · schenken | – | 1 | das Geschenk ✓ sure | sky 49% | 4528 |
| ✓ | der Zirkus | circus · der Zirkus | ✓ | 1 | – | ochre 60% | 1956 |
| ✓ | die Schaukel | swing · die Schaukel | ✓ | 1 | der Spielplatz ✓ sure | brown 56% | 1791 |
| ✓ | das Märchen | fairy tale · das Märchen | ✓ | 1 | das Buch ✓ sure | brown 70% | 2614 |
| ✓ | die Hexe | witch · die Hexe | ✓ | 1 | – | ochre 70% | 4158 |
| ✓ | die Prinzessin | princess · die Prinzessin | ✓ | 1 | die Königin ✓ sure | ochre 47% | 4239 |
| ✓ | die Königin | queen · die Königin | ✓ | 1 | der König ✓ fairly sure; die Prinzessin ✓ sure | brick 63% | 5005 |
| ✓ | der Engel | angel · der Engel | ✓ | 1 | – | sky 68% | 3118 |
| ✓ | das Monster | monster · das Monster | ✓ | 1 | – | leaf 84% | 3724 |
| ✓ | die Puppe | doll · die Puppe | ✓ | 1 | das Mädchen ✓ sure | brick 37% | 4455 |
| ✓ | der Teddybär | teddy bear · der Teddybär | ✓ | 1 | das Spielzeug ✓ sure | camel 86% | 3280 |
| ✓ | das Spielzeug | toys · das Spielzeug | ✓ | 1 | der Teddybär ✓ sure | coral 43% | 2392 |
| ✓ | der Kinderwagen | pram · der Kinderwagen | ✓ | 1 | das Baby ✓ sure | sky 87% | 1499 |

## Redrawn after a blind failure

- **der Weihnachtsbaum**: round 1, drawing 1d20d56f00: “Christmas” · das Weihnachten ✗ → round 2, drawing 6f25aa30fb: “Christmas tree” · der Weihnachtsbaum ✓.

## Skipped

- **der Advent** (TIME): A season; its picture is the wreath, der Adventskranz.
- **die Bombe** (DOUBT): A weapon; a playful one is the wrong tone for a learner who has met a real one (PICTOGRAMS Part I, SENSITIVE).

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-feste-1: 20 nouns
  pencil      der  die  das
  brick         1    2    ·
  brown         ·    1    1
  camel         2    ·    ·
  coral         1    1    2
  leaf          2    ·    1
  ochre         1    2    ·
  sky           2    ·    1
  all           9    6    5
  leave-one-out: pencil predicts 6/20, base rate 9/20, lift -15 points
  next to a highlighter: sky→der 2/3 · coral→die 1/4 · leaf→das 1/3
```

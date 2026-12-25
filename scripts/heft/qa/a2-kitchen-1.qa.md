# Heftskizze QA: a2-kitchen-1

<!-- Written by scripts/heft/qa.ts from a2-kitchen-1.answers.json and a2-kitchen-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-kitchen-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Topf | pot · der Topf | ✓ | 1 | der Deckel ✓ sure | brick 74% | 1393 |
| ✓ | der Deckel | lid · der Deckel | ✓ | 1 | der Topf ✓ sure | coral 93% | 1923 |
| ✓ | die Pfanne | frying pan · die Pfanne | ✓ | 1 | braten ✓ sure | graphite 88% | 1088 |
| ✓ | die Schüssel | bowl · die Schüssel | ✓ | 1 | – | leaf 91% | 863 |
| ✓ | die Kanne | teapot · die Teekanne | ✓ | 1 | – | sky 94% | 1432 |
| ✓ | das Geschirr | dishes · das Geschirr | ✓ | 1 | der Teller ✓ sure | sky 42% | 1538 |
| ✓ | das Schneidebrett | cutting board · das Schneidebrett | ✓ | 1 | schneiden ✓ sure | camel 84% | 1712 |
| ✓ | schneiden | to cut · schneiden | – | 1 | das Schneidebrett ✓ sure | skin2 51% | 4223 |
| ✓ | backen | to bake · backen | – | 1 | – | coral 76% | 2613 |
| ✓ | braten | to fry · braten | – | 1 | die Pfanne ✓ sure | graphite 55% | 3446 |
| ✓ | probieren | to taste · probieren | – | 1 | kochen ✓ sure | sky 52% | 3176 |
| ✓ | wiegen | to weigh oneself · sich wiegen | – | 1 | die Waage ✓ sure | coral 70% | 2639 |
| ✓ | das Kochbuch | cookbook · das Kochbuch | ✓ | 2 | das Buch ✓ sure | coral 90% | 2227 |
| ✓ | die Waage | kitchen scale · die Küchenwaage | ✓ | 1 | wiegen ✓ sure | leaf 72% | 1227 |
| ✓ | die Kiste | crate · die Kiste | ✓ | 1 | der Karton ✓ sure | brown 53% | 1633 |
| ✓ | der Karton | box · der Karton | ✓ | 1 | die Kiste ✓ sure; die Schachtel ✓ fairly sure; das Paket ✓ sure | camel 84% | 1396 |
| ✓ | der Korb | basket · der Korb | ✓ | 1 | der Waschkorb ✓ sure | ochre 75% | 1642 |
| ✓ | das Mehl | flour · das Mehl | ✓ | 1 | der Zucker ✓ sure | camel 90% | 2181 |
| ✓ | der Pfeffer | pepper · der Pfeffer | ✓ | 1 | das Salz ✓ sure | brown 86% | 1968 |
| ✓ | der Senf | mustard · der Senf | ✓ | 1 | – | graphite 38% | 2172 |
| ✓ | die Soße | sauce · die Soße | ✓ | 1 | – | brown 40% | 2793 |
| ✓ | die Zutat | ingredients · die Zutaten | ✓ | 1 | – | coral 50% | 1603 |
| ✓ | das Feuerzeug | lighter · das Feuerzeug | ✓ | 1 | – | leaf 62% | 1216 |
| ✓ | der Rauch | smoke · der Rauch | ✓ | 1 | – | graphite 76% | 1098 |

## Redrawn after a blind failure

- **das Kochbuch**: round 1, drawing 1c67d8fdf8: “recipe” · das Rezept ✗ → round 2, drawing a01e729ce5: “cookbook” · das Kochbuch ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-kitchen-1: 19 nouns
  pencil      der  die  das
  brick         1    ·    ·
  brown         1    2    ·
  camel         1    ·    2
  coral         1    1    1
  graphite      2    1    ·
  leaf          ·    2    1
  ochre         1    ·    ·
  sky           ·    1    1
  all           7    7    5
  leave-one-out: pencil predicts 5/19, base rate 7/19, lift -11 points
  next to a highlighter: sky→der 0/2 · coral→die 1/3 · leaf→das 1/3
```

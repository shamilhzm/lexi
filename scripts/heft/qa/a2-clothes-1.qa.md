# Heftskizze QA: a2-clothes-1

<!-- Written by scripts/heft/qa.ts from a2-clothes-1.answers.json and a2-clothes-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-clothes-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Ärmel | sleeve · der Ärmel | ✓ | 1 | der Kragen ✓ sure | sky 85% | 1869 |
| ✓ | der Kragen | collar · der Kragen | ✓ | 1 | der Ärmel ✓ sure | coral 100% | 1515 |
| ✓ | der Knopf | button · der Knopf | ✓ | 1 | – | brick 92% | 742 |
| ✓ | die Lederjacke | leather jacket · die Lederjacke | ✓ | 1 | die Jacke ✓ sure; die Regenjacke ✓ sure | brown 100% | 1767 |
| ✓ | die Regenjacke | raincoat · die Regenjacke | ✓ | 1 | die Lederjacke ✓ sure | ochre 88% | 2823 |
| ✓ | die Sandale | sandal · die Sandale | ✓ | 1 | der Hausschuh ✓ sure | brown 65% | 1884 |
| ✓ | der Stiefel | boot · der Stiefel | ✓ | 1 | der Schuh ✓ sure | brown 59% | 1607 |
| ✓ | der Turnschuh | sneaker · der Turnschuh | ✓ | 1 | der Schuh ✓ sure | sky 64% | 1514 |
| ✓ | der Hausschuh | slippers · der Hausschuh | ✓ | 1 | die Sandale ✓ sure | coral 78% | 3650 |
| ✓ | der Schlafanzug | pyjamas · der Schlafanzug | ✓ | 1 | der Anzug ✓ sure | sky 100% | 2130 |
| ✓ | das Nachthemd | nightgown · das Nachthemd | ✓ | 1 | das Kleid ✓ sure | coral 93% | 2214 |
| ✓ | die Unterhose | underpants · die Unterhose | ✓ | 1 | die Badehose ✓ sure | graphite 92% | 959 |
| ✓ | die Badehose | swimming trunks · die Badehose | ✓ | 1 | die Unterhose ✓ sure | coral 76% | 1705 |
| ✓ | gestreift | striped · gestreift | – | 2 | kariert ✓ sure | leaf 100% | 1688 |
| ✓ | kariert | checked · kariert | – | 2 | gestreift ✓ sure | coral 90% | 3941 |
| ✓ | das Dirndl | dirndl · das Dirndl | ✓ | 1 | die Tracht ✓ sure | leaf 53% | 1606 |
| ✓ | die Tracht | traditional costume · die Tracht | ✓ | 1 | das Dirndl ✓ sure | leaf 44% | 2822 |
| ✓ | das Kostüm | costume · das Kostüm | ✓ | 1 | die Maske ✓ sure | sky 51% | 2583 |
| ✓ | die Maske | mask · die Maske | ✓ | 1 | das Kostüm ✓ sure | coral 81% | 1713 |
| ✓ | die Sonnenbrille | sunglasses · die Sonnenbrille | ✓ | 1 | die Brille ✓ sure | brown 76% | 956 |
| ✓ | der Ring | ring · der Ring | ✓ | 1 | der Ohrring ✓ sure | ochre 72% | 998 |
| ✓ | der Ohrring | earrings · der Ohrring | ✓ | 1 | der Ring ✓ sure | sky 84% | 933 |
| ✓ | die Kette | necklace · die Halskette | ✓ | 1 | der Schmuck ✓ sure | graphite 73% | 4213 |
| ✓ | der Schmuck | jewellery · der Schmuck | ✓ | 1 | die Kette ✓ sure | brick 84% | 2209 |

## Redrawn after a blind failure

- **gestreift**: round 1, drawing 8f3d381967: “shirt” · das Hemd ✗ → round 2, drawing 4d7d11d6c1: “striped” · gestreift ✓.
- **kariert**: round 1, drawing a2027bdc2d: “shirt” · das Hemd ✗ → round 2, drawing fa247f25ee: “checked” · kariert ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-clothes-1: 22 nouns
  pencil      der  die  das
  brick         2    ·    ·
  brown         1    3    ·
  coral         2    2    1
  graphite      ·    2    ·
  leaf          ·    1    1
  ochre         1    1    ·
  sky           4    ·    1
  all          10    9    3
  leave-one-out: pencil predicts 11/22, base rate 10/22, lift 5 points
  next to a highlighter: sky→der 4/5 · coral→die 2/5 · leaf→das 1/2
```

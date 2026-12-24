# Heftskizze QA: nature-2

<!-- Written by scripts/heft/qa.ts from nature-2.answers.json and nature-2.accept.json. Do not edit by hand. -->

11 drawn · **10 passed** · 0 failed · 1 untested · 1 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (nature-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Baum | tree · der Baum | ✓ | 1 | der Herbst ✓ sure; der Wald ✓ sure; der Herbst ✗ sure; die Jahreszeit ✓ sure | leaf 85% | 1860 |
| ✓ | der Wald | forest · der Wald | ✓ | 1 | der Baum ✓ sure | leaf 93% | 2482 |
| ✓ | die Blume | flower · die Blume | ✓ | 1 | die Sonnenblume ✓ sure; die Rose ✓ fairly sure; der Frühling ✓ sure; riechen ✓ sure | coral 56% | 1318 |
| ✓ | die Rose | rose · die Rose | ✓ | 1 | die Blume ✓ fairly sure | brick 77% | 1203 |
| ✓ | der See | lake · der See | ✓ | 1 | der Berg ✓ sure; das Meer ✓ sure; der Fluss ✓ sure; der Fluss ✓ sure | leaf 76% | 1631 |
| ✓ | der Fluss | river · der Fluss | ✓ | 2 | der See ✓ sure | leaf 73% | 1326 |
| … | das Meer | sea · das Meer | ✓ | 1 | der See ✓ sure | sky 97% | 1531 |
| ✓ | der Hund | dog · der Hund | ✓ | 1 | bellen ✓ sure | camel 94% | 2150 |
| ✓ | die Katze | cat · die Katze | ✓ | 1 | das Kätzchen ✓ sure; das Kätzchen ✓ sure | ochre 99% | 1824 |
| ✓ | der Vogel | bird · der Vogel | ✓ | 1 | – | sky 40% | 1441 |
| ✓ | das Pferd | horse · das Pferd | ✓ | 1 | der Esel ✓ sure; reiten ✓ sure | camel 79% | 2409 |

## Open

- **das Meer** (untested): test it beside der Strand.

## Redrawn after a blind failure

- **der Fluss**: round 1, drawing 6eadf110e7: “landscape” · die Landschaft ✗ → round 2, drawing 33321940c3: “river” · der Fluss ✓.

## Skipped

- **das Tier** (DOUBT): An animal is any one of them: a dog would be der Hund, a horse das Pferd.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk nature-2: 11 nouns
  pencil      der  die  das
  brick         ·    1    ·
  camel         1    ·    1
  coral         ·    1    ·
  leaf          4    ·    ·
  ochre         ·    1    ·
  sky           1    ·    1
  all           6    3    2
  leave-one-out: pencil predicts 4/11, base rate 6/11, lift -18 points
  next to a highlighter: sky→der 1/2 · coral→die 1/1 · leaf→das 0/4
```

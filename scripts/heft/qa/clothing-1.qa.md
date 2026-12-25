# Heftskizze QA: clothing-1

<!-- Written by scripts/heft/qa.ts from clothing-1.answers.json and clothing-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 9 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (clothing-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Hemd | shirt · das Hemd | ✓ | 1 | die Bluse ✓ sure; das T-Shirt ✓ sure | sky 100% | 1247 |
| ✓ | die Bluse | blouse · die Bluse | ✓ | 1 | das Hemd ✓ sure | leaf 100% | 1129 |
| ✓ | das T-Shirt | t-shirt · das T-Shirt | ✓ | 1 | das Hemd ✓ sure | ochre 100% | 595 |
| ✓ | der Pullover | sweater · der Pullover | ✓ | 1 | das Sweatshirt ✓ fairly sure; das Sweatshirt ✓ fairly sure; das Sweatshirt ✓ fairly sure | brick 100% | 1358 |
| ✓ | das Kleid | dress · das Kleid | ✓ | 1 | das Nachthemd ✓ sure; der Rock ✓ sure | coral 100% | 1272 |
| ✓ | der Anzug | suit · der Anzug | ✓ | 1 | der Schlafanzug ✓ sure; die Weste ✓ sure | graphite 100% | 1566 |
| ✓ | die Weste | vest · die Weste | ✓ | 1 | der Anzug ✓ sure | brown 100% | 1114 |
| ✓ | die Hose | trousers · die Hose | ✓ | 1 | die Jeans ✓ sure | camel 100% | 696 |
| ✓ | die Jeans | jeans · die Jeans | ✓ | 1 | die Hose ✓ sure | sky 93% | 888 |
| ✓ | der Rock | skirt · der Rock | ✓ | 1 | das Kleid ✓ sure | ochre 100% | 573 |
| ✓ | der Badeanzug | swimsuit · der Badeanzug | ✓ | 1 | – | coral 100% | 779 |
| ✓ | der Schuh | shoe · der Schuh | ✓ | 1 | der Stiefel ✓ sure; der Turnschuh ✓ sure; neu ✓ fairly sure; alt ✓ fairly sure; alt ✓ sure | brown 62% | 1230 |
| ✓ | die Socke | sock · die Socke | ✓ | 1 | der Strumpf ✓ fairly sure; der Strumpf ✓ fairly sure; der Strumpf ✓ sure | ochre 83% | 990 |
| ✓ | der Strumpf | stockings · die Strümpfe | ✗ die | 3 | die Socke ✓ sure | graphite 100% | 2412 |
| ✓ | der Gürtel | belt · der Gürtel | ✓ | 1 | – | brown 69% | 1103 |
| ✓ | die Krawatte | tie · die Krawatte | ✓ | 1 | – | brick 89% | 640 |
| ✓ | der Handschuh | gloves · die Handschuhe | ✗ die | 1 | – | leaf 87% | 2019 |
| ✓ | der Hut | hat · der Hut | ✓ | 1 | die Mütze ✓ sure | camel 82% | 1049 |
| ✓ | die Mütze | beanie · die Mütze | ✓ | 1 | der Hut ✓ sure | coral 92% | 1188 |
| ✓ | der Schal | scarf · der Schal | ✓ | 1 | – | brick 87% | 1405 |
| ✓ | die Brille | glasses · die Brille | ✓ | 1 | die Sonnenbrille ✓ sure | graphite 100% | 919 |
| ✓ | die Tasche | bag · die Tasche | ✓ | 2 | die Handtasche ✓ sure; die Sporttasche ✓ sure; die Tüte ✓ fairly sure | coral 83% | 941 |
| ✓ | die Wolle | ball of yarn · das Wollknäuel | ✗ das | 1 | die Baumwolle ✓ sure | coral 90% | 484 |
| ✓ | die Baumwolle | cotton · die Baumwolle | ✓ | 1 | die Wolle ✓ sure | brown 73% | 1510 |

## Redrawn after a blind failure

- **der Strumpf**: round 1, drawing 63206ce024: “sock” · die Socke ✗ → round 2, drawing 464b634956: “sock” · die Socke ✗ → round 3, drawing a6ce5bc018: “stockings” · die Strümpfe ✓.
- **die Tasche**: round 1, drawing c3e2e9bfc7: “handbag” · die Handtasche ✗ → round 2, drawing 57dab70f57: “bag” · die Tasche ✓.

## Skipped

- **die Kleidung** (DOUBT): A heap of clothes is named clothes, which is die Klamotte's word; clothing as such is every picture in this chunk.
- **das Kleidungsstück** (DOUBT): A heap of clothes is named clothes, which is die Klamotte's word; clothing as such is every picture in this chunk.
- **das Leder** (DOUBT): A material is drawn as a thing made of it, and the thing is named instead.
- **der Polyester** (DOUBT): A material is drawn as a thing made of it, and the thing is named instead.
- **anprobieren** (DOUBT): Trying on is putting on (anziehen) in front of a mirror; the picture cannot show that the clothes are not yet bought.
- **passen** (ABSTRACT): Whether clothes fit is a judgement, not a thing.
- **die Herrenhose** (DOUBT): The trousers of die Hose; whose they are is not in the picture.
- **die Sommermode** (ABSTRACT): A season's fashion is not one thing to draw.
- **das Sweatshirt** (BLIND): Drawn three times, plain, with a pouch pocket, and with a printed star and gathered cuffs; every single tester named a sweater, which is der Pullover, though each pair tester told the two apart.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk clothing-1: 24 nouns
  pencil      der  die  das
  brick         2    1    ·
  brown         2    2    ·
  camel         1    1    ·
  coral         1    3    1
  graphite      2    1    ·
  leaf          1    1    ·
  ochre         1    1    1
  sky           ·    1    1
  all          10   11    3
  leave-one-out: pencil predicts 4/24, base rate 11/24, lift -29 points
  next to a highlighter: sky→der 0/2 · coral→die 3/5 · leaf→das 0/2
```

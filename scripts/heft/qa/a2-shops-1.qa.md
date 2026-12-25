# Heftskizze QA: a2-shops-1

<!-- Written by scripts/heft/qa.ts from a2-shops-1.answers.json and a2-shops-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-shops-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | anziehen | to put on (a coat) · anziehen | – | 2 | – | coral 78% | 2238 |
| ✓ | rasieren | to shave · sich rasieren | – | 1 | – | skin1 60% | 2953 |
| ✓ | die Umkleidekabine | fitting room · die Umkleidekabine | ✓ | 1 | das Bekleidungsgeschäft ✓ sure | brick 82% | 2510 |
| ✓ | das Bekleidungsgeschäft | clothing store · das Modegeschäft | ✓ | 1 | die Umkleidekabine ✓ sure | sky 68% | 2347 |
| ✓ | die Handtasche | handbag · die Handtasche | ✓ | 1 | die Tasche ✓ sure; das Portemonnaie ✓ sure | brick 88% | 1198 |
| ✓ | das Portemonnaie | wallet · das Portemonnaie | ✓ | 1 | die Handtasche ✓ sure | brown 64% | 1694 |
| ✓ | der Rucksack | backpack · der Rucksack | ✓ | 1 | der Koffer ✓ sure; der Schulranzen ✓ sure | leaf 74% | 1897 |
| ✓ | die Münze | coin · die Münze | ✓ | 1 | das Geld ✓ sure | ochre 66% | 2179 |
| ✓ | der Geldautomat | ATM · der Geldautomat | ✓ | 1 | der Automat ✓ sure | graphite 72% | 2493 |
| ✓ | sparen | to save money · sparen | – | 1 | – | coral 84% | 3783 |
| ✓ | die Quittung | receipt · die Quittung | ✓ | 1 | – | graphite 100% | 1352 |
| ✓ | die Buchhandlung | bookshop · die Buchhandlung | ✓ | 1 | die Bibliothek ✓ sure | leaf 44% | 1851 |
| ✓ | das Einkaufszentrum | shopping centre · das Einkaufszentrum | ✓ | 1 | – | ochre 59% | 2178 |
| ✓ | die Rolltreppe | escalator · die Rolltreppe | ✓ | 2 | die Treppe ✓ sure | graphite 67% | 2430 |
| ✓ | der Flohmarkt | flea market · der Flohmarkt | ✓ | 1 | der Markt ✓ sure; das Fundbüro ✓ sure | camel 50% | 2279 |
| ✓ | das Parfüm | perfume · das Parfüm | ✓ | 1 | – | coral 73% | 1271 |
| ✓ | die Seife | soap · die Seife | ✓ | 1 | die Creme ✓ sure | leaf 66% | 1588 |
| ✓ | die Creme | cream · die Creme | ✓ | 1 | die Seife ✓ sure | sky 61% | 2657 |
| ✓ | nähen | to sew on · annähen | – | 1 | die Nadel ✓ sure | sky 77% | 1992 |
| ✓ | die Nadel | needle · die Nadel | ✓ | 1 | nähen ✓ sure | graphite 71% | 796 |
| ✓ | das Gold | gold · das Gold | ✓ | 1 | der Schatz ✓ sure | ochre 89% | 1576 |
| ✓ | der Schatz | treasure · der Schatz | ✓ | 1 | das Gold ✓ sure | brown 71% | 3929 |
| ✓ | der Friseur | hairdresser · der Friseur | ✓ | 1 | – | coral 49% | 3228 |
| ✓ | die Kassiererin | cashier · die Kassiererin | ✓ | 1 | der Kassierer ✓ fairly sure | brown 45% | 2920 |

## Redrawn after a blind failure

- **anziehen**: round 1, drawing aa4c192109: “too short” · zu kurz ✗ → round 2, drawing 56354351fe: “to put on (a coat)” · anziehen ✓.
- **die Rolltreppe**: round 1, drawing 9e11cda394: “stairs” · die Treppe ✗ → round 2, drawing a35da08b5e: “escalator” · die Rolltreppe ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-shops-1: 20 nouns
  pencil      der  die  das
  brick         ·    2    ·
  brown         1    1    1
  camel         1    ·    ·
  coral         1    ·    1
  graphite      1    3    ·
  leaf          1    2    ·
  ochre         ·    1    2
  sky           ·    1    1
  all           5   10    5
  leave-one-out: pencil predicts 8/20, base rate 10/20, lift -10 points
  next to a highlighter: sky→der 0/2 · coral→die 0/2 · leaf→das 0/3
```

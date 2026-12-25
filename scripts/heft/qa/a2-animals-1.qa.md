# Heftskizze QA: a2-animals-1

<!-- Written by scripts/heft/qa.ts from a2-animals-1.answers.json and a2-animals-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-animals-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Schwein | pig · das Schwein | ✓ | 1 | – | coral 92% | 2221 |
| ✓ | das Rind | cow · die Kuh | ✗ die | 1 | – | brown 79% | 2456 |
| ✓ | die Ente | duck · die Ente | ✓ | 1 | die Gans ✓ sure | sky 76% | 2283 |
| ✓ | die Gans | goose · die Gans | ✓ | 1 | die Ente ✓ sure | graphite 63% | 1775 |
| ✓ | das Kaninchen | rabbit · das Kaninchen | ✓ | 1 | der Osterhase ✓ sure | graphite 95% | 2497 |
| ✓ | die Maus | mouse · die Maus | ✓ | 1 | die Ratte ✓ sure; der Hamster ✓ sure | graphite 81% | 1926 |
| ✓ | die Ratte | rat · die Ratte | ✓ | 1 | die Maus ✓ sure | brown 85% | 2176 |
| ✓ | der Hamster | hamster · der Hamster | ✓ | 1 | die Maus ✓ sure | camel 71% | 2496 |
| ✓ | die Biene | bee · die Biene | ✓ | 1 | das Insekt ✓ sure; das Insekt ✓ sure | ochre 46% | 1987 |
| ✓ | der Esel | donkey · der Esel | ✓ | 1 | das Pferd ✓ sure | graphite 96% | 2596 |
| ✓ | das Insekt | insect · das Insekt | ✓ | 2 | die Biene ✓ sure | sky 43% | 4025 |
| ✓ | das Nest | nest · das Nest | ✓ | 1 | Ostern ✓ sure | camel 68% | 2358 |
| ✓ | das Kätzchen | kitten · das Kätzchen | ✓ | 2 | die Katze ✓ sure | graphite 97% | 3932 |
| ✓ | die Schlange | snake · die Schlange | ✓ | 1 | – | leaf 93% | 2490 |
| ✓ | der Dinosaurier | dinosaur · der Dinosaurier | ✓ | 1 | – | leaf 93% | 2424 |
| ✓ | bellen | to bark · bellen | – | 1 | der Hund ✓ sure | camel 92% | 1969 |
| ✓ | fressen | to eat (of an animal) · fressen | – | 1 | essen ✓ sure | camel 70% | 2436 |
| ✓ | das Tierheim | animal shelter · das Tierheim | ✓ | 1 | der Zoo ✓ sure | graphite 51% | 2531 |
| ✓ | der Zoo | zoo · der Zoo | ✓ | 1 | das Tierheim ✓ sure | ochre 63% | 3435 |
| ✓ | der Tierarzt | vet · die Tierärztin | ✗ die | 1 | der Arzt ✓ sure | camel 72% | 3373 |
| ✓ | der Bauernhof | farm · der Bauernhof | ✓ | 1 | das Dorf ✓ sure | brick 76% | 2712 |
| ✓ | die Pflanze | plant · die Pflanze | ✓ | 1 | – | leaf 55% | 1195 |
| ✓ | das Gras | grass · das Gras | ✓ | 1 | – | leaf 94% | 1764 |
| ✓ | die Sonnenblume | sunflower · die Sonnenblume | ✓ | 1 | die Blume ✓ sure | ochre 49% | 3002 |

## Redrawn after a blind failure

- **das Insekt**: round 1, drawing cf0a566696: “beetle” · der Käfer ✗ → round 2, drawing f786ed3284: “insect” · das Insekt ✓.
- **das Kätzchen**: round 1, drawing f71a8f82d4: “cat” · die Katze ✗ → round 2, drawing c5e55fe4a8: “kitten” · das Kätzchen ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-animals-1: 22 nouns
  pencil      der  die  das
  brick         1    ·    ·
  brown         ·    1    1
  camel         2    ·    1
  coral         ·    ·    1
  graphite      1    2    3
  leaf          1    2    1
  ochre         1    2    ·
  sky           ·    1    1
  all           6    8    8
  leave-one-out: pencil predicts 4/22, base rate 8/22, lift -18 points
  next to a highlighter: sky→der 0/2 · coral→die 0/1 · leaf→das 1/4
```

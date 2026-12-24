# Heftskizze QA: a2-food-1

<!-- Written by scripts/heft/qa.ts from a2-food-1.answers.json and a2-food-1.accept.json. Do not edit by hand. -->

22 drawn · **22 passed** · 0 failed · 0 untested · 2 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-food-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | die Brezel | pretzel · die Brezel | ✓ | 1 | – | brown 94% | 4200 |
| ✓ | der Burger | hamburger · der Hamburger | ✓ | 1 | – | camel 66% | 2152 |
| ✓ | das Sandwich | sandwich · das Sandwich | ✓ | 1 | – | camel 68% | 1547 |
| ✓ | der Toast | toast · der Toast | ✓ | 1 | – | graphite 43% | 2188 |
| ✓ | die Pommes | fries · die Pommes frites | ✓ | 1 | – | ochre 71% | 3413 |
| ✓ | das Schnitzel | schnitzel · das Schnitzel | ✓ | 1 | das Steak ✓ sure | camel 80% | 2282 |
| ✓ | das Steak | steak · das Steak | ✓ | 1 | das Schnitzel ✓ sure; das Fleisch ✓ sure | brown 58% | 1707 |
| ✓ | das Hackfleisch | minced meat · das Hackfleisch | ✓ | 1 | – | coral 51% | 2958 |
| ✓ | der Pfannkuchen | pancakes · der Pfannkuchen | ✓ | 1 | – | camel 77% | 1911 |
| ✓ | die Torte | cake · die Torte | ✓ | 1 | der Kuchen ✓ sure; der Schokoladenkuchen ✓ sure; der Schokoladenkuchen ✓ sure; der Schokoladenkuchen ✓ sure | camel 51% | 4132 |
| ✓ | der Keks | cookies · der Keks | ✓ | 1 | – | camel 86% | 4230 |
| ✓ | die Süßigkeit | sweets · die Süßigkeiten | ✓ | 1 | – | coral 57% | 2655 |
| ✓ | der Kaugummi | bubble gum · der Kaugummi | ✓ | 1 | – | coral 67% | 1127 |
| ✓ | die Ananas | pineapple · die Ananas | ✓ | 1 | – | ochre 52% | 1594 |
| ✓ | die Olive | olive · die Olive | ✓ | 1 | – | leaf 73% | 2006 |
| ✓ | die Traube | grapes · die Traube | ✓ | 1 | – | leaf 95% | 2132 |
| ✓ | die Kirsche | cherries · die Kirsche | ✓ | 1 | die Pflaume ✓ sure; der Apfel ✓ sure | brick 73% | 1179 |
| ✓ | die Nuss | walnut · die Walnuss | ✓ | 1 | – | camel 75% | 1609 |
| ✓ | die Pflaume | plum · die Pflaume | ✓ | 1 | die Kirsche ✓ sure | sky 73% | 1470 |
| ✓ | die Zitrone | lemon · die Zitrone | ✓ | 1 | – | ochre 86% | 2600 |
| ✓ | die Vanille | vanilla · die Vanille | ✓ | 1 | – | brown 92% | 1282 |
| ✓ | der Pilz | mushroom · der Pilz | ✓ | 1 | – | brown 67% | 1990 |

## Skipped

- **das Würstchen** (BLIND): drawn on a plate with mustard and lifted out of the pot with tongs; both testers said *sausage*, which is die Wurst. A third try, tiny ones beside a big one, was too poor to test. Beside die Wurst it was told apart.
- **der Schokoladenkuchen** (BLIND): drawn as a slice, as a whole cake with a bar of chocolate, and as a slice with a square of chocolate and curls on it; the testers said *cake*, *chocolate* and *cake*, with *chocolate cake* only second. Beside die Torte it was told apart.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-food-1: 22 nouns
  pencil      der  die  das
  brick         ·    1    ·
  brown         1    2    1
  camel         3    2    2
  coral         1    1    1
  graphite      1    ·    ·
  leaf          ·    2    ·
  ochre         ·    3    ·
  sky           ·    1    ·
  all           6   12    4
  leave-one-out: pencil predicts 10/22, base rate 12/22, lift -9 points
  next to a highlighter: sky→der 0/1 · coral→die 1/3 · leaf→das 0/2
```

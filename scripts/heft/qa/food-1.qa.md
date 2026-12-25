# Heftskizze QA: food-1

<!-- Written by scripts/heft/qa.ts from food-1.answers.json and food-1.accept.json. Do not edit by hand. -->

26 drawn · **26 passed** · 0 failed · 0 untested · 13 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (food-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Apfel | apple · der Apfel | ✓ | 1 | die Kirsche ✓ sure; die Tomate ✓ sure | brick 91% | 799 |
| ✓ | die Banane | banana · die Banane | ✓ | 1 | – | ochre 84% | 1231 |
| ✓ | die Orange | orange · die Orange | ✓ | 1 | – | coral 88% | 1178 |
| ✓ | die Birne | pear · die Birne | ✓ | 1 | – | leaf 88% | 974 |
| ✓ | die Erdbeere | strawberry · die Erdbeere | ✓ | 1 | – | brick 85% | 1879 |
| ✓ | die Tomate | tomato · die Tomate | ✓ | 1 | der Apfel ✓ sure | brick 86% | 1610 |
| ✓ | die Zwiebel | onion · die Zwiebel | ✓ | 1 | – | camel 86% | 1005 |
| ✓ | die Kartoffel | potato · die Kartoffel | ✓ | 1 | – | camel 89% | 1136 |
| ✓ | die Karotte | carrot · die Karotte | ✓ | 1 | – | coral 64% | 2276 |
| ✓ | die Gurke | cucumber · die Gurke | ✓ | 1 | – | leaf 84% | 1790 |
| ✓ | die Bohne | green beans · die Bohne | ✓ | 1 | – | leaf 85% | 3425 |
| ✓ | das Obst | fruit · das Obst | ✓ | 1 | das Gemüse ✓ sure | brick 52% | 2594 |
| ✓ | das Gemüse | vegetables · das Gemüse | ✓ | 1 | das Obst ✓ sure | leaf 59% | 1936 |
| ✓ | das Brot | bread · das Brot | ✓ | 1 | das Brötchen ✓ sure; der Bäcker ✓ sure | camel 79% | 1759 |
| ✓ | der Käse | cheese · der Käse | ✓ | 1 | – | ochre 88% | 1226 |
| ✓ | das Ei | egg · das Ei | ✓ | 1 | – | camel 60% | 1212 |
| ✓ | die Butter | butter · die Butter | ✓ | 1 | – | sky 54% | 1653 |
| ✓ | die Wurst | sausage · die Wurst | ✓ | 1 | das Würstchen ✓ fairly sure; das Würstchen ✓ fairly sure; grillen ✓ sure | camel 75% | 1035 |
| ✓ | der Schinken | ham · der Schinken | ✓ | 1 | das Fleisch ✓ fairly sure | brick 61% | 1565 |
| ✓ | das Fleisch | meat · das Fleisch | ✓ | 1 | das Steak ✓ sure; der Schinken ✓ fairly sure; das Hähnchen ✓ sure | brick 56% | 1348 |
| ✓ | der Fisch | fish · der Fisch | ✓ | 1 | – | graphite 53% | 1621 |
| ✓ | der Reis | rice · der Reis | ✓ | 1 | – | coral 70% | 1746 |
| ✓ | die Nudel | pasta · die Nudeln | ✓ | 1 | – | sky 60% | 3302 |
| ✓ | der Zucker | sugar · der Zucker | ✓ | 1 | das Mehl ✓ sure; das Salz ✓ sure | coral 78% | 2065 |
| ✓ | das Salz | salt · das Salz | ✓ | 1 | der Pfeffer ✓ sure; der Zucker ✓ sure | graphite 67% | 1391 |
| ✓ | das Öl | olive oil · das Olivenöl | ✓ | 1 | – | ochre 75% | 1431 |

## Changed at the taste test, before the blind test

- **die Tomate**: Ribs made the first tomato a pumpkin, and its cut half a bowling ball: two whole tomatoes, each with the green star.
- **die Gurke**: Seed dots in the slices made faces at 96 px: the seed chamber is a curved triangle.
- **die Bohne**: Three crossed pods read as sticks: fanned from their stems, they read as beans.
- **das Obst**: Grapes masked with paper lost their colour, and a banana over the rim read as a snake.
- **das Fleisch**: One cut reads as that cut, and das Steak is its own card: three kinds on the butcher's paper.
- **der Fisch**: A spiked dorsal fin read as a crown: a fan with rays.
- **die Nudel**: Penne alone read as chips: three shapes of dry pasta in a bowl, the penne open at one end.
- **der Zucker**: In a blue bowl the cubes read as ice: the bowl is coral.

## Skipped

- **das Mittagessen** (TIME): a meal named by its time of day: a plate of food is food, not lunch
- **das Abendessen** (TIME): a meal named by its time of day: a plate of food is food, not lunch
- **der Hunger** (ABSTRACT): a state or a quality, not a thing
- **der Durst** (ABSTRACT): a state or a quality, not a thing
- **der Appetit** (ABSTRACT): a state or a quality, not a thing
- **die Spezialität** (ABSTRACT): a state or a quality, not a thing
- **das Lieblingsessen** (ABSTRACT): a state or a quality, not a thing
- **das Menü** (ABSTRACT): a state or a quality, not a thing
- **der Thunfisch** (DOUBT): a tin or a fish: nothing in a picture says tuna
- **der Becher** (DOUBT): a mug or a tub reads as a cup or a pot
- **vegetarisch** (DOUBT): a plate of vegetables reads as vegetables
- **der Espresso** (DOUBT): a small cup of coffee reads as coffee
- **bitter** (FACE): a taste shows on a face, and the style draws none

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk food-1: 26 nouns
  pencil      der  die  das
  brick         2    2    2
  camel         ·    3    2
  coral         2    2    ·
  graphite      1    ·    1
  leaf          ·    3    1
  ochre         1    1    1
  sky           ·    2    ·
  all           6   13    7
  leave-one-out: pencil predicts 11/26, base rate 13/26, lift -8 points
  next to a highlighter: sky→der 0/2 · coral→die 2/4 · leaf→das 1/4
```

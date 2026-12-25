# Heftskizze QA: a2-home-1

<!-- Written by scripts/heft/qa.ts from a2-home-1.answers.json and a2-home-1.accept.json. Do not edit by hand. -->

23 drawn · **23 passed** · 0 failed · 0 untested · 1 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-home-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Schlafzimmer | bedroom · das Schlafzimmer | ✓ | 1 | das Bett ✓ sure; das Zimmer ✓ sure; das Wohnzimmer ✓ sure; das Hotelzimmer ✓ sure | sky 41% | 2307 |
| ✓ | das Wohnzimmer | living room · das Wohnzimmer | ✓ | 1 | das Sofa ✓ sure; das Schlafzimmer ✓ sure | coral 59% | 2269 |
| ✓ | der Keller | cellar · der Keller | ✓ | 1 | – | graphite 62% | 4536 |
| ✓ | die Garage | garage · die Garage | ✓ | 1 | – | graphite 69% | 1458 |
| ✓ | das Dach | roof · das Dach | ✓ | 1 | – | brick 94% | 1713 |
| ✓ | die Terrasse | terrace · die Terrasse | ✓ | 1 | der Balkon ✓ sure | camel 59% | 1679 |
| ✓ | die Heizung | radiator · die Heizung | ✓ | 1 | – | graphite 92% | 3950 |
| ✓ | die Badewanne | bathtub · die Badewanne | ✓ | 1 | das Bad ✓ sure | ochre 75% | 1446 |
| ✓ | das Waschbecken | sink · das Waschbecken | ✓ | 1 | – | sky 89% | 1568 |
| ✓ | die Steckdose | socket · die Steckdose | ✓ | 1 | – | sky 61% | 803 |
| ✓ | das Kissen | pillow · das Kissen | ✓ | 1 | – | ochre 93% | 634 |
| ✓ | die Decke (Bett) | blanket · die Decke | ✓ | 1 | – | leaf 82% | 2175 |
| ✓ | der Wecker | alarm clock · der Wecker | ✓ | 1 | aufwachen ✓ sure; die Uhr ✓ sure | coral 60% | 1367 |
| ✓ | der Esstisch | dining table · der Esstisch | ✓ | 1 | der Tisch ✓ sure | brown 67% | 1361 |
| ✓ | die Möbel | furniture · die Möbel | ✓ | 1 | – | coral 49% | 1658 |
| ✓ | die Haustür | front door · die Haustür | ✓ | 1 | die Tür ✓ sure | brick 85% | 1194 |
| ✓ | der Ofen | stove · der Ofen | ✓ | 1 | der Herd ✓ sure | graphite 78% | 1526 |
| ✓ | die Vase | vase · die Vase | ✓ | 1 | – | sky 85% | 1313 |
| ✓ | das Handtuch | towel · das Handtuch | ✓ | 1 | – | coral 100% | 864 |
| ✓ | der Staubsauger | vacuum cleaner · der Staubsauger | ✓ | 1 | saugen ✓ sure | sky 88% | 1150 |
| ✓ | der Mülleimer | trash can · der Mülleimer | ✓ | 1 | die Mülltonne ✓ sure; der Eimer ✓ sure | leaf 100% | 951 |
| ✓ | die Mülltonne | garbage can · die Mülltonne | ✓ | 1 | der Mülleimer ✓ sure | graphite 100% | 761 |
| ✓ | der Kleiderbügel | coat hanger · der Kleiderbügel | ✓ | 1 | – | camel 100% | 714 |

## Skipped

- **das Wandregal** (BLIND): drawn twice, one shelf on its brackets and two on a wall; both testers said *shelf*, which is das Regal. Beside das Regal it was told apart.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-home-1: 23 nouns
  pencil      der  die  das
  brick         ·    1    1
  brown         1    ·    ·
  camel         1    1    ·
  coral         1    1    2
  graphite      2    3    ·
  leaf          1    1    ·
  ochre         ·    1    1
  sky           1    2    2
  all           7   10    6
  leave-one-out: pencil predicts 3/23, base rate 10/23, lift -30 points
  next to a highlighter: sky→der 1/5 · coral→die 1/4 · leaf→das 0/2
```

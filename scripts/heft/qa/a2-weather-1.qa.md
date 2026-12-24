# Heftskizze QA: a2-weather-1

<!-- Written by scripts/heft/qa.ts from a2-weather-1.answers.json and a2-weather-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-weather-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | die Wolke | cloud · die Wolke | ✓ | 1 | bewölkt ✓ sure; der Himmel ✓ sure | sky 100% | 530 |
| ✓ | bewölkt | cloudy · bewölkt | – | 1 | die Wolke ✓ sure | graphite 84% | 1949 |
| ✓ | der Nebel | fog · der Nebel | ✓ | 1 | – | leaf 68% | 1782 |
| ✓ | das Gewitter | thunderstorm · das Gewitter | ✓ | 1 | der Regen ✓ sure | graphite 76% | 2205 |
| ✓ | der Sturm | storm · der Sturm | ✓ | 1 | der Wind ✓ sure | leaf 63% | 2203 |
| ✓ | der Hagel | hail · der Hagel | ✓ | 1 | der Schnee ✓ sure | graphite 81% | 1740 |
| ✓ | der Regenbogen | rainbow · der Regenbogen | ✓ | 1 | – | coral 41% | 1221 |
| ✓ | das Thermometer | thermometer · das Thermometer | ✓ | 1 | – | camel 90% | 1161 |
| ✓ | der Schneemann | snowman · der Schneemann | ✓ | 1 | – | brown 53% | 1615 |
| ✓ | der Sonnenuntergang | sunset · der Sonnenuntergang | ✓ | 1 | die Sonne ✓ sure | coral 54% | 1058 |
| ✓ | der Schatten | shadow · der Schatten | ✓ | 1 | – | graphite 72% | 2277 |
| ✓ | die Erde | Earth · die Erde | ✓ | 1 | – | sky 78% | 1916 |
| ✓ | die Insel | island · die Insel | ✓ | 1 | – | sky 56% | 1766 |
| ✓ | der Strand | beach · der Strand | ✓ | 1 | das Meer ✓ sure; die Küste ✓ sure; der Strandkorb ✓ sure | camel 54% | 1790 |
| ✓ | der Strandkorb | beach chair · der Strandkorb | ✓ | 1 | der Strand ✓ sure | camel 56% | 1993 |
| ✓ | die Küste | coast · die Küste | ✓ | 1 | der Strand ✓ sure | camel 40% | 2189 |
| ✓ | die Düne | dune · die Düne | ✓ | 1 | der Hügel ✓ sure | camel 76% | 3388 |
| ✓ | der Hügel | hill · der Hügel | ✓ | 1 | die Düne ✓ sure; der Berg ✓ sure | leaf 87% | 1486 |
| ✓ | der Gipfel | summit · der Gipfel | ✓ | 1 | der Berg ✓ sure | brown 84% | 3517 |
| ✓ | das Tal | valley · das Tal | ✓ | 1 | die Aussicht ✓ sure | leaf 92% | 2063 |
| ✓ | die Aussicht | view · die Aussicht | ✓ | 1 | das Tal ✓ sure | leaf 53% | 2681 |
| ✓ | der Stein | rock · der Felsen | ✓ | 1 | – | graphite 100% | 1089 |
| ✓ | der Sand | sand · der Sand | ✓ | 1 | – | camel 82% | 2129 |
| ✓ | wachsen | to grow · wachsen | – | 1 | – | leaf 49% | 3025 |

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-weather-1: 22 nouns
  pencil      der  die  das
  brown         2    ·    ·
  camel         3    2    1
  coral         2    ·    ·
  graphite      3    ·    1
  leaf          3    1    1
  sky           ·    3    ·
  all          13    6    3
  leave-one-out: pencil predicts 16/22, base rate 13/22, lift 14 points
  next to a highlighter: sky→der 0/3 · coral→die 0/2 · leaf→das 1/5
```

# Heftskizze QA: a2-town-1

<!-- Written by scripts/heft/qa.ts from a2-town-1.answers.json and a2-town-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-town-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Gebäude | building · das Gebäude | ✓ | 1 | das Hochhaus ✓ sure | ochre 67% | 1514 |
| ✓ | das Hochhaus | high-rise building · das Hochhaus | ✓ | 1 | das Gebäude ✓ sure | graphite 61% | 2240 |
| ✓ | das Reihenhaus | terraced house · das Reihenhaus | ✓ | 1 | das Haus ✓ sure | graphite 40% | 1597 |
| ✓ | der Dom | cathedral · der Dom | ✓ | 2 | die Kirche ✓ sure | graphite 91% | 4450 |
| ✓ | der Turm | tower · der Turm | ✓ | 1 | das Schloss (Gebäude) ✓ sure | graphite 77% | 1588 |
| ✓ | die Altstadt | old town · die Altstadt | ✓ | 1 | der Platz ✓ fairly sure; der Hof ✓ sure | brick 44% | 1862 |
| ✓ | das Schloss (Gebäude) | castle · das Schloss | ✓ | 1 | der Turm ✓ sure | camel 72% | 2185 |
| ✓ | das Rathaus | town hall · das Rathaus | ✓ | 1 | die Schule ✓ sure | brick 81% | 2078 |
| ✓ | das Denkmal | monument · das Denkmal | ✓ | 1 | – | graphite 87% | 3684 |
| ✓ | die Gasse | alley · die Gasse | ✓ | 1 | die Straße ✓ sure | graphite 34% | 1893 |
| ✓ | der Hof | courtyard · der Hof | ✓ | 1 | die Altstadt ✓ sure | camel 59% | 2531 |
| ✓ | die Ampel | traffic light · die Ampel | ✓ | 1 | überqueren ✓ sure | coral 33% | 904 |
| ✓ | der Stau | traffic jam · der Stau | ✓ | 1 | der Verkehr ✓ sure; die Autobahn ✓ sure; der Unfall ✓ sure | graphite 84% | 5700 |
| ✓ | der Verkehr | traffic · der Verkehr | ✓ | 1 | der Stau ✓ sure | sky 38% | 3283 |
| ✓ | die Baustelle | construction site · die Baustelle | ✓ | 1 | – | ochre 46% | 1833 |
| ✓ | das Parkhaus | parking garage · das Parkhaus | ✓ | 1 | parken ✓ sure | graphite 67% | 3170 |
| ✓ | parken | to park · parken | – | 1 | das Parkhaus ✓ sure | graphite 59% | 2505 |
| ✓ | überqueren | to cross (the street) · überqueren | – | 1 | die Ampel ✓ sure; gegenüber ✓ sure | graphite 87% | 2205 |
| ✓ | die Fabrik | factory · die Fabrik | ✓ | 1 | – | brick 80% | 1662 |
| ✓ | die Etage | floor (storey) · der Stock | ✗ der | 1 | das Erdgeschoss ✓ sure | coral 65% | 1031 |
| ✓ | das Erdgeschoss | ground floor · das Erdgeschoss | ✓ | 1 | die Etage ✓ sure | ochre 65% | 1032 |
| ✓ | die Hütte | cabin · die Hütte | ✓ | 1 | – | camel 77% | 1994 |
| ✓ | der Spielplatz | playground · der Spielplatz | ✓ | 1 | die Schaukel ✓ sure | coral 50% | 1761 |
| ✓ | die Flagge | flag · die Fahne | ✓ | 1 | – | coral 100% | 567 |

## Redrawn after a blind failure

- **der Dom**: round 1, drawing d935f882ad: “church” · die Kirche ✗ → round 2, drawing bdbe453fb7: “cathedral” · der Dom ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-town-1: 22 nouns
  pencil      der  die  das
  brick         ·    2    1
  camel         1    1    1
  coral         1    3    ·
  graphite      3    1    4
  ochre         ·    1    2
  sky           1    ·    ·
  all           6    8    8
  leave-one-out: pencil predicts 6/22, base rate 8/22, lift -9 points
  next to a highlighter: sky→der 1/1 · coral→die 3/4 · leaf→das 0/0
```

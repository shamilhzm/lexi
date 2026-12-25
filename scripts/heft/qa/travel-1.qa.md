# Heftskizze QA: travel-1

<!-- Written by scripts/heft/qa.ts from travel-1.answers.json and travel-1.accept.json. Do not edit by hand. -->

15 drawn · **12 passed** · 0 failed · 3 untested · 9 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (travel-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Auto | car · das Auto | ✓ | 1 | die Polizei ✓ sure; das Taxi ✓ sure; fahren ✗ sure; fahren ✓ sure | coral 72% | 1481 |
| ✓ | das Taxi | taxi · das Taxi | ✓ | 1 | das Auto ✓ sure | sky 48% | 1436 |
| ✓ | fahren | driving · fahren | – | 1 | das Auto ✗ sure; das Auto ✓ sure | coral 82% | 3240 |
| ✓ | der Bus | bus · der Bus | ✓ | 1 | – | ochre 68% | 1699 |
| ✓ | der LKW | truck · der Lastwagen | ✓ | 1 | – | camel 69% | 1294 |
| ✓ | der Zug | train · der Zug | ✓ | 1 | die Straßenbahn ✓ sure; die U-Bahn ✓ sure | brick 74% | 1832 |
| ✓ | die Straßenbahn | tram · die Straßenbahn | ✓ | 1 | der Zug ✓ sure | camel 66% | 2380 |
| ✓ | die U-Bahn | subway · die U-Bahn | ✓ | 1 | der Zug ✓ sure | brown 83% | 1536 |
| … | das Schiff | ship · das Schiff | ✓ | 1 | rudern ✓ sure | sky 50% | 2293 |
| … | das Flugzeug | airplane · das Flugzeug | ✓ | 1 | abfliegen ✓ sure | coral 48% | 2423 |
| ✓ | das Zugrestaurant | dining car · der Speisewagen | ✗ der | 2 | – | sky 64% | 3342 |
| ✓ | das Autohaus | car dealership · das Autohaus | ✓ | 1 | – | sky 81% | 3124 |
| … | die Autobahn | highway · die Autobahn | ✓ | 1 | der Stau ✓ sure; die Straße ✓ fairly sure | graphite 82% | 2101 |
| ✓ | die Kreuzung | intersection · die Kreuzung | ✓ | 1 | abbiegen ✓ sure | leaf 55% | 2815 |
| ✓ | abbiegen | turn · abbiegen | – | 1 | links ✓ sure; die Kreuzung ✓ sure | leaf 57% | 1223 |

## Open

- **das Schiff** (untested): test it beside der Hafen.
- **das Flugzeug** (untested): test it beside landen.
- **die Autobahn** (untested): test it beside die Ausfahrt.

## Redrawn after a blind failure

- **das Zugrestaurant**: round 1, drawing 252df0d570: “train compartment” · das Zugabteil ✗ → round 2, drawing b060a139da: “dining car” · der Speisewagen ✓.

## Skipped

- **der Fahrer** (DOUBT): A driver is drawn at the wheel, driving, which is fahren.
- **wegfahren** (DOUBT): Driving away is fahren seen from behind.
- **die Probefahrt** (DOUBT): A test drive is driving, with nothing in the picture to say it is a test.
- **fliegen** (DOUBT): Flying is drawn as whatever flies: a bird, or a plane, which is das Flugzeug.
- **die S-Bahn** (TEXT): Told from any other train only by its letter, S.
- **die Abfahrt** (TEXT): A departure is read off the board, by its words and times.
- **der Anschluss** (ABSTRACT): Not a thing to draw.
- **die Bahn** (DOUBT): The train of der Zug, or the railway itself: one picture would teach only one of them.
- **abfliegen** (BLIND): Drawn as the airliner nose up off the runway, wheels still down; the single tester named an aeroplane, which is das Flugzeug, and gave take-off only as an alternative: the verb is seen as the thing that does it.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk travel-1: 13 nouns
  pencil      der  die  das
  brick         1    ·    ·
  brown         ·    1    ·
  camel         1    1    ·
  coral         ·    ·    2
  graphite      ·    1    ·
  leaf          ·    1    ·
  ochre         1    ·    ·
  sky           ·    ·    4
  all           3    4    6
  leave-one-out: pencil predicts 6/13, base rate 6/13, lift 0 points
  next to a highlighter: sky→der 0/4 · coral→die 0/2 · leaf→das 0/1
```

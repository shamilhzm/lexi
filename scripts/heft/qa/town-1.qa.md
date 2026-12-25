# Heftskizze QA: town-1

<!-- Written by scripts/heft/qa.ts from town-1.answers.json and town-1.accept.json. Do not edit by hand. -->

22 drawn · **22 passed** · 0 failed · 0 untested · 14 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (town-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | die Straße | road · die Straße | ✓ | 1 | die Gasse ✓ sure; der Weg ✓ sure; die Grenze ✓ sure; die Autobahn ✓ fairly sure | leaf 57% | 1214 |
| ✓ | die Stadt | city · die Stadt | ✓ | 1 | das Dorf ✓ sure | camel 46% | 2045 |
| ✓ | das Dorf | village · das Dorf | ✓ | 1 | der Bauernhof ✓ sure; die Stadt ✓ sure; die Kirche ✓ sure | leaf 92% | 1583 |
| ✓ | die Schule | school · die Schule | ✓ | 3 | das Rathaus ✓ sure | ochre 66% | 1605 |
| ✓ | das Krankenhaus | hospital · das Krankenhaus | ✓ | 1 | – | sky 88% | 2177 |
| ✓ | die Kirche | church · die Kirche | ✓ | 1 | der Dom ✓ sure; der Dom ✓ sure; das Dorf ✓ sure | graphite 69% | 1240 |
| ✓ | das Hotel | hotel · das Hotel | ✓ | 1 | – | camel 74% | 3236 |
| ✓ | das Geschäft | shop · der Laden | ✗ der | 1 | der Supermarkt ✓ sure; der Markt ✓ sure; der Kiosk ✓ sure; der Kiosk ✓ sure; die Bäckerei ✓ sure | sky 70% | 2478 |
| ✓ | die Bäckerei | bakery · die Bäckerei | ✓ | 1 | die Metzgerei ✓ sure; das Geschäft ✓ sure; der Bäcker ✓ sure | brown 52% | 2009 |
| ✓ | die Apotheke | pharmacy · die Apotheke | ✓ | 1 | – | camel 68% | 2490 |
| ✓ | das Kino | cinema · das Kino | ✓ | 1 | der Film ✓ sure; das Theater ✓ fairly sure | sky 45% | 3192 |
| ✓ | das Theater | theater · das Theater | ✓ | 1 | das Museum ✓ sure; das Kino ✓ fairly sure | brick 85% | 1718 |
| ✓ | die Bibliothek | library · die Bibliothek | ✓ | 1 | die Buchhandlung ✓ sure; das Regal ✓ sure | sky 36% | 3405 |
| ✓ | das Schwimmbad | swimming pool · das Schwimmbad | ✓ | 1 | schwimmen ✓ sure | sky 100% | 2407 |
| ✓ | der Park | park · der Park | ✓ | 1 | der Garten ✓ sure; die Bank ✓ sure | leaf 94% | 1216 |
| ✓ | die Bank | bench · die Bank | ✓ | 1 | der Park ✓ sure | camel 72% | 820 |
| ✓ | der Platz | town square · der Marktplatz | ✓ | 1 | die Altstadt ✓ fairly sure | camel 90% | 1969 |
| ✓ | die Brücke | bridge · die Brücke | ✓ | 1 | – | sky 45% | 1552 |
| ✓ | der Flughafen | airport · der Flughafen | ✓ | 1 | – | graphite 52% | 1254 |
| ✓ | die Haltestelle | bus stop · die Bushaltestelle | ✓ | 1 | – | sky 89% | 877 |
| ✓ | das Schild | signpost · der Wegweiser | ✗ der | 1 | – | camel 66% | 795 |
| ✓ | das Büro | office · das Büro | ✓ | 1 | arbeiten ✓ sure; das Meeting ✓ sure | sky 59% | 1543 |

## Redrawn after a blind failure

- **die Schule**: round 1, drawing d75c7342f5: “town hall” · das Rathaus ✗ → round 2, drawing a9138534cf: “town hall” · das Rathaus ✗ → round 3, drawing 1292e76d03: “school” · die Schule ✓.

## Skipped

- **die Post** (DOUBT): A post office is told by its sign, and the post (mail) by letters, which are der Brief.
- **der Hauptbahnhof** (DOUBT): The station of der Bahnhof; which station is the main one is not in the picture.
- **der Rathausplatz** (DOUBT): The square of der Platz; which building is the town hall is not in the picture.
- **der Eingang** (TEXT): An entrance and an exit are told apart by the words on their signs.
- **der Ausgang** (TEXT): An entrance and an exit are told apart by the words on their signs.
- **die Auskunft** (TEXT): Information is shown by its letter, i.
- **das Reisebüro** (DOUBT): A travel agency is a shop told by its posters' words.
- **der Ort** (ABSTRACT): Not a thing to draw.
- **die Richtung** (ABSTRACT): Not a thing to draw.
- **die Strecke** (ABSTRACT): Not a thing to draw.
- **der Westen** (TEXT): A compass point needs its letter.
- **geradeaus** (RELATION): A direction of travel, not a thing: straight on, and back.
- **zurück** (RELATION): A direction of travel, not a thing: straight on, and back.
- **der Bahnsteig** (BLIND): Drawn twice, empty and then with a traveller waiting behind the yellow line; both testers named the train station, which is der Bahnhof: a platform is seen as the station it belongs to.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk town-1: 22 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         ·    1    ·
  camel         1    3    2
  graphite      1    1    ·
  leaf          1    1    1
  ochre         ·    1    ·
  sky           ·    3    5
  all           3   10    9
  leave-one-out: pencil predicts 11/22, base rate 10/22, lift 5 points
  next to a highlighter: sky→der 0/8 · coral→die 0/0 · leaf→das 1/3
```

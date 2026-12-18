# Heftskizze QA: town-1

<!-- Written by scripts/heft/qa.ts from town-1.answers.json and town-1.accept.json. Do not edit by hand. -->

23 drawn · **21 passed** · 2 failed · 0 untested · 13 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (town-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | die Straße | road · die Straße | ✓ | 1 | – | leaf 57% | 1214 |
| ✓ | die Stadt | city · die Stadt | ✓ | 1 | das Dorf ✓ sure | camel 46% | 2045 |
| ✓ | das Dorf | village · das Dorf | ✓ | 1 | die Stadt ✓ sure; die Kirche ✓ sure | leaf 92% | 1583 |
| ✗ | die Schule | town hall · das Rathaus | ✗ das | 1 | – | ochre 63% | 1780 |
| ✓ | das Krankenhaus | hospital · das Krankenhaus | ✓ | 1 | – | sky 88% | 2177 |
| ✓ | die Kirche | church · die Kirche | ✓ | 1 | das Dorf ✓ sure | graphite 69% | 1240 |
| ✓ | das Hotel | hotel · das Hotel | ✓ | 1 | – | camel 74% | 3236 |
| ✓ | das Geschäft | shop · der Laden | ✗ der | 1 | die Bäckerei ✓ sure | sky 70% | 2478 |
| ✓ | die Bäckerei | bakery · die Bäckerei | ✓ | 1 | das Geschäft ✓ sure | brown 52% | 2009 |
| ✓ | die Apotheke | pharmacy · die Apotheke | ✓ | 1 | – | camel 68% | 2490 |
| ✓ | das Kino | cinema · das Kino | ✓ | 1 | das Theater ✓ fairly sure | sky 45% | 3192 |
| ✓ | das Theater | theater · das Theater | ✓ | 1 | das Kino ✓ fairly sure | brick 85% | 1718 |
| ✓ | die Bibliothek | library · die Bibliothek | ✓ | 1 | das Regal ✓ sure | sky 36% | 3405 |
| ✓ | das Schwimmbad | swimming pool · das Schwimmbad | ✓ | 1 | – | sky 100% | 2407 |
| ✓ | der Park | park · der Park | ✓ | 1 | der Garten ✓ sure; die Bank ✓ sure | leaf 94% | 1216 |
| ✓ | die Bank | bench · die Bank | ✓ | 1 | der Park ✓ sure | camel 72% | 820 |
| ✓ | der Platz | town square · der Marktplatz | ✓ | 1 | – | camel 90% | 1969 |
| ✓ | die Brücke | bridge · die Brücke | ✓ | 1 | – | sky 45% | 1552 |
| ✓ | der Flughafen | airport · der Flughafen | ✓ | 1 | – | graphite 52% | 1254 |
| ✓ | die Haltestelle | bus stop · die Bushaltestelle | ✓ | 1 | – | sky 89% | 877 |
| ✗ | der Bahnsteig | train station · der Bahnhof | ✓ | 1 | der Bahnhof ✓ fairly sure | graphite 88% | 1226 |
| ✓ | das Schild | signpost · der Wegweiser | ✗ der | 1 | – | camel 66% | 795 |
| ✓ | das Büro | office · das Büro | ✓ | 1 | – | sky 59% | 1543 |

## Open

- **die Schule** (failed): redraw it.
- **der Bahnsteig** (failed): redraw it.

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

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk town-1: 23 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         ·    1    ·
  camel         1    3    2
  graphite      2    1    ·
  leaf          1    1    1
  ochre         ·    1    ·
  sky           ·    3    5
  all           4   10    9
  leave-one-out: pencil predicts 5/23, base rate 0/23, lift 22 points
  next to a highlighter: sky→der 0/8 · coral→die 0/0 · leaf→das 1/3
```

# Heftskizze QA: home-1

<!-- Written by scripts/heft/qa.ts from home-1.answers.json and home-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 29 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (home-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Haus | house · das Haus | ✓ | 1 | das Reihenhaus ✓ sure | brick 54% | 1223 |
| ✓ | das Zimmer | room · das Zimmer | ✓ | 1 | das Schlafzimmer ✓ sure | camel 73% | 701 |
| ✓ | das Bad | bathroom · das Badezimmer | ✓ | 1 | die Badewanne ✓ sure; baden ✓ sure | sky 87% | 1293 |
| ✓ | der Garten | garden · der Garten | ✓ | 2 | gießen ✓ sure; der Park ✓ sure; die Gartenmöbel ✓ sure | leaf 87% | 2507 |
| ✓ | der Balkon | balcony · der Balkon | ✓ | 1 | die Terrasse ✓ sure | sky 75% | 1697 |
| ✓ | die Treppe | stairs · die Treppe | ✓ | 1 | die Rolltreppe ✓ sure; die Rolltreppe ✓ sure | camel 100% | 734 |
| ✓ | der Aufzug | elevator · der Aufzug | ✓ | 1 | – | graphite 100% | 739 |
| ✓ | die Tür | door · die Tür | ✓ | 1 | die Haustür ✓ sure | brown 94% | 578 |
| ✓ | der Tisch | table · der Tisch | ✓ | 1 | der Esstisch ✓ sure; der Schreibtisch ✓ sure; unter ✓ sure | camel 77% | 904 |
| ✓ | der Schreibtisch | desk · der Schreibtisch | ✓ | 1 | der Tisch ✓ sure | camel 87% | 1192 |
| ✓ | das Bett | bed · das Bett | ✓ | 1 | das Schlafzimmer ✓ sure; die Matratze ✓ sure; schlafen ✓ sure; aufstehen ✓ sure; aufstehen ✓ sure | brown 56% | 1288 |
| ✓ | die Matratze | mattress · die Matratze | ✓ | 1 | das Bett ✓ sure | sky 73% | 725 |
| ✓ | das Sofa | sofa · das Sofa | ✓ | 1 | das Wohnzimmer ✓ sure; der Sessel ✓ sure | coral 90% | 2203 |
| ✓ | der Schrank | wardrobe · der Schrank | ✓ | 1 | der Kleiderschrank ✓ sure; die Kommode ✓ sure | camel 95% | 603 |
| ✓ | der Kleiderschrank | wardrobe · der Kleiderschrank | ✓ | 1 | der Schrank ✓ sure | brown 79% | 1116 |
| ✓ | die Kommode | dresser · die Kommode | ✓ | 1 | der Schrank ✓ sure | ochre 87% | 1247 |
| ✓ | das Regal | shelf · das Regal | ✓ | 1 | das Wandregal ✓ sure; die Bibliothek ✓ sure | camel 63% | 1236 |
| ✓ | die Lampe | lamp · die Lampe | ✓ | 1 | die Kerze ✓ sure; die Idee ✓ sure | coral 63% | 642 |
| ✓ | der Spiegel | mirror · der Spiegel | ✓ | 1 | – | brown 59% | 492 |
| ✓ | der Teppich | rug · der Teppich | ✓ | 1 | – | ochre 57% | 841 |
| ✓ | der Fernseher | TV · der Fernseher | ✓ | 1 | der Bildschirm ✓ sure; fernsehen ✓ sure | graphite 78% | 664 |
| ✓ | die Pinnwand | bulletin board · die Pinnwand | ✓ | 1 | das Poster ✓ sure | brown 56% | 1105 |
| ✓ | das Buch | book · das Buch | ✓ | 1 | das Märchen ✓ sure; das Kochbuch ✓ sure; das Kochbuch ✓ sure; das Heft ✓ fairly sure; die Zeitung ✓ sure; das Heft ✓ sure | coral 80% | 652 |
| ✓ | das Holz | firewood · das Brennholz | ✓ | 1 | – | brown 58% | 1566 |

## Redrawn after a blind failure

- **der Garten**: round 1, drawing d474209aa5: “fence” · der Zaun ✗ → round 2, drawing d3aa805856: “garden” · der Garten ✓.

## Skipped

- **die Wohnung** (DOUBT): A flat is drawn as a building, which is read as a house or a block of flats.
- **das Apartment** (DOUBT): A flat is drawn as a building, which is read as a house or a block of flats.
- **die Wand** (DOUBT): A wall alone is read as die Mauer; a room wall only frames what hangs on it.
- **der Boden** (DOUBT): A floor only carries what stands on it.
- **die Miete** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **die Untermiete** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **der Haushalt** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **die Ordnung** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **mieten** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **vermieten** (ABSTRACT): Rent, a sublet, a household and tidiness are arrangements, not things.
- **das Wohnheim** (DOUBT): A hall of residence or a shared flat is read as a building or as a room.
- **die WG** (DOUBT): A hall of residence or a shared flat is read as a building or as a room.
- **einziehen** (DOUBT): Moving in and moving out are the same boxes at the same door.
- **ausziehen** (DOUBT): Moving in and moving out are the same boxes at the same door.
- **der Hausmeister** (DOUBT): A caretaker is read as a workman; a resident or a tenant is anyone.
- **der Bewohner** (DOUBT): A caretaker is read as a workman; a resident or a tenant is anyone.
- **der Mieter** (DOUBT): A caretaker is read as a workman; a resident or a tenant is anyone.
- **das Einzelzimmer** (DOUBT): A single or a double room is read as a bedroom.
- **das Doppelzimmer** (DOUBT): A single or a double room is read as a bedroom.
- **der Quadratmeter** (NUMBER): A unit of area.
- **der Kunststoff** (DOUBT): A material is read as the thing made of it.
- **das Metall** (DOUBT): A material is read as the thing made of it.
- **legen** (DOUBT): Laying and standing a thing down differ in a rule, not in a picture a learner reads.
- **stellen** (DOUBT): Laying and standing a thing down differ in a rule, not in a picture a learner reads.
- **einräumen** (DOUBT): Laying and standing a thing down differ in a rule, not in a picture a learner reads.
- **einlaufen** (DOUBT): Shrunk clothes are read as small clothes.
- **die Reparatur** (DOUBT): A repair is read as the verb reparieren.
- **das Licht** (DOUBT): Light is read as the lamp or the bulb that gives it.
- **der Blick** (ABSTRACT): A view is what someone sees, not a thing.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk home-1: 24 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         2    2    2
  camel         3    1    2
  coral         ·    1    2
  graphite      2    ·    ·
  leaf          1    ·    ·
  ochre         1    1    ·
  sky           1    1    1
  all          10    6    8
  leave-one-out: pencil predicts 9/24, base rate 10/24, lift -4 points
  next to a highlighter: sky→der 1/3 · coral→die 1/3 · leaf→das 0/1
```

# Heftskizze QA: a2-travel-1

<!-- Written by scripts/heft/qa.ts from a2-travel-1.answers.json and a2-travel-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-travel-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Boot | boat · das Boot | ✓ | 1 | rudern ✓ sure; segeln ✓ sure | sky 54% | 1533 |
| ✓ | segeln | to sail · segeln | – | 1 | das Boot ✓ sure | brown 52% | 2275 |
| ✓ | surfen | to surf · surfen | – | 1 | – | sky 84% | 2731 |
| ✓ | der Hafen | harbour · der Hafen | ✓ | 1 | das Schiff ✓ sure | brick 38% | 2383 |
| ✓ | der Abflug | take-off · der Abflug | ✓ | 1 | landen ✓ sure | graphite 83% | 2517 |
| ✓ | landen | landing · die Landung | – | 1 | der Abflug ✓ sure; das Flugzeug ✓ sure | graphite 86% | 2948 |
| ✓ | das Gleis | platform · der Bahnsteig | ✗ der | 1 | – | graphite 54% | 879 |
| ✓ | der Weg | path · der Weg | ✓ | 1 | der Wanderweg ✓ sure; die Straße ✓ sure; der Wanderweg ✓ sure | leaf 85% | 1398 |
| ✓ | der Wanderweg | hiking trail · der Wanderweg | ✓ | 2 | der Weg ✓ sure | leaf 96% | 3036 |
| ✓ | die Route | route · die Route | ✓ | 2 | – | brick 55% | 4774 |
| ✓ | die Grenze | border · die Grenze | ✓ | 1 | die Straße ✓ sure | leaf 78% | 1578 |
| ✓ | die Ausfahrt | exit (motorway) · die Ausfahrt | ✓ | 1 | die Autobahn ✓ sure | graphite 54% | 1399 |
| ✓ | das Zelt | tent · das Zelt | ✓ | 1 | der Campingplatz ✓ sure | coral 69% | 877 |
| ✓ | der Campingplatz | campsite · der Campingplatz | ✓ | 1 | das Zelt ✓ sure | leaf 69% | 2467 |
| ✓ | der Wohnwagen | caravan · der Wohnwagen | ✓ | 1 | das Wohnmobil ✓ sure | coral 59% | 2537 |
| ✓ | das Wohnmobil | camper van · das Wohnmobil | ✓ | 1 | der Wohnwagen ✓ sure | sky 56% | 2910 |
| ✓ | das Hotelzimmer | hotel room · das Hotelzimmer | ✓ | 1 | das Schlafzimmer ✓ sure | brown 56% | 3253 |
| ✓ | die Jugendherberge | youth hostel · die Jugendherberge | ✓ | 1 | – | camel 63% | 3764 |
| ✓ | packen | to pack · packen | – | 1 | der Koffer ✓ sure | coral 81% | 3136 |
| ✓ | das Verkehrsmittel | public transport · das Verkehrsmittel | ✓ | 1 | – | ochre 50% | 2283 |
| ✓ | der Motorroller | scooter · der Motorroller | ✓ | 1 | der Motorradfahrer ✓ sure | sky 48% | 2034 |
| ✓ | der Krankenwagen | ambulance · der Krankenwagen | ✓ | 1 | – | coral 54% | 2098 |
| ✓ | der Unfall | accident · der Unfall | ✓ | 1 | der Stau ✓ sure | graphite 37% | 2634 |
| ✓ | der Container | container · der Container | ✓ | 1 | – | brick 93% | 914 |

## Redrawn after a blind failure

- **der Wanderweg**: round 1, drawing 8553c07041: “to hike” · wandern ✗ → round 2, drawing 6583d45ceb: “hiking trail” · der Wanderweg ✓.
- **die Route**: round 1, drawing 6ff5a27b4b: “map” · die Landkarte ✗ → round 2, drawing 4b100172df: “route” · die Route ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-travel-1: 20 nouns
  pencil      der  die  das
  brick         2    1    ·
  brown         ·    ·    1
  camel         ·    1    ·
  coral         2    ·    1
  graphite      2    1    1
  leaf          3    1    ·
  ochre         ·    ·    1
  sky           1    ·    2
  all          10    4    6
  leave-one-out: pencil predicts 9/20, base rate 10/20, lift -5 points
  next to a highlighter: sky→der 1/3 · coral→die 0/3 · leaf→das 0/4
```

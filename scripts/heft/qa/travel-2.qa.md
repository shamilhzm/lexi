# Heftskizze QA: travel-2

<!-- Written by scripts/heft/qa.ts from travel-2.answers.json and travel-2.accept.json. Do not edit by hand. -->

12 drawn · **12 passed** · 0 failed · 0 untested · 12 skipped · 4 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (travel-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Koffer | suitcase · der Koffer | ✓ | 1 | der Rucksack ✓ sure; packen ✓ sure; das Gepäck ✓ sure | brick 88% | 1288 |
| ✓ | das Gepäck | luggage · das Gepäck | ✓ | 1 | der Koffer ✓ sure | brick 43% | 2952 |
| ✓ | der Pass | passport · der Reisepass | ✓ | 2 | der Ausweis ✓ sure | brick 88% | 2300 |
| ✓ | der Ausweis | ID card · der Ausweis | ✓ | 1 | der Führerschein ✓ sure; der Pass ✓ fairly sure; der Pass ✓ sure | sky 95% | 1764 |
| ✓ | die Fahrkarte | ticket · die Fahrkarte | ✓ | 1 | die Kinokarte ✓ sure; die Kinokarte ✓ sure | camel 89% | 1877 |
| ✓ | die Kinokarte | movie ticket · die Kinokarte | ✓ | 2 | die Fahrkarte ✓ sure; die Karte ✓ sure | brick 76% | 2339 |
| ✓ | der Reiseführer | tour guide · der Reiseleiter | ✓ | 1 | der Tourist ✓ fairly sure | leaf 67% | 2615 |
| ✓ | der Tourist | tourist · der Tourist | ✓ | 1 | der Reiseführer ✓ fairly sure; reisen ✓ sure; reisen ✓ sure; reisen ✓ fairly sure | coral 61% | 3329 |
| ✓ | einsteigen | bus · einsteigen | – | 1 | aussteigen ✓ fairly sure; aussteigen ✓ fairly sure | ochre 86% | 2608 |
| ✓ | aussteigen | getting off the bus · aussteigen | – | 2 | einsteigen ✓ fairly sure | ochre 86% | 2869 |
| ✓ | reisen | travel · reisen | – | 3 | der Tourist ✓ fairly sure | brick 58% | 3756 |
| ✓ | die Rezeption | reception desk · die Rezeption | ✓ | 1 | – | brown 72% | 3072 |

## Redrawn after a blind failure

- **der Pass**: round 1, drawing 5174d7d671: “ID card” · der Ausweis ✗ → round 2, drawing df1703e2fe: “passport” · der Reisepass ✓.
- **die Kinokarte**: round 1, drawing 8234be084a: “ticket” · die Eintrittskarte ✗ → round 2, drawing 077586d6ef: “movie ticket” · die Kinokarte ✓.
- **aussteigen**: round 1, drawing 0907c2863d: “bus” · der Bus ✗ → round 2, drawing a626b9fe13: “getting off the bus” · aussteigen ✓.
- **reisen**: round 1, drawing 3ac3b2523a: “suitcase” · der Koffer ✗ → round 2, drawing b6733240ed: “trip” · die Reise ✗ → round 3, drawing f3ffc3f977: “travel” · reisen ✓.

## Skipped

- **der Fahrgast** (BLIND): Drawn three times: standing at a strap, seated among the seats, seated facing us with a ticket held up. The testers named the vehicle or the ticket ("standing on the train", "train", "ticket"), and passenger only as an alternative: a passenger is seen as where they ride.
- **das Ticket** (DOUBT): The ticket of die Fahrkarte.
- **die Gruppenkarte** (DOUBT): A ticket for a group looks like any ticket.
- **der Urlaub** (DOUBT): A holiday is drawn as its beach or its mountains, and a tester names the place.
- **der Ausflug** (DOUBT): An outing is drawn as walking or the place it goes to.
- **ankommen** (DOUBT): Arriving looks like getting off, or like walking, in one frame.
- **besichtigen** (DOUBT): Seeing the sights is der Tourist at work.
- **übernachten** (DOUBT): Staying the night is sleeping, in a bed.
- **die Sehenswürdigkeit** (DOUBT): A sight is whichever landmark is drawn, and a tester names the landmark.
- **die Halbpension** (ABSTRACT): Not a thing to draw.
- **das Ausland** (ABSTRACT): Not a thing to draw.
- **empfehlen** (ABSTRACT): Not a thing to draw.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk travel-2: 9 nouns
  pencil      der  die  das
  brick         2    1    1
  brown         ·    1    ·
  camel         ·    1    ·
  coral         1    ·    ·
  leaf          1    ·    ·
  sky           1    ·    ·
  all           5    3    1
  leave-one-out: pencil predicts 5/9, base rate 5/9, lift 0 points
  next to a highlighter: sky→der 1/1 · coral→die 0/1 · leaf→das 0/1
```

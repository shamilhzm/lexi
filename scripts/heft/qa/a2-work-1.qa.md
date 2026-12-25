# Heftskizze QA: a2-work-1

<!-- Written by scripts/heft/qa.ts from a2-work-1.answers.json and a2-work-1.accept.json. Do not edit by hand. -->

25 drawn · **25 passed** · 0 failed · 0 untested · 0 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-work-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Pilot | pilot · der Pilot | ✓ | 1 | – | graphite 70% | 2540 |
| ✓ | der Arbeiter | construction worker · der Bauarbeiter | ✓ | 1 | der Handwerker ✓ sure | ochre 58% | 2663 |
| ✓ | der Reporter | reporter · die Reporterin | ✗ die | 1 | das Interview ✓ sure; das Interview ✓ sure | coral 60% | 3565 |
| ✓ | das Interview | interview · das Interview | ✓ | 2 | der Reporter ✓ sure; das Vorstellungsgespräch ✓ sure | coral 48% | 3681 |
| ✓ | das Vorstellungsgespräch | job interview · das Vorstellungsgespräch | ✓ | 1 | das Meeting ✓ sure; das Interview ✓ sure; das Interview ✓ sure | brown 40% | 3222 |
| ✓ | die Präsentation | presentation · die Präsentation | ✓ | 1 | die Rede ✓ sure; der Lehrer ✓ sure | coral 60% | 2969 |
| ✓ | die Rede | speech · die Rede | ✓ | 1 | die Präsentation ✓ sure | coral 65% | 2996 |
| ✓ | der Wissenschaftler | scientist · die Wissenschaftlerin | ✗ die | 1 | das Labor ✓ sure | skin2 43% | 2821 |
| ✓ | das Labor | laboratory · das Labor | ✓ | 1 | das Experiment ✓ sure; der Wissenschaftler ✓ sure | graphite 60% | 3236 |
| ✓ | das Experiment | experiment · das Experiment | ✓ | 1 | das Labor ✓ sure | leaf 70% | 2260 |
| ✓ | das Klassenzimmer | classroom · das Klassenzimmer | ✓ | 1 | die Tafel ✓ sure | leaf 53% | 2111 |
| ✓ | die Tafel | blackboard · die Tafel | ✓ | 1 | das Klassenzimmer ✓ sure | camel 61% | 1927 |
| ✓ | der Schulranzen | school bag · der Schulranzen | ✓ | 1 | der Rucksack ✓ sure | coral 89% | 3416 |
| ✓ | zeichnen | to draw · zeichnen | – | 1 | malen ✓ fairly sure | skin2 77% | 1462 |
| ✓ | basteln | to do crafts · basteln | – | 1 | – | ochre 49% | 3016 |
| ✓ | fotografieren | to photograph · fotografieren | – | 1 | – | graphite 63% | 3824 |
| ✓ | das Rätsel | puzzle · das Rätsel | ✓ | 1 | – | graphite 55% | 2150 |
| ✓ | das Poster | poster · das Poster | ✓ | 1 | aufhängen ✓ sure; die Pinnwand ✓ sure | sky 93% | 1430 |
| ✓ | wählen | to vote · wählen | – | 2 | – | brown 51% | 2471 |
| ✓ | gestresst | stress · der Stress | – | 1 | der Kopfschmerz ✓ sure | sky 55% | 3822 |
| ✓ | der Lärm | noise · der Lärm | ✓ | 1 | – | coral 53% | 3788 |
| ✓ | klingeln | to ring the doorbell · klingeln | – | 1 | klopfen ✓ sure | brick 64% | 1506 |
| ✓ | klopfen | to knock · klopfen | – | 1 | klingeln ✓ sure | camel 76% | 1120 |
| ✓ | der Kurier | delivery rider · der Fahrradkurier | ✓ | 1 | – | coral 51% | 3157 |
| ✓ | der Führerschein | driving licence · der Führerschein | ✓ | 1 | der Ausweis ✓ sure | coral 77% | 2581 |

## Redrawn after a blind failure

- **das Interview**: round 1, drawing 6f45814b42: “to tap on the shoulder” · antippen ✗ → round 2, drawing ac3e2fb26b: “interview” · das Interview ✓.
- **wählen**: round 1, drawing 479a311496: “election” · die Wahl ✗ → round 2, drawing 238026adec: “to vote” · wählen ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-work-1: 18 nouns
  pencil      der  die  das
  brown         ·    ·    1
  camel         ·    1    ·
  coral         5    2    1
  graphite      1    ·    2
  leaf          ·    ·    2
  ochre         1    ·    ·
  skin2         1    ·    ·
  sky           ·    ·    1
  all           8    3    7
  leave-one-out: pencil predicts 9/18, base rate 8/18, lift 6 points
  next to a highlighter: sky→der 0/1 · coral→die 2/8 · leaf→das 2/2
```

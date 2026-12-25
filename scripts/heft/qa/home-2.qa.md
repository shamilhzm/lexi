# Heftskizze QA: home-2

<!-- Written by scripts/heft/qa.ts from home-2.answers.json and home-2.accept.json. Do not edit by hand. -->

21 drawn · **21 passed** · 0 failed · 0 untested · 6 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (home-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | die Dusche | shower · die Dusche | ✓ | 1 | duschen ✓ sure | sky 76% | 1984 |
| ✓ | die Toilette | toilet · die Toilette | ✓ | 1 | – | sky 100% | 1356 |
| ✓ | baden | bath · die Badewanne | – | 1 | das Bad ✓ sure | sky 66% | 1855 |
| ✓ | duschen | shower · duschen | – | 1 | die Dusche ✓ sure | sky 75% | 3122 |
| ✓ | der Kühlschrank | fridge · der Kühlschrank | ✓ | 1 | – | sky 88% | 2411 |
| ✓ | der Herd | stove · der Herd | ✓ | 1 | der Ofen ✓ sure | graphite 81% | 1570 |
| ✓ | der Geschirrspüler | dishwasher · die Spülmaschine | ✗ die | 1 | die Waschmaschine ✓ sure | graphite 72% | 2411 |
| ✓ | die Kaffeemaschine | coffee maker · die Kaffeemaschine | ✓ | 1 | – | graphite 85% | 1688 |
| ✓ | die Waschmaschine | washing machine · die Waschmaschine | ✓ | 1 | der Waschsalon ✓ sure; der Geschirrspüler ✓ sure | sky 63% | 1814 |
| ✓ | der Waschsalon | laundromat · der Waschsalon | ✓ | 1 | die Waschmaschine ✓ sure | sky 90% | 2455 |
| ✓ | die Wäsche | laundry · die Wäsche | ✓ | 2 | trocknen ✓ sure; der Waschkorb ✓ sure | coral 36% | 2354 |
| ✓ | der Waschkorb | laundry basket · der Wäschekorb | ✓ | 1 | der Korb ✓ sure; die Wäsche ✓ sure; die Wäsche ✓ sure | camel 73% | 2044 |
| ✓ | das Bügeln | ironing · bügeln | (none) | 1 | – | leaf 60% | 3290 |
| ✓ | der Eimer | bucket · der Eimer | ✓ | 1 | der Mülleimer ✓ sure | coral 87% | 1115 |
| ✓ | der Müll | trash · der Müll | ✓ | 1 | – | graphite 95% | 1516 |
| ✓ | putzen | clean · putzen | – | 1 | aufheben ✓ sure; aufheben ✓ sure; wischen ✓ fairly sure | sky 76% | 2761 |
| ✓ | wischen | mop · wischen | – | 1 | putzen ✓ fairly sure | ochre 45% | 2376 |
| ✓ | aufräumen | tidy up · aufräumen | – | 1 | umziehen ✓ sure | camel 69% | 2170 |
| ✓ | umziehen | moving · umziehen | – | 1 | aufräumen ✓ sure | camel 73% | 2407 |
| ✓ | kochen | cooking · kochen | – | 2 | probieren ✓ sure; der Koch ✓ fairly sure; essen ✓ sure; grillen ✓ sure | brick 54% | 2341 |
| ✓ | waschen | wash · waschen | – | 1 | – | skin1 79% | 2003 |

## Redrawn after a blind failure

- **die Wäsche**: round 1, drawing 97006a2183: “clothesline” · die Wäscheleine ✗ → round 2, drawing 3adb7106f9: “laundry” · die Wäsche ✓.
- **kochen**: round 1, drawing 88b99d2f89: “cook” · kochen ✓ → round 2, drawing 1ea2fd8538: “cooking” · kochen ✓.

## Skipped

- **das Waschpulver** (DOUBT): A box of powder reads as detergent, which is das Waschmittel; nothing on an unlabelled box says washing powder.
- **der Trockner** (DOUBT): A tumble dryer is drawn as the washing machine is drawn; nothing in the picture parts them.
- **sortieren (Wäsche)** (DOUBT): Sorting the washing reads as the washing.
- **das WC** (DOUBT): The toilet of die Toilette; WC is what the sign on the door says, and a sign is text.
- **das Gerät** (ABSTRACT): Any device or machine at all.
- **die Maschine** (ABSTRACT): Any device or machine at all.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk home-2: 13 nouns
  pencil      der  die  das
  camel         1    ·    ·
  coral         1    1    ·
  graphite      3    1    ·
  leaf          ·    ·    1
  sky           2    3    ·
  all           7    5    1
  leave-one-out: pencil predicts 4/13, base rate 7/13, lift -23 points
  next to a highlighter: sky→der 2/5 · coral→die 1/2 · leaf→das 1/1
```

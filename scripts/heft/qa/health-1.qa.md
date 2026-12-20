# Heftskizze QA: health-1

<!-- Written by scripts/heft/qa.ts from health-1.answers.json and health-1.accept.json. Do not edit by hand. -->

11 drawn · **1 passed** · 0 failed · 10 untested · 26 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (health-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| … | die Hand | – | (none) | – | – | skin2 74% | 1154 |
| ✓ | der Fuß | foot · der Fuß | ✓ | 1 | – | skin2 68% | 928 |
| … | der Zahn | – | (none) | – | – | sky 62% | 675 |
| … | das Herz | – | (none) | – | – | brick 100% | 420 |
| … | der Arzt | – | (none) | – | – | sky 59% | 1874 |
| … | die Ärztin | doctor · die Ärztin | ✓ | 1 | – | sky 40% | 2063 |
| … | der Zahnarzt | dentist · der Zahnarzt | ✓ | 1 | – | sky 53% | 2627 |
| … | krank | – | – | – | – | leaf 80% | 1407 |
| … | träumen | dream · der Traum | – | 1 | – | sky 56% | 2364 |
| … | rauchen | smoker · der Raucher | – | 1 | – | brown 47% | 1972 |
| … | die Zigarette | – | (none) | – | – | graphite 59% | 758 |

## Open

- **die Hand** (untested): test it blind.
- **der Zahn** (untested): test it blind.
- **das Herz** (untested): test it blind.
- **der Arzt** (untested): test it blind.
- **die Ärztin** (untested): test it beside der Arzt.
- **der Zahnarzt** (untested): test it beside der Arzt, der Zahn.
- **krank** (untested): test it blind.
- **träumen** (untested): test it beside schlafen.
- **rauchen** (untested): test it beside die Zigarette.
- **die Zigarette** (untested): test it blind.

## Skipped

- **das Auge** (FACE): A part of the face: the style draws no faces.
- **der Mund** (FACE): A part of the face: the style draws no faces.
- **das Ohr** (FACE): A part of the face: the style draws no faces.
- **die Nase** (FACE): A part of the face: the style draws no faces.
- **das Gesicht** (FACE): A part of the face: the style draws no faces.
- **der Kopf** (DOUBT): A head with no face is a ball with hair; a tester names the person.
- **der Arm** (DOUBT): A part of the figure, which a tester names as the whole person.
- **das Bein** (DOUBT): A part of the figure, which a tester names as the whole person.
- **der Bauch** (DOUBT): A part of the figure, which a tester names as the whole person.
- **der Rücken** (DOUBT): A part of the figure, which a tester names as the whole person.
- **der Hals** (DOUBT): A part of the figure, which a tester names as the whole person.
- **der Finger** (DOUBT): A finger alone reads as the hand, or as pointing: die Hand, zeigen.
- **das Haar** (DOUBT): Hair is on every figure; alone it reads as a wig or a brush.
- **gesund** (DOUBT): Healthy shows as sport or fruit, which a tester names instead.
- **der Muskelkater** (DOUBT): Sore muscles, pain, fear and stress show in a face, and the style draws none.
- **wehtun** (DOUBT): Sore muscles, pain, fear and stress show in a face, and the style draws none.
- **die Angst** (DOUBT): Sore muscles, pain, fear and stress show in a face, and the style draws none.
- **der Stress** (DOUBT): Sore muscles, pain, fear and stress show in a face, and the style draws none.
- **das Fieber** (DOUBT): A fever is a thermometer, which a tester names: das Thermometer.
- **entspannen** (DOUBT): Relaxing is lying in a hammock or a deckchair, which a tester names instead.
- **der Patient** (DOUBT): A patient is an ill person in a doctor’s care: krank, der Arzt.
- **behandeln (Arzt)** (DOUBT): Treating is the doctor at work: der Arzt.
- **der Doktor** (DOUBT): The same picture as der Arzt, the standard word for it.
- **die Krankenschwester** (DOUBT): A nurse is told from a doctor by a cap no nurse wears now, or by a cross that is a protected emblem.
- **motivieren** (ABSTRACT): No thing to draw.
- **der Termin** (TEXT): An appointment is a date and a time written down.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk health-1: 8 nouns
  pencil      der  die  das
  brick         ·    ·    1
  graphite      ·    1    ·
  skin2         1    1    ·
  sky           3    1    ·
  all           4    3    1
  leave-one-out: pencil predicts 3/8, base rate 4/8, lift -13 points
  next to a highlighter: sky→der 3/4 · coral→die 0/0 · leaf→das 0/0
```

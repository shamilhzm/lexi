# Heftskizze QA: a2-verbs-1

<!-- Written by scripts/heft/qa.ts from a2-verbs-1.answers.json and a2-verbs-1.accept.json. Do not edit by hand. -->

26 drawn · **26 passed** · 0 failed · 0 untested · 0 skipped · 3 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-verbs-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | reden | to talk · sprechen | – | 3 | sich streiten ✓ sure | skin2 57% | 3996 |
| ✓ | rufen | to shout · rufen | – | 1 | singen ✓ sure; singen ✓ sure | skin3 53% | 2600 |
| ✓ | sich streiten | argument · der Streit | – | 1 | reden ✓ sure; reden ✓ sure; reden ✓ sure | skin3 42% | 3779 |
| ✓ | sich beeilen | to hurry · sich beeilen | – | 1 | laufen ✓ sure | brown 62% | 2754 |
| ✓ | verstecken | to hide · sich verstecken | – | 1 | – | brown 54% | 3471 |
| ✓ | stoppen | to stop · anhalten | – | 2 | – | brown 65% | 3907 |
| ✓ | brechen | to break · brechen | – | 1 | – | brown 38% | 1951 |
| ✓ | aufheben | to pick up · aufheben | – | 2 | putzen ✓ sure | sky 45% | 3075 |
| ✓ | rollen | to roll · rollen | – | 1 | – | graphite 77% | 594 |
| ✓ | tauschen | to exchange · tauschen | – | 1 | – | coral 35% | 2588 |
| ✓ | gießen | to water · gießen | – | 1 | der Garten ✓ sure | sky 62% | 3180 |
| ✓ | saugen | to vacuum · staubsaugen | – | 1 | der Staubsauger ✓ sure | brown 56% | 2731 |
| ✓ | verliebt | in love · verliebt | – | 1 | – | coral 47% | 3209 |
| ✓ | romantisch | romantic · romantisch | – | 1 | – | coral 86% | 2386 |
| ✓ | der Spaziergang | to walk the dog · Gassi gehen | (none) | 1 | gehen ✓ sure; wandern (Freizeit) ✓ sure | leaf 58% | 3117 |
| ✓ | das Fundbüro | lost and found · das Fundbüro | ✓ | 1 | der Flohmarkt ✓ sure | camel 79% | 3013 |
| ✓ | gegenüber | opposite · gegenüber | – | 1 | überqueren ✓ sure | graphite 58% | 1158 |
| ✓ | entlang | along · entlang | – | 1 | – | camel 65% | 1386 |
| ✓ | um | around · um ... herum | – | 1 | – | coral 53% | 1495 |
| ✓ | rauf | to go up · der Anstieg | – | 1 | runter ✓ sure | camel 83% | 625 |
| ✓ | runter | down · hinunter | – | 1 | rauf ✓ sure | camel 83% | 710 |
| ✓ | das Kreuz | cross · das Kreuz | ✓ | 1 | – | leaf 100% | 327 |
| ✓ | der Kreis | circle · der Kreis | ✓ | 1 | die Kugel ✓ sure | coral 100% | 461 |
| ✓ | die Kugel | ball · die Kugel | ✓ | 1 | der Kreis ✓ sure; der Ball ✓ sure | graphite 100% | 450 |
| ✓ | die Rolle | roll of tape · das Klebeband | ✗ das | 1 | – | camel 96% | 1321 |
| ✓ | der Alarm | alarm · der Alarm | ✓ | 1 | – | brick 57% | 1292 |

## Redrawn after a blind failure

- **reden**: round 1, drawing 9aff867a4c: “conversation” · das Gespräch ✗ → round 2, drawing c13ca439dc: “to explain” · erklären ✗ → round 3, drawing ab66d96071: “to talk” · sprechen ✓.
- **stoppen**: round 1, drawing 86c21b69fa: “hand” · die Hand ✗ → round 2, drawing be97cdf217: “to stop” · anhalten ✓.
- **aufheben**: round 1, drawing 1fcbbfcf75: “to lift” · heben ✗ → round 2, drawing dbdbcdf6ec: “to pick up” · aufheben ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-verbs-1: 7 nouns
  pencil      der  die  das
  brick         1    ·    ·
  camel         ·    1    1
  coral         1    ·    ·
  graphite      ·    1    ·
  leaf          1    ·    1
  all           3    2    2
  leave-one-out: pencil predicts 2/7, base rate 3/7, lift -14 points
  next to a highlighter: sky→der 0/0 · coral→die 0/1 · leaf→das 1/2
```

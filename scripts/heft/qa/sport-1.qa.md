# Heftskizze QA: sport-1

<!-- Written by scripts/heft/qa.ts from sport-1.answers.json and sport-1.accept.json. Do not edit by hand. -->

12 drawn · **12 passed** · 0 failed · 0 untested · 13 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (sport-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Ball | ball · der Ball | ✓ | 1 | die Kugel ✓ sure; der Fußball ✓ fairly sure; spielen ✓ sure; über ✓ sure | coral 76% | 501 |
| ✓ | der Fußball | football · der Fußball | ✓ | 1 | der Fußballer ✓ sure; der Ball ✓ fairly sure; der Sport ✓ sure | graphite 91% | 1367 |
| ✓ | schwimmen | swimming · schwimmen | – | 1 | tauchen ✓ sure; das Schwimmbad ✓ sure | sky 93% | 1112 |
| ✓ | wandern (Freizeit) | hiking · wandern | – | 1 | der Spaziergang ✓ sure; laufen ✓ sure | leaf 85% | 2035 |
| ✓ | reiten | horse riding · reiten | – | 1 | das Pferd ✓ sure | camel 68% | 3436 |
| ✓ | rudern | rowing · rudern | – | 1 | das Boot ✓ sure; das Schiff ✓ sure | brown 69% | 2154 |
| ✓ | tauchen | diving · tauchen | – | 1 | schwimmen ✓ sure | sky 91% | 2456 |
| ✓ | turnen | handstand · der Handstand | – | 1 | die Turnhalle ✓ sure | sky 46% | 1649 |
| ✓ | der Sport | sports equipment · der Sport | ✓ | 1 | der Fußball ✓ sure | graphite 61% | 1811 |
| ✓ | die Mannschaft | team · die Mannschaft | ✓ | 1 | die Leute ✓ sure; der Sieger ✓ sure | coral 75% | 5668 |
| ✓ | der Sieger | winner · der Sieger | ✓ | 1 | der Sportler ✓ sure; die Mannschaft ✓ sure | coral 73% | 2781 |
| ✓ | spielen | playing catch · werfen | – | 1 | werfen ✓ sure; der Ball ✓ sure | coral 41% | 4177 |

## Skipped

- **das Team** (DOUBT): The same picture as die Mannschaft; das Team is the word for a team at work too.
- **gewinnen** (DOUBT): Winning is the winner on the podium: der Sieger.
- **der Sieg** (DOUBT): Winning is the winner on the podium: der Sieger.
- **das Training** (DOUBT): Training is the sport itself: der Sport.
- **trainieren** (DOUBT): Training is the sport itself: der Sport.
- **der Spieler** (DOUBT): A player is named for the game: der Fußball, die Mannschaft.
- **der Fan** (DOUBT): A fan is a scarf and a flag, and in English the word is also a machine that blows air.
- **der Rekord** (ABSTRACT): A record is a number.
- **das Spiel** (DOUBT): A game is a board game or a match: each is its own word.
- **joggen** (DOUBT): Jogging is running, which a tester names: laufen.
- **die Fahrradtour** (DOUBT): A bike tour is a cyclist, which a tester names: das Fahrrad, Rad fahren.
- **das Ziel** (DOUBT): A goal is a target, a finish line or a destination; the football goal is das Tor.
- **das Fitnessstudio** (DOUBT): A gym is its machines and weights, which a tester names instead.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk sport-1: 5 nouns
  pencil      der  die  das
  coral         2    1    ·
  graphite      2    ·    ·
  all           4    1    0
  leave-one-out: pencil predicts 4/5, base rate 4/5, lift 0 points
  next to a highlighter: sky→der 0/0 · coral→die 1/3 · leaf→das 0/0
```

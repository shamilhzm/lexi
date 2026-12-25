# Heftskizze QA: a2-sport-1

<!-- Written by scripts/heft/qa.ts from a2-sport-1.answers.json and a2-sport-1.accept.json. Do not edit by hand. -->

23 drawn · **23 passed** · 0 failed · 0 untested · 1 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-sport-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Tor | goal · das Tor | ✓ | 1 | der Fußballer ✓ sure | leaf 97% | 1074 |
| ✓ | das Tennis | tennis · das Tennis | ✓ | 1 | – | sky 55% | 2441 |
| ✓ | der Basketball | basketball · der Basketball | ✓ | 1 | der Volleyball ✓ sure | sky 85% | 1498 |
| ✓ | der Volleyball | volleyball · der Volleyball | ✓ | 1 | der Basketball ✓ sure | ochre 52% | 1187 |
| ✓ | der Ski | ski · der Ski | ✓ | 1 | der Snowboarder ✓ sure; der Snowboarder ✓ sure | coral 73% | 2803 |
| ✓ | der Skischuh | ski boot · der Skischuh | ✓ | 1 | – | coral 70% | 3014 |
| ✓ | der Schlitten | sled · der Schlitten | ✓ | 1 | – | camel 63% | 2379 |
| ✓ | die Sporttasche | sports bag · die Sporttasche | ✓ | 1 | die Tasche ✓ sure | sky 72% | 2063 |
| ✓ | die Gitarre | guitar · die Gitarre | ✓ | 1 | der Musiker ✗ sure | camel 72% | 1997 |
| ✓ | das Klavier | piano · das Klavier | ✓ | 1 | – | brown 100% | 1051 |
| ✓ | das Instrument | musical instruments · das Instrument | ✓ | 1 | – | coral 68% | 3423 |
| ✓ | der Sportplatz | sports ground · der Sportplatz | ✓ | 2 | – | leaf 52% | 1785 |
| ✓ | die Turnhalle | gym · die Turnhalle | ✓ | 1 | turnen ✓ sure | camel 89% | 1619 |
| ✓ | das Karussell | carousel · das Karussell | ✓ | 1 | das Riesenrad ✓ sure | sky 48% | 3046 |
| ✓ | das Riesenrad | Ferris wheel · das Riesenrad | ✓ | 1 | das Karussell ✓ sure | sky 50% | 3588 |
| ✓ | der Fußballer | football player · der Fußballspieler | ✓ | 1 | das Tor ✓ sure; der Fußball ✓ sure | leaf 51% | 2891 |
| ✓ | das Rennen | race · das Rennen | ✓ | 1 | laufen ✓ sure | brown 74% | 5465 |
| ✓ | der Trainer | coach · der Trainer | ✓ | 1 | – | sky 52% | 2946 |
| ✓ | der Snowboarder | snowboarder · der Snowboarder | ✓ | 2 | der Ski ✓ sure | sky 45% | 4164 |
| ✓ | die Band | band · die Band | ✓ | 1 | das Konzert ✓ sure | coral 62% | 7975 |
| ✓ | das Konzert | concert · das Konzert | ✓ | 1 | die Band ✓ sure | brick 55% | 8175 |
| ✓ | singen | to sing · singen | – | 1 | der Musiker ✗ sure; rufen ✓ sure; rufen ✓ sure | coral 55% | 3725 |
| ✓ | der Sportler | athlete · der Sportler | ✓ | 1 | der Sieger ✓ sure | skin3 64% | 3514 |

## Redrawn after a blind failure

- **der Sportplatz**: round 1, drawing 6415c90551: “stadium” · das Stadion ✗ → round 2, drawing ecc4fea992: “sports ground” · der Sportplatz ✓.
- **der Snowboarder**: round 1, drawing 5efb323dd8: “snowboarding” · das Snowboarden ✗ → round 2, drawing 1b4f09a831: “snowboarder” · der Snowboarder ✓.

## Skipped

- **der Musiker** (DOUBT): Every picture names the instrument's own player: der Geiger, der Gitarrist.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-sport-1: 22 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         ·    ·    2
  camel         1    2    ·
  coral         2    1    1
  leaf          2    ·    1
  ochre         1    ·    ·
  skin3         1    ·    ·
  sky           3    1    3
  all          10    4    8
  leave-one-out: pencil predicts 8/22, base rate 10/22, lift -9 points
  next to a highlighter: sky→der 3/7 · coral→die 1/4 · leaf→das 1/3
```

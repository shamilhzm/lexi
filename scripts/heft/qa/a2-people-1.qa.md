# Heftskizze QA: a2-people-1

<!-- Written by scripts/heft/qa.ts from a2-people-1.answers.json and a2-people-1.accept.json. Do not edit by hand. -->

24 drawn · **24 passed** · 0 failed · 0 untested · 0 skipped · 4 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-people-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Dieb | thief · der Dieb | ✓ | 1 | stehlen ✓ sure | camel 65% | 2935 |
| ✓ | stehlen | pickpocket · der Taschendieb | – | 1 | der Dieb ✓ sure | sky 82% | 2080 |
| ✓ | klettern | to climb · klettern | – | 1 | steigen ✓ sure | graphite 87% | 2706 |
| ✓ | steigen | to go up · hinaufgehen | – | 1 | klettern ✓ sure | brown 47% | 2078 |
| ✓ | fallen | to fall · stürzen | – | 1 | – | brown 48% | 2243 |
| ✓ | fällen | to chop down · fällen | – | 1 | – | leaf 53% | 3178 |
| ✓ | bauen | to build · bauen | – | 2 | – | brick 83% | 2349 |
| ✓ | werfen | to throw · werfen | – | 1 | spielen ✓ sure | coral 78% | 1810 |
| ✓ | winken | to wave · winken | – | 1 | – | coral 50% | 3353 |
| ✓ | zeigen | to point · zeigen | – | 1 | – | ochre 47% | 2483 |
| ✓ | beten | to pray · beten | – | 1 | – | sky 48% | 2441 |
| ✓ | küssen | to kiss · küssen | – | 2 | das Paar ✓ sure | brown 40% | 4071 |
| ✓ | das Paar | couple · das Paar | ✓ | 1 | küssen ✓ sure; küssen ✓ sure | brown 49% | 5172 |
| ✓ | weinen | to cry · weinen | – | 1 | – | sky 40% | 3352 |
| ✓ | der Radfahrer | cyclist · der Radfahrer | ✓ | 2 | das Fahrrad ✓ sure | skin2 52% | 3344 |
| ✓ | der Motorradfahrer | motorcyclist · der Motorradfahrer | ✓ | 2 | der Motorroller ✓ sure | coral 59% | 4558 |
| ✓ | stark | strong · stark | – | 1 | der Muskel ✓ sure | coral 64% | 4717 |
| ✓ | der Astronaut | astronaut · der Astronaut | ✓ | 1 | – | ochre 37% | 2942 |
| ✓ | der Feuerwehrmann | firefighter · der Feuerwehrmann | ✓ | 1 | – | brick 75% | 2912 |
| ✓ | die Polizistin | policewoman · die Polizistin | ✓ | 1 | der Polizist ✓ sure | sky 57% | 3646 |
| ✓ | der Polizist | police officer · der Polizist | ✓ | 1 | die Polizistin ✓ sure | sky 68% | 3679 |
| ✓ | der Richter | judge · der Richter | ✓ | 1 | – | brown 66% | 2845 |
| ✓ | schwanger | pregnant · schwanger | – | 1 | – | coral 70% | 2035 |
| ✓ | blind | blind · blind | – | 1 | – | brown 47% | 2263 |

## Redrawn after a blind failure

- **bauen**: round 1, drawing ec88ee3f5e: “bricklayer” · der Maurer ✗ → round 2, drawing 977bf77502: “to build” · bauen ✓.
- **küssen**: round 1, drawing da5292e2f9: “love” · die Liebe ✗ → round 2, drawing 68223d98c1: “to kiss” · küssen ✓.
- **der Radfahrer**: round 1, drawing ea9452f01b: “bicycle courier” · der Fahrradkurier ✗ → round 2, drawing 6fe9fa7040: “cyclist” · der Radfahrer ✓.
- **der Motorradfahrer**: round 1, drawing a2eefa4eeb: “motorcycle” · das Motorrad ✗ → round 2, drawing 771c347541: “motorcyclist” · der Motorradfahrer ✓.

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-people-1: 9 nouns
  pencil      der  die  das
  brick         1    ·    ·
  brown         1    ·    1
  camel         1    ·    ·
  coral         1    ·    ·
  ochre         1    ·    ·
  skin2         1    ·    ·
  sky           1    1    ·
  all           7    1    1
  leave-one-out: pencil predicts 5/9, base rate 7/9, lift -22 points
  next to a highlighter: sky→der 1/2 · coral→die 0/1 · leaf→das 0/0
```

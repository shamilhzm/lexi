# Heftskizze QA: people-1

<!-- Written by scripts/heft/qa.ts from people-1.answers.json and people-1.accept.json. Do not edit by hand. -->

11 drawn · **11 passed** · 0 failed · 0 untested · 29 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (people-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Mann | man · der Mann | ✓ | 1 | der Vater ✓ sure; der Junge ✗ guessing; der Junge ✓ fairly sure; der Bauer ✓ sure; der König ✓ sure; der Junge ✓ fairly sure | sky 52% | 1932 |
| ✓ | die Frau | woman · die Frau | ✓ | 1 | die Mutter ✓ sure; das Mädchen ✓ sure | coral 65% | 2003 |
| ✓ | das Mädchen | girl · das Mädchen | ✓ | 1 | die Puppe ✓ sure; der Junge ✓ fairly sure; die Frau ✓ sure; der Junge ✓ sure; die Schülerin ✓ sure; der Junge ✓ sure | coral 67% | 2747 |
| ✓ | der Junge | boy · der Junge | ✓ | 3 | der Schüler ✓ sure; das Mädchen ✓ sure; der Mann ✓ fairly sure | leaf 47% | 1931 |
| ✓ | das Baby | baby · das Baby | ✓ | 1 | der Kinderwagen ✓ sure; die Mutter ✓ sure | skin1 39% | 1360 |
| ✓ | die Leute | people · die Leute | ✓ | 1 | die Familie ✓ fairly sure; die Mannschaft ✓ sure | sky 69% | 7031 |
| ✓ | die Familie | family · die Familie | ✓ | 1 | die Leute ✓ fairly sure | coral 46% | 6942 |
| ✓ | die Mutter | mother · die Mutter | ✓ | 1 | die Frau ✓ sure; das Baby ✓ sure; die Großmutter ✓ sure | sky 60% | 2895 |
| ✓ | der Vater | father · der Vater | ✓ | 1 | der Mann ✓ sure; der Großvater ✓ fairly sure | sky 48% | 5055 |
| ✓ | die Großmutter | grandmother · die Großmutter | ✓ | 1 | die Mutter ✓ sure | leaf 68% | 4106 |
| ✓ | der Großvater | grandfather · der Großvater | ✓ | 1 | der Vater ✓ fairly sure | camel 50% | 4089 |

## Redrawn after a blind failure

- **der Junge**: round 1, drawing 36a900c820: “boy” · der Junge ✓ → round 2, drawing 39c7c70ad2: “wave” · winken ✗ → round 3, drawing a9a721e422: “boy” · der Junge ✓.

## Skipped

- **das Kind** (DOUBT): A child is drawn as a girl or a boy: das Mädchen, der Junge.
- **die Eltern** (DOUBT): Two parents are drawn with their children: die Familie.
- **die Mama** (DOUBT): The same picture as die Mutter, the everyday word for it.
- **der Papa** (DOUBT): The same picture as der Vater, the everyday word for it.
- **die Oma** (DOUBT): The same picture as die Großmutter, the everyday word for it.
- **der Opa** (DOUBT): The same picture as der Großvater, the everyday word for it.
- **die Großeltern** (DOUBT): Two old people side by side are an old couple; with their grandchild they are die Familie.
- **der Mensch** (DOUBT): Any person: a man or a woman, der Mann or die Frau.
- **der/die Erwachsene** (DOUBT): A grown-up is der Mann or die Frau.
- **der Herr** (DOUBT): A gentleman is a man: der Mann.
- **der Langschläfer** (DOUBT): A late riser is someone asleep: schlafen.
- **der Stammbaum** (DOUBT): A family tree is a chart of faces and names.
- **verheiratet** (DOUBT): Being married is a couple or a ring: das Paar, der Ring.
- **heiraten** (DOUBT): Marrying is the wedding: die Hochzeit.
- **der Bruder** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **die Schwester** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **die Tochter** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Sohn** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **die Tante** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Onkel** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Neffe** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Enkel** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **die Geschwister** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **das Einzelkind** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Freund** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der Partner** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der/die Verwandte** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **der/die Bekannte** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.
- **geschieden** (RELATION): A relation, not a look: a boy is not a brother until someone else is in the picture.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk people-1: 11 nouns
  pencil      der  die  das
  camel         1    ·    ·
  coral         ·    2    1
  leaf          1    1    ·
  skin1         ·    ·    1
  sky           2    2    ·
  all           4    5    2
  leave-one-out: pencil predicts 2/11, base rate 5/11, lift -27 points
  next to a highlighter: sky→der 2/4 · coral→die 2/3 · leaf→das 0/2
```

# Heftskizze QA: adjectives-1

<!-- Written by scripts/heft/qa.ts from adjectives-1.answers.json and adjectives-1.accept.json. Do not edit by hand. -->

15 drawn · **15 passed** · 0 failed · 0 untested · 110 skipped · 2 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (adjectives-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | rot | red · rot | – | 2 | braun ✓ sure | brick 94% | 1939 |
| ✓ | blau | blue · blau | – | 1 | grau ✓ sure; grün ✓ sure | sky 100% | 1291 |
| ✓ | grün | green · grün | – | 1 | blau ✓ sure | leaf 100% | 1291 |
| ✓ | gelb | yellow · gelb | – | 1 | braun ✓ sure | ochre 100% | 1291 |
| ✓ | braun | brown · braun | – | 1 | rot ✓ fairly sure; gelb ✓ sure; rot ✓ sure | brown 100% | 1291 |
| ✓ | grau | gray · grau | – | 1 | blau ✓ sure | graphite 100% | 1291 |
| ✓ | die Farbe | paint · die Farbe | ✓ | 1 | malen ✓ fairly sure | sky 37% | 1983 |
| ✓ | voll | wet · nass | – | 1 | leer ✓ sure; das Wasser ✓ fairly sure; nass ✓ fairly sure | sky 100% | 1261 |
| ✓ | leer | empty · leer | – | 1 | voll ✓ sure; die Flasche ✓ fairly sure; das Glas ✓ fairly sure | graphite 99% | 1092 |
| ✓ | alt | worn-out shoe · kaputt | – | 2 | neu ✓ sure; der Schuh ✓ sure; kaputt ✓ fairly sure | sky 91% | 2112 |
| ✓ | neu | new · neu | – | 1 | alt ✓ sure; der Schuh ✓ fairly sure; nass ✓ sure; sauber ✓ fairly sure; alt ✓ sure | sky 97% | 2038 |
| ✓ | sauber | clean · sauber | – | 1 | schmutzig ✓ sure; der Teller ✓ sure; neu ✓ fairly sure | sky 97% | 1239 |
| ✓ | schmutzig | dirty plate · schmutzig | – | 1 | sauber ✓ sure; der Teller ✓ sure | sky 89% | 1414 |
| ✓ | heiß | hot · heiß | – | 1 | kalt ✓ sure; der Sommer ✓ sure; die Sonne ✓ sure; der Sommer ✗ guessing | coral 43% | 2713 |
| ✓ | gemütlich | cozy · gemütlich | – | 1 | der Sessel ✓ sure | camel 67% | 1596 |

## Redrawn after a blind failure

- **rot**: round 1, drawing d5c904f80d: “orange” · orange ✗ → round 2, drawing 9934240c90: “red” · rot ✓.
- **alt**: round 1, drawing d274e88e7c: “brown” · braun ✗ → round 2, drawing 204be0f7f6: “shoe” · der Schuh ✗ → round 3, drawing 204be0f7f6: “worn-out shoe” · kaputt ✓.

## Skipped

- **groß** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **klein** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **lang** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **kurz** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **hoch** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **breit** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **eng** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **dick** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **schwer** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **leicht** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **weit** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **fern** (DOUBT): A size, a length or a weight is seen only against another of its kind.
- **schnell** (DOUBT): A speed is seen only against another: a fast thing is named as the car, a slow one as the snail.
- **langsam** (DOUBT): A speed is seen only against another: a fast thing is named as the car, a slow one as the snail.
- **jung** (DOUBT): Young is a baby or a child, which a tester names as the baby or the child.
- **müde** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **traurig** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **glücklich** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **hungrig** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **lecker** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **zufrieden** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **begeistert** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **lustig** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **langweilig** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **sympathisch** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **freundlich** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **nett** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **lieb** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **höflich** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **herzlich** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **stressig** (FACE): A feeling or a manner shows in the face, and Heftskizze draws no faces.
- **beige** (DOUBT): No pencil in the box has this colour.
- **lila** (DOUBT): No pencil in the box has this colour.
- **rosa** (DOUBT): No pencil in the box has this colour.
- **türkis** (DOUBT): No pencil in the box has this colour.
- **pink** (DOUBT): No pencil in the box has this colour.
- **hellblau** (DOUBT): Light blue is the sky pencil, which is the picture of blau.
- **schwarz** (DOUBT): The ink is blue and the paper is the page: no pencil is black or white.
- **weiß** (DOUBT): The ink is blue and the paper is the page: no pencil is black or white.
- **bunt** (DOUBT): Three pencils cannot make a picture colourful.
- **teuer** (TEXT): A price is a figure on a tag.
- **billig** (TEXT): A price is a figure on a tag.
- **warm** (DOUBT): Warm sits between heiß and kalt; a picture of it reads as hot or sunny.
- **dunkel** (DOUBT): Dark and bright are a night or a lamp, which a tester names instead.
- **hell** (DOUBT): Dark and bright are a night or a lamp, which a tester names instead.
- **laut** (DOUBT): A sound has no picture; a loudspeaker or a finger on the lips is named for itself.
- **leise** (DOUBT): A sound has no picture; a loudspeaker or a finger on the lips is named for itself.
- **ruhig** (DOUBT): A sound has no picture; a loudspeaker or a finger on the lips is named for itself.
- **offen** (DOUBT): An open or a closed door is named as a door.
- **geschlossen** (DOUBT): An open or a closed door is named as a door.
- **geöffnet** (DOUBT): An open or a closed door is named as a door.
- **süß** (DOUBT): Sweet is sweets or a kitten, which a tester names instead.
- **blond** (DOUBT): Blond is someone with fair hair, whom a tester names as a woman or a man.
- **halb** (DOUBT): Half is half an apple or a cake, which a tester names instead.
- **tot** (DOUBT): A dead thing is a sad picture to meet a hundred times.
- **deutsch** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **englisch** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **europäisch** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **ausländisch** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **Deutschland** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **Österreich** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **die Schweiz** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **Frankreich** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **England** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **die USA** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **China** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **Polen** (DOUBT): A nation is a flag, which is an emblem, or an outline that needs a map round it.
- **der Europäer** (RELATION): A European or a foreigner is one only against a home.
- **der Ausländer** (RELATION): A European or a foreigner is one only against a home.
- **gut** (ABSTRACT): No thing to draw.
- **schlecht** (ABSTRACT): No thing to draw.
- **schön** (ABSTRACT): No thing to draw.
- **richtig** (ABSTRACT): No thing to draw.
- **wichtig** (ABSTRACT): No thing to draw.
- **interessant** (ABSTRACT): No thing to draw.
- **möglich** (ABSTRACT): No thing to draw.
- **natürlich** (ABSTRACT): No thing to draw.
- **toll** (ABSTRACT): No thing to draw.
- **separat** (ABSTRACT): No thing to draw.
- **korrekt** (ABSTRACT): No thing to draw.
- **erlaubt** (ABSTRACT): No thing to draw.
- **optimal** (ABSTRACT): No thing to draw.
- **wunderbar** (ABSTRACT): No thing to draw.
- **ziemlich** (ABSTRACT): No thing to draw.
- **ledig** (ABSTRACT): No thing to draw.
- **bekannt** (ABSTRACT): No thing to draw.
- **fremd** (ABSTRACT): No thing to draw.
- **einfach** (ABSTRACT): No thing to draw.
- **selbstständig** (ABSTRACT): No thing to draw.
- **beliebt** (ABSTRACT): No thing to draw.
- **modern** (ABSTRACT): No thing to draw.
- **pünktlich** (ABSTRACT): No thing to draw.
- **vorsichtig** (ABSTRACT): No thing to draw.
- **alle** (ABSTRACT): No thing to draw.
- **ganz** (ABSTRACT): No thing to draw.
- **genau** (ABSTRACT): No thing to draw.
- **letzte** (ABSTRACT): No thing to draw.
- **klar** (ABSTRACT): No thing to draw.
- **normal** (ABSTRACT): No thing to draw.
- **eilig** (ABSTRACT): No thing to draw.
- **bar** (ABSTRACT): No thing to draw.
- **fertig** (ABSTRACT): No thing to draw.
- **frei** (ABSTRACT): No thing to draw.
- **gebraucht** (ABSTRACT): No thing to draw.
- **automatisch** (ABSTRACT): No thing to draw.
- **anstrengend** (ABSTRACT): No thing to draw.
- **kulturell** (ABSTRACT): No thing to draw.
- **dort** (FUNCTION): A word that points or negates has no picture of its own.
- **nicht** (FUNCTION): A word that points or negates has no picture of its own.
- **erst** (FUNCTION): A word that points or negates has no picture of its own.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk adjectives-1: 1 nouns
  pencil      der  die  das
  sky           ·    1    ·
  all           0    1    0
  leave-one-out: pencil predicts 1/1, base rate 1/1, lift 0 points
  next to a highlighter: sky→der 0/1 · coral→die 0/0 · leaf→das 0/0
```

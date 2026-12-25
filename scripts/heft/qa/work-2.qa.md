# Heftskizze QA: work-2

<!-- Written by scripts/heft/qa.ts from work-2.answers.json and work-2.accept.json. Do not edit by hand. -->

10 drawn · **6 passed** · 0 failed · 4 untested · 76 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (work-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Bauer | farmer · der Bauer | ✓ | 1 | der Mann ✓ sure | ochre 48% | 2359 |
| … | der Bäcker | baker · der Bäcker | ✓ | 1 | die Bäckerei ✓ sure; der Koch ✓ sure; das Brot ✓ sure | brick 87% | 2406 |
| … | die Kellnerin | waitress · die Kellnerin | ✓ | 1 | das Restaurant ✓ sure; das Bier ✓ sure | coral 78% | 2499 |
| … | der Kassierer | cashier · der Kassierer | ✓ | 1 | die Kasse ✓ sure; der Supermarkt ✓ sure | sky 47% | 2588 |
| ✓ | der Schüler | student · der Schüler | ✓ | 1 | der Junge ✓ sure; der Junge ✓ sure; die Schülerin ✓ fairly sure; der Lehrer ✓ sure; die Prüfung ✓ fairly sure; lernen ✓ fairly sure | coral 74% | 2855 |
| ✓ | die Schülerin | student · die Schülerin | ✓ | 1 | das Mädchen ✓ sure; der Schüler ✓ fairly sure | leaf 64% | 3044 |
| ✓ | der König | king · der König | ✓ | 1 | der Mann ✓ sure | coral 74% | 2500 |
| ✓ | die Prüfung | exam · die Prüfung | ✓ | 1 | der Schüler ✓ fairly sure; die Uhr ✓ sure; lernen ✓ fairly sure | sky 77% | 4313 |
| ✓ | das Meeting | meeting · die Besprechung | ✗ die | 1 | der Laptop ✓ sure; das Büro ✓ sure | sky 76% | 5912 |
| … | die Gartenmöbel | patio set · die Terrasse | ✓ | 1 | das Café ✓ sure; der Garten ✓ sure; der Stuhl ✓ sure | leaf 58% | 1072 |

## Open

- **der Bäcker** (untested): test it beside der Konditor.
- **die Kellnerin** (untested): test it beside der Kellner.
- **der Kassierer** (untested): test it beside die Kassiererin.
- **die Gartenmöbel** (untested): test it beside der Biergarten.

## Skipped

- **der Kollege** (RELATION): A colleague, a boss, an employee or an owner is one only beside the others.
- **der Chef** (RELATION): A colleague, a boss, an employee or an owner is one only beside the others.
- **der Mitarbeiter** (RELATION): A colleague, a boss, an employee or an owner is one only beside the others.
- **der Inhaber** (RELATION): A colleague, a boss, an employee or an owner is one only beside the others.
- **die Freundin** (RELATION): A girlfriend is one only beside her partner.
- **die Firma** (DOUBT): A company is an office building, which a tester names as an office: das Büro.
- **der Test** (DOUBT): A test is the exam: die Prüfung.
- **die Besprechung** (DOUBT): A meeting, again: das Meeting.
- **unterrichten** (DOUBT): Teaching is the teacher at the board: der Lehrer.
- **die Note** (TEXT): A mark is a figure on a page.
- **die Aufgabe** (ABSTRACT): No thing to draw.
- **die Übung** (ABSTRACT): No thing to draw.
- **der Fehler** (ABSTRACT): No thing to draw.
- **das Zeitmanagement** (ABSTRACT): No thing to draw.
- **der Job** (ABSTRACT): No thing to draw.
- **die Stelle** (ABSTRACT): No thing to draw.
- **das Praktikum** (ABSTRACT): No thing to draw.
- **jobben** (ABSTRACT): No thing to draw.
- **arbeitslos** (ABSTRACT): No thing to draw.
- **der Arbeitsplatz** (ABSTRACT): No thing to draw.
- **die Arbeit** (ABSTRACT): No thing to draw.
- **verdienen** (ABSTRACT): No thing to draw.
- **das Studienfach** (ABSTRACT): No thing to draw.
- **das Stipendium** (ABSTRACT): No thing to draw.
- **das Studium** (ABSTRACT): No thing to draw.
- **das Beispiel** (ABSTRACT): No thing to draw.
- **die Situation** (ABSTRACT): No thing to draw.
- **die Regel** (ABSTRACT): No thing to draw.
- **die Verabredung** (ABSTRACT): No thing to draw.
- **absagen** (ABSTRACT): No thing to draw.
- **die Entschuldigung** (ABSTRACT): No thing to draw.
- **die Kinderbetreuung** (ABSTRACT): No thing to draw.
- **die Pause** (DOUBT): A break is a coffee cup or a bench, which a tester names instead.
- **der Feierabend** (DOUBT): A break is a coffee cup or a bench, which a tester names instead.
- **der Kurs** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **der Unterricht** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **die Klasse** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **die Sprachschule** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **der Intensivkurs** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **die Vorlesung (Uni)** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **der Schwimmkurs** (DOUBT): A course and lessons are a classroom, which a tester names as a class.
- **der Stift** (DOUBT): A pen or a pencil: der Kugelschreiber, der Bleistift.
- **der Verkäufer** (DOUBT): A salesperson behind a counter is named by the shop, not the job.
- **die Verkäuferin** (DOUBT): A salesperson behind a counter is named by the shop, not the job.
- **der Programmierer** (DOUBT): Someone at a computer is named as working; nothing tells this job from another.
- **der Webentwickler** (DOUBT): Someone at a computer is named as working; nothing tells this job from another.
- **der Informatiker** (DOUBT): Someone at a computer is named as working; nothing tells this job from another.
- **der Jurist** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **der Architekt** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **die Architektin** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **der Ingenieur** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **die Ingenieurin** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **der Chemiker** (DOUBT): A lawyer, an architect, an engineer and a chemist are a suit, plans, a helmet and flasks, which a tester names instead.
- **der Wirt** (DOUBT): A landlord is a barman, which a tester names as a bar.
- **der Schauspieler (Beruf)** (DOUBT): An actor is a stage, which a tester names as the theatre: das Theater.
- **der Student** (DOUBT): A student at university looks like a pupil: der Schüler.
- **die Studentin** (DOUBT): A student at university looks like a pupil: der Schüler.
- **studieren** (DOUBT): A student at university looks like a pupil: der Schüler.
- **der Professor** (DOUBT): A professor is a lecturer at a board, which a tester names as a teacher.
- **die Professorin** (DOUBT): A professor is a lecturer at a board, which a tester names as a teacher.
- **die Universität** (DOUBT): A university is a big building, which a tester names as a museum or a school.
- **die Mensa** (DOUBT): A university is a big building, which a tester names as a museum or a school.
- **das Studierendenwohnheim** (DOUBT): A university is a big building, which a tester names as a museum or a school.
- **der Hochschulsport** (DOUBT): A university is a big building, which a tester names as a museum or a school.
- **der Stundenplan** (TEXT): A timetable is a grid of writing.
- **die Mathematik** (TEXT): Mathematics is figures and signs.
- **das Mittagsmenü** (TEXT): A lunch menu is writing.
- **die Hausaufgabe** (DOUBT): Homework is a child at a desk, which a tester names as studying: lernen.
- **der Kindergarten** (DOUBT): A kindergarten is a playground, which a tester names instead.
- **der Babysitter** (DOUBT): A babysitter, a temp and a beginner are someone with a child or at work, which a tester names as the child or the work.
- **die Aushilfe** (DOUBT): A babysitter, a temp and a beginner are someone with a child or at work, which a tester names as the child or the work.
- **der Anfänger** (DOUBT): A babysitter, a temp and a beginner are someone with a child or at work, which a tester names as the child or the work.
- **der Gartentisch** (DOUBT): A garden table is the garden furniture: die Gartenmöbel.
- **die Person** (DOUBT): A person is anyone: der Mann, die Frau.
- **die Welt** (DOUBT): The world is a globe, which a tester names as the earth: die Erde.
- **der/die Jugendliche** (DOUBT): A teenager is a young person, which a tester names as a boy or a girl.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk work-2: 10 nouns
  pencil      der  die  das
  brick         1    ·    ·
  coral         2    1    ·
  leaf          ·    2    ·
  ochre         1    ·    ·
  sky           1    1    1
  all           5    4    1
  leave-one-out: pencil predicts 7/10, base rate 5/10, lift 20 points
  next to a highlighter: sky→der 1/3 · coral→die 1/3 · leaf→das 0/2
```

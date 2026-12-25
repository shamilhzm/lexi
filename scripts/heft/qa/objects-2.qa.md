# Heftskizze QA: objects-2

<!-- Written by scripts/heft/qa.ts from objects-2.answers.json and objects-2.accept.json. Do not edit by hand. -->

15 drawn · **9 passed** · 0 failed · 6 untested · 78 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (objects-2.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Bleistift | pencil · der Bleistift | ✓ | 1 | der Kugelschreiber ✓ sure; der Radiergummi ✓ sure | ochre 77% | 920 |
| … | der Kugelschreiber | pen · der Kugelschreiber | ✓ | 1 | der Bleistift ✓ sure; schreiben ✓ sure | sky 93% | 1094 |
| ✓ | der Radiergummi | eraser · der Radiergummi | ✓ | 1 | der Bleistift ✓ sure | coral 62% | 804 |
| … | das Heft | notebook · das Heft | ✓ | 2 | das Buch ✓ sure; das Papier ✓ sure; schreiben ✓ sure | coral 60% | 1688 |
| … | das Papier | papers · die Papiere | ✗ die | 1 | das Heft ✓ sure; das Heft ✓ sure | graphite 100% | 460 |
| … | der Brief | letter · der Brief | ✓ | 1 | die Briefmarke ✓ sure; schreiben ✓ sure | camel 100% | 1575 |
| ✓ | die Briefmarke | stamp · die Briefmarke | ✓ | 1 | der Brief ✓ sure; die Postkarte ✓ sure | sky 84% | 3065 |
| ✓ | die Postkarte | postcard · die Postkarte | ✓ | 1 | das Foto ✓ sure; die Briefmarke ✓ sure; die Karte ✓ sure | sky 78% | 2261 |
| … | die Zeitung | newspaper · die Zeitung | ✓ | 1 | der Kiosk ✓ sure; das Buch ✓ sure; der Kiosk ✓ sure | sky 54% | 830 |
| ✓ | die Musik | music · die Musik | ✓ | 1 | das Radio ✓ sure; hören ✓ sure; tanzen ✓ sure | coral 50% | 1207 |
| ✓ | der Film | film · der Film | ✓ | 1 | das Kino ✓ sure | graphite 85% | 1759 |
| ✓ | das Radio | radio · das Radio | ✓ | 1 | die Musik ✓ sure | coral 78% | 1264 |
| ✓ | die Karte | playing cards · die Spielkarten | ✓ | 1 | die Kreditkarte ✓ sure; die Postkarte ✓ sure; die Kinokarte ✓ sure | sky 82% | 2292 |
| … | der Kalender | calendar · der Kalender | ✓ | 1 | – | coral 100% | 1026 |
| ✓ | die Idee | idea · die Idee | ✓ | 1 | die Lampe ✓ sure; denken ✓ sure | ochre 58% | 2898 |

## Open

- **der Kugelschreiber** (untested): test it beside der Füller.
- **das Heft** (untested): test it beside das Notizbuch.
- **das Papier** (untested): test it beside der Zettel.
- **der Brief** (untested): test it beside der Umschlag.
- **die Zeitung** (untested): test it beside die Zeitschrift.
- **der Kalender** (untested): test it beside die Tabelle.

## Redrawn after a blind failure

- **das Heft**: round 1, drawing afb3fe609c: “book” · das Buch ✗ → round 2, drawing ef3170428a: “notebook” · das Heft ✓.

## Skipped

- **der Satz** (TEXT): Writing itself, and the style draws no letters.
- **die Adresse** (TEXT): Writing itself, and the style draws no letters.
- **die Anzeige** (TEXT): Writing itself, and the style draws no letters.
- **buchstabieren** (TEXT): Writing itself, and the style draws no letters.
- **die Anleitung** (TEXT): Writing itself, and the style draws no letters.
- **die Überschrift** (TEXT): Writing itself, and the style draws no letters.
- **die Notiz** (TEXT): Writing itself, and the style draws no letters.
- **die Liste** (TEXT): Writing itself, and the style draws no letters.
- **der Text** (TEXT): Writing itself, and the style draws no letters.
- **der Buchstabe** (TEXT): Writing itself, and the style draws no letters.
- **die Anrede** (TEXT): Writing itself, and the style draws no letters.
- **der Absender** (TEXT): Writing itself, and the style draws no letters.
- **das Formular** (TEXT): Writing itself, and the style draws no letters.
- **ausfüllen** (TEXT): Writing itself, and the style draws no letters.
- **der Familienname** (TEXT): Writing itself, and the style draws no letters.
- **das Anmeldeformular** (TEXT): Writing itself, and the style draws no letters.
- **der Name** (TEXT): Writing itself, and the style draws no letters.
- **der Vorname** (TEXT): Writing itself, and the style draws no letters.
- **der Nachname** (TEXT): Writing itself, and the style draws no letters.
- **ankreuzen** (TEXT): Writing itself, and the style draws no letters.
- **die Nummer** (NUMBER): A number is digits.
- **die Hausnummer** (NUMBER): A number is digits.
- **die Postleitzahl** (NUMBER): A number is digits.
- **die Zimmernummer** (NUMBER): A number is digits.
- **die Frage** (ABSTRACT): No thing to draw.
- **die Antwort** (ABSTRACT): No thing to draw.
- **das Problem** (ABSTRACT): No thing to draw.
- **der Plan** (ABSTRACT): No thing to draw.
- **beschreiben** (ABSTRACT): No thing to draw.
- **informieren** (ABSTRACT): No thing to draw.
- **die Anweisung** (ABSTRACT): No thing to draw.
- **die Beschreibung** (ABSTRACT): No thing to draw.
- **die Bitte** (ABSTRACT): No thing to draw.
- **die Neuigkeit** (ABSTRACT): No thing to draw.
- **der Vorteil** (ABSTRACT): No thing to draw.
- **das Thema** (ABSTRACT): No thing to draw.
- **bedeuten** (ABSTRACT): No thing to draw.
- **vermuten** (ABSTRACT): No thing to draw.
- **die Information** (ABSTRACT): No thing to draw.
- **der Teil** (ABSTRACT): No thing to draw.
- **bitten** (ABSTRACT): No thing to draw.
- **kriegen** (ABSTRACT): No thing to draw.
- **genug** (ABSTRACT): No thing to draw.
- **der Beruf** (ABSTRACT): No thing to draw.
- **die Sprache** (ABSTRACT): No thing to draw.
- **die Heimat** (ABSTRACT): No thing to draw.
- **die Staatsangehörigkeit** (ABSTRACT): No thing to draw.
- **der Wohnort** (ABSTRACT): No thing to draw.
- **die Muttersprache (L1)** (ABSTRACT): No thing to draw.
- **die Anmeldung** (ABSTRACT): No thing to draw.
- **beantragen** (ABSTRACT): No thing to draw.
- **der Familienstand** (ABSTRACT): No thing to draw.
- **der Geburtsort** (ABSTRACT): No thing to draw.
- **das Alter** (ABSTRACT): No thing to draw.
- **geboren** (ABSTRACT): No thing to draw.
- **der Zeitungsartikel** (DOUBT): A newspaper article is the newspaper: die Zeitung.
- **die Kopie** (DOUBT): A copy is a second sheet that looks like the first, which a tester names as paper.
- **erzählen** (DOUBT): Telling and explaining are someone talking, which a tester names as talking.
- **erklären** (DOUBT): Telling and explaining are someone talking, which a tester names as talking.
- **der Empfänger** (RELATION): A recipient is one only beside the sender.
- **der Schalter** (DOUBT): Der Schalter is a counter and a switch, and a tester names either as itself.
- **die Ansage** (DOUBT): An announcement is a loudspeaker, which a tester names instead.
- **die Durchsage** (DOUBT): An announcement is a loudspeaker, which a tester names instead.
- **der Glückwunsch** (DOUBT): Congratulations are a handshake or flowers, which a tester names instead.
- **aufschreiben** (DOUBT): Writing something down is writing: schreiben.
- **das Gewicht** (DOUBT): A weight is a scale, which a tester names: die Waage.
- **das Gespräch** (DOUBT): A conversation is two people talking, which a tester names as talking.
- **der Kursleiter** (DOUBT): A course leader is a teacher: der Lehrer.
- **das Fernsehen** (DOUBT): Television is the set: der Fernseher.
- **der Bogen** (DOUBT): Der Bogen is an arc, a bow and a sheet; no one picture is all three.
- **das Schwarze Brett** (DOUBT): The notice board is die Pinnwand, drawn already.
- **das Land** (DOUBT): A country, as a place, is a landscape a tester names as fields or a farm.
- **unterschreiben** (DOUBT): Signing is a pen on a form, which a tester names as writing.
- **der Beamte** (DOUBT): An official and customs are a uniform at a desk, which a tester names as police.
- **der Zoll** (DOUBT): An official and customs are a uniform at a desk, which a tester names as police.
- **männlich** (DOUBT): Male and female are symbols, which the style does not draw.
- **weiblich** (DOUBT): Male and female are symbols, which the style does not draw.
- **verboten** (DOUBT): Forbidden is a sign, and a sign names what it forbids.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk objects-2: 15 nouns
  pencil      der  die  das
  camel         1    ·    ·
  coral         2    1    2
  graphite      1    ·    1
  ochre         1    1    ·
  sky           1    4    ·
  all           6    6    3
  leave-one-out: pencil predicts 5/15, base rate 6/15, lift -7 points
  next to a highlighter: sky→der 1/5 · coral→die 1/5 · leaf→das 0/0
```

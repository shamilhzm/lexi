# Heftskizze QA: social-1

<!-- Written by scripts/heft/qa.ts from social-1.answers.json and social-1.accept.json. Do not edit by hand. -->

10 drawn · **10 passed** · 0 failed · 0 untested · 38 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (social-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Geburtstag | birthday cake · der Geburtstag | ✓ | 1 | die Kerze ✓ sure; der Kuchen ✓ fairly sure; die Party ✓ fairly sure | camel 87% | 1850 |
| ✓ | das Geschenk | gift · das Geschenk | ✓ | 1 | schenken ✓ sure; das Paket ✓ sure; die Schachtel ✓ sure | coral 76% | 795 |
| ✓ | die Hochzeit | wedding · die Hochzeit | ✓ | 1 | – | graphite 68% | 4518 |
| ✓ | die Party | party · die Party | ✓ | 1 | die Dekoration ✓ fairly sure; der Geburtstag ✓ fairly sure; die Disco ✓ sure | coral 51% | 2776 |
| ✓ | anstoßen | cheers · Prost | – | 1 | das Glas ✓ sure | ochre 59% | 2310 |
| ✓ | das Picknick | picnic · das Picknick | ✓ | 1 | grillen ✓ sure | coral 72% | 1017 |
| ✓ | tanzen | dance · tanzen | – | 1 | springen ✓ sure; die Disco ✓ sure; die Musik ✓ sure | coral 77% | 2316 |
| ✓ | die Disco | disco ball · die Disco | ✓ | 1 | die Party ✓ sure; tanzen ✓ sure | graphite 62% | 776 |
| ✓ | malen | painting · das Gemälde | – | 1 | zeichnen ✓ fairly sure; die Farbe ✓ fairly sure | leaf 72% | 791 |
| ✓ | das Museum | museum · das Museum | ✓ | 1 | das Theater ✓ sure | graphite 48% | 1101 |

## Skipped

- **feiern** (DOUBT): Celebrating is a party: die Party.
- **die Einladung** (TEXT): An invitation is a card with writing on it.
- **einladen** (DOUBT): Inviting is a card or a call: die Einladung.
- **lächeln** (DOUBT): A smile and a laugh are faces, and the style draws none.
- **lachen** (DOUBT): A smile and a laugh are faces, and the style draws none.
- **gratulieren** (DOUBT): Congratulating is a handshake or flowers, which a tester names instead.
- **sich vorstellen** (DOUBT): Introducing oneself is a handshake, which a tester names instead.
- **sich kümmern** (DOUBT): Taking care of someone is helping: helfen.
- **das Glück** (DOUBT): Luck is a four-leaf clover or a horseshoe, which a tester names instead.
- **kennenlernen** (DOUBT): Getting to know someone is a handshake: treffen.
- **das Wiedersehen** (DOUBT): A reunion is a hug, which a tester names instead.
- **der Gast** (RELATION): A guest, a member or a partner is one only beside the host, the club or the other partner.
- **das Mitglied** (RELATION): A guest, a member or a partner is one only beside the host, the club or the other partner.
- **die Partnerin** (RELATION): A guest, a member or a partner is one only beside the host, the club or the other partner.
- **mitmachen** (ABSTRACT): No thing to draw.
- **das Interesse** (ABSTRACT): No thing to draw.
- **der Kontakt** (ABSTRACT): No thing to draw.
- **der Wunsch** (ABSTRACT): No thing to draw.
- **entschuldigen** (ABSTRACT): No thing to draw.
- **wünschen** (ABSTRACT): No thing to draw.
- **der Verein** (ABSTRACT): No thing to draw.
- **das Gefühl** (ABSTRACT): No thing to draw.
- **das Hobby** (ABSTRACT): No thing to draw.
- **die Freizeit** (ABSTRACT): No thing to draw.
- **der Spaß** (ABSTRACT): No thing to draw.
- **die Veranstaltung** (ABSTRACT): No thing to draw.
- **der Künstler** (DOUBT): An artist is a painter at an easel, which a tester names: der Maler, malen.
- **die Kunst** (ABSTRACT): Art is any work of it: das Bild, malen.
- **der Roman** (DOUBT): A novel is a book: das Buch.
- **das Gedicht** (TEXT): A poem is writing.
- **das Lied** (DOUBT): A song is notes, which a tester names as music: die Musik.
- **der Schriftsteller** (DOUBT): A writer is someone writing: schreiben.
- **das Hörspiel** (DOUBT): A radio play is a radio: das Radio.
- **das Publikum** (DOUBT): An audience is rows of people facing a stage: das Theater.
- **die Premiere** (DOUBT): A premiere is a cinema or a theatre: das Kino, das Theater.
- **inszenieren** (DOUBT): Staging a play is the theatre: das Theater.
- **der Eintritt** (DOUBT): Admission is a ticket: die Eintrittskarte.
- **die Führung** (DOUBT): A guided tour is a group behind a guide, which a tester names as tourists.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk social-1: 7 nouns
  pencil      der  die  das
  camel         1    ·    ·
  coral         ·    1    2
  graphite      ·    2    1
  all           1    3    3
  leave-one-out: pencil predicts 2/7, base rate 3/7, lift -14 points
  next to a highlighter: sky→der 0/0 · coral→die 1/3 · leaf→das 0/0
```

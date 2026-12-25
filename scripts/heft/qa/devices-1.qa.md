# Heftskizze QA: devices-1

<!-- Written by scripts/heft/qa.ts from devices-1.answers.json and devices-1.accept.json. Do not edit by hand. -->

12 drawn · **12 passed** · 0 failed · 0 untested · 19 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (devices-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Telefon | telephone · das Telefon | ✓ | 1 | das Handy ✓ sure; das Fax ✓ sure | brick 92% | 2923 |
| ✓ | das Handy | smartphone · das Handy | ✓ | 1 | die App ✓ sure; das Telefon ✓ sure; das Tablet ✓ fairly sure | graphite 61% | 4075 |
| ✓ | das Tablet | tablet · das Tablet | ✓ | 1 | das E-Book ✓ sure; der Laptop ✓ sure; das Handy ✓ fairly sure | graphite 59% | 2563 |
| ✓ | der Computer | computer · der Computer | ✓ | 1 | der Bildschirm ✓ sure; der Laptop ✓ sure; klicken ✓ sure | graphite 63% | 1877 |
| ✓ | der Laptop | laptop · der Laptop | ✓ | 1 | der Computer ✓ sure; das Tablet ✓ sure; das Meeting ✓ sure; arbeiten ✓ sure | graphite 68% | 1300 |
| ✓ | die Kamera | camera · die Kamera | ✓ | 1 | das Foto ✓ sure | brown 55% | 1174 |
| ✓ | das Foto | photos · die Fotos | ✗ die | 1 | die Kamera ✓ sure; die Postkarte ✓ sure | sky 81% | 2269 |
| ✓ | der Drucker | printer · der Drucker | ✓ | 1 | das Fax ✓ sure | graphite 86% | 1089 |
| ✓ | das Fax | fax machine · das Faxgerät | ✓ | 1 | der Drucker ✓ sure; das Telefon ✓ sure | camel 93% | 2787 |
| ✓ | telefonieren | phone call · telefonieren | – | 1 | hören ✓ fairly sure | ochre 70% | 2813 |
| ✓ | klicken | click · klicken | – | 1 | der Computer ✓ sure | sky 89% | 1081 |
| ✓ | fernsehen | watch TV · fernsehen | – | 1 | der Fernseher ✓ sure | sky 63% | 2542 |

## Skipped

- **das Smartphone** (DOUBT): The phone of das Handy: one picture cannot tell them apart.
- **anrufen** (DOUBT): Calling looks like telefonieren in one frame.
- **der Anruf** (DOUBT): A call is someone on the phone, which is telefonieren.
- **anklicken** (DOUBT): The click of klicken.
- **drucken** (DOUBT): Printing is der Drucker at work.
- **der Akku** (DOUBT): A rechargeable battery looks like any battery, which is die Batterie.
- **das Bild** (DOUBT): A picture of a picture is whatever it shows: a painting (das Gemälde) or a photo (das Foto).
- **eingeben** (DOUBT): Entering is typing, and typing at a keyboard is read as working at it or as the keyboard (die Tastatur).
- **senden** (DOUBT): Sending is a message leaving, and a message is its words.
- **die Nachricht** (TEXT): A message is its words.
- **die Nachricht (SMS)** (TEXT): A message is its words.
- **die E-Mail** (TEXT): A message is its words.
- **die Website** (TEXT): A website is its page of words.
- **die Telefonnummer** (TEXT): A number or an address is its writing.
- **die Handynummer** (TEXT): A number or an address is its writing.
- **die Vorwahl** (TEXT): A number or an address is its writing.
- **die E-Mail-Adresse** (TEXT): A number or an address is its writing.
- **das Internet** (ABSTRACT): Not a thing to draw.
- **funktionieren** (ABSTRACT): Not a thing to draw.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk devices-1: 9 nouns
  pencil      der  die  das
  brick         ·    ·    1
  brown         ·    1    ·
  camel         ·    ·    1
  graphite      3    ·    2
  sky           ·    ·    1
  all           3    1    5
  leave-one-out: pencil predicts 3/9, base rate 5/9, lift -22 points
  next to a highlighter: sky→der 0/1 · coral→die 0/0 · leaf→das 0/0
```

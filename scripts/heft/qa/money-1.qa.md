# Heftskizze QA: money-1

<!-- Written by scripts/heft/qa.ts from money-1.answers.json and money-1.accept.json. Do not edit by hand. -->

16 drawn · **16 passed** · 0 failed · 0 untested · 28 skipped · 1 of them on a later drawing

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (money-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | das Geld | money · das Geld | ✓ | 1 | die Münze ✓ sure; bezahlen ✓ sure | leaf 83% | 1706 |
| ✓ | die Kreditkarte | credit card · die Karte | ✓ | 1 | bezahlen ✓ sure; die Karte ✓ sure | sky 92% | 1905 |
| ✓ | die Kasse | cash register · die Kasse | ✓ | 1 | der Automat ✓ sure; der Kassierer ✓ sure | graphite 72% | 1727 |
| ✓ | die Dose | can · die Dose | ✓ | 1 | die Flasche ✓ sure | graphite 69% | 741 |
| ✓ | die Tüte | paper bag · die Tüte | ✓ | 1 | die Tasche ✓ fairly sure | camel 93% | 628 |
| ✓ | die Schachtel | box · die Kiste | ✓ | 1 | der Karton ✓ fairly sure; in ✓ fairly sure; auf ✓ fairly sure; das Geschenk ✓ sure | camel 83% | 512 |
| ✓ | die Lebensmittel | groceries · die Lebensmittel | ✓ | 1 | einkaufen ✓ sure | camel 45% | 1436 |
| ✓ | der Automat | vending machine · der Automat | ✓ | 1 | der Geldautomat ✓ sure; die Kasse ✓ sure | coral 69% | 1070 |
| ✓ | der Kiosk | kiosk · der Kiosk | ✓ | 2 | das Geschäft ✓ sure; die Zeitung ✓ sure | camel 84% | 2302 |
| ✓ | der Supermarkt | supermarket · der Supermarkt | ✓ | 1 | einkaufen ✓ sure; das Geschäft ✓ sure; der Kassierer ✓ sure | ochre 38% | 3840 |
| ✓ | der Markt | market · der Markt | ✓ | 1 | der Flohmarkt ✓ sure; das Geschäft ✓ sure | camel 55% | 2257 |
| ✓ | das Restaurant | restaurant · das Restaurant | ✓ | 1 | das Café ✓ sure; die Kellnerin ✓ sure | sky 84% | 838 |
| ✓ | das Café | cafe · das Café | ✓ | 1 | der Kaffee ✓ sure; das Restaurant ✓ sure; die Gartenmöbel ✓ sure | coral 92% | 1370 |
| ✓ | die Polizei | police car · das Polizeiauto | ✗ das | 1 | das Auto ✓ sure | sky 85% | 1116 |
| ✓ | einkaufen | shopping cart · der Einkaufswagen | – | 1 | die Lebensmittel ✓ sure; der Supermarkt ✓ sure | camel 46% | 2488 |
| ✓ | bezahlen | card payment · die Kartenzahlung | – | 1 | die Kreditkarte ✓ sure; das Geld ✓ sure | graphite 63% | 1990 |

## Redrawn after a blind failure

- **der Kiosk**: round 1, drawing 3709e5bd07: “shop” · der Laden ✗ → round 2, drawing 645f9d19cb: “kiosk” · der Kiosk ✓.

## Skipped

- **zahlen** (DOUBT): Paying is bezahlen, the same act.
- **kaufen** (DOUBT): Buying is shopping or paying: einkaufen, bezahlen.
- **verkaufen** (DOUBT): Selling is a stall-holder with a customer, which a tester names as the market.
- **der Einkauf** (DOUBT): Shopping, as a noun, is the act: einkaufen.
- **der Preis** (TEXT): A price is figures on a tag.
- **das Gramm** (NUMBER): A unit of measure is a figure on a scale.
- **das Pfund** (NUMBER): A unit of measure is a figure on a scale.
- **der Liter** (NUMBER): A unit of measure is a figure on a scale.
- **das Kilo** (NUMBER): A unit of measure is a figure on a scale.
- **das Stück** (DOUBT): A piece is a piece of anything, which a tester names as the thing.
- **die Packung** (DOUBT): A packet is a box: die Schachtel.
- **der Einkaufszettel** (TEXT): A shopping list is writing.
- **die Einkaufsliste** (TEXT): A shopping list is writing.
- **die Größe** (TEXT): A size is a figure on a label.
- **günstig** (DOUBT): Good value is a price, which is figures.
- **das Konto** (ABSTRACT): No thing to draw.
- **überweisen** (ABSTRACT): No thing to draw.
- **das Produkt** (ABSTRACT): No thing to draw.
- **das Angebot** (ABSTRACT): No thing to draw.
- **der Rabatt** (TEXT): A discount and a special offer are figures on a sign.
- **das Angebot (Laden)** (TEXT): A discount and a special offer are figures on a sign.
- **der Euro** (TEXT): A currency is its sign and the figures on its coins.
- **der Cent** (TEXT): A currency is its sign and the figures on its coins.
- **der Prospekt** (TEXT): A brochure is print.
- **der Kunde** (RELATION): A customer is one only beside the shop.
- **der Laden** (DOUBT): A shop is das Geschäft, drawn already.
- **die Halle** (DOUBT): A hall is a big room, which a tester names as a room or a gym.
- **das Oktoberfest** (DOUBT): The Oktoberfest is beer and pretzels, which a tester names instead.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk money-1: 14 nouns
  pencil      der  die  das
  camel         2    3    ·
  coral         1    ·    1
  graphite      ·    2    ·
  leaf          ·    ·    1
  ochre         1    ·    ·
  sky           ·    2    1
  all           4    7    3
  leave-one-out: pencil predicts 7/14, base rate 7/14, lift 0 points
  next to a highlighter: sky→der 0/3 · coral→die 0/2 · leaf→das 1/1
```

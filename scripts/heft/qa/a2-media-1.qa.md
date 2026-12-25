# Heftskizze QA: a2-media-1

<!-- Written by scripts/heft/qa.ts from a2-media-1.answers.json and a2-media-1.accept.json. Do not edit by hand. -->

25 drawn · **25 passed** · 0 failed · 0 untested · 0 skipped

Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it
in English and in German. It passes when the first English answer or the German one names the card,
against answers fixed before the first round (a2-media-1.accept.json). The alternatives never count, and the
article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both
words given, and pass only if told apart with the drawings that ship.

| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |
|---|---|---|---|---|---|---|---|
| ✓ | der Bildschirm | screen · der Bildschirm | ✓ | 1 | der Computer ✓ sure; der Fernseher ✓ sure | graphite 59% | 1134 |
| ✓ | herunterladen | download · herunterladen | – | 1 | – | sky 47% | 710 |
| ✓ | der Chat | chat · der Chat | ✓ | 1 | die Sprachnachricht ✓ sure | graphite 77% | 2042 |
| ✓ | die Sprachnachricht | voice message · die Sprachnachricht | ✓ | 1 | der Chat ✓ sure | leaf 92% | 1258 |
| ✓ | das Passwort | password · das Passwort | ✓ | 1 | – | ochre 78% | 1109 |
| ✓ | das WLAN | Wi-Fi · das WLAN | ✓ | 1 | – | sky 69% | 1252 |
| ✓ | die App | app · die App | ✓ | 1 | das Handy ✓ sure | coral 50% | 2014 |
| ✓ | die Webseite | website · die Webseite | ✓ | 1 | das Video ✓ sure | sky 82% | 2957 |
| ✓ | das E-Book | e-book · das E-Book | ✓ | 1 | das Tablet ✓ sure | graphite 87% | 2342 |
| ✓ | das Video | video · das Video | ✓ | 1 | die Webseite ✓ sure | sky 77% | 792 |
| ✓ | die Grafik | chart · das Diagramm | ✗ das | 1 | – | leaf 66% | 678 |
| ✓ | die Tabelle | table · die Tabelle | ✓ | 1 | der Kalender ✓ sure | ochre 51% | 1046 |
| ✓ | der Comic | comic · der Comic | ✓ | 1 | – | sky 78% | 2096 |
| ✓ | die Zeitschrift | magazine · die Zeitschrift | ✓ | 1 | die Zeitung ✓ sure | coral 67% | 2299 |
| ✓ | das Notizbuch | notebook · das Notizbuch | ✓ | 1 | das Tagebuch ✓ sure; das Heft ✓ sure | leaf 83% | 2421 |
| ✓ | das Tagebuch | diary · das Tagebuch | ✓ | 1 | das Notizbuch ✓ sure | brick 81% | 2033 |
| ✓ | der Füller | fountain pen · der Füller | ✓ | 1 | der Kugelschreiber ✓ sure | coral 79% | 1432 |
| ✓ | das Blatt | leaf · das Blatt | ✓ | 1 | – | leaf 100% | 549 |
| ✓ | der Zettel | note · der Zettel | ✓ | 1 | das Papier ✓ sure | graphite 89% | 1623 |
| ✓ | der Umschlag | envelope · der Briefumschlag | ✓ | 1 | der Brief ✓ fairly sure | camel 82% | 618 |
| ✓ | das Paket | parcel · das Paket | ✓ | 1 | das Geschenk ✓ sure; der Karton ✓ sure | camel 82% | 1054 |
| ✓ | die Paketstation | parcel locker · die Packstation | ✓ | 1 | – | graphite 87% | 1217 |
| ✓ | der Aufkleber | sticker · der Aufkleber | ✓ | 1 | – | sky 67% | 1878 |
| ✓ | die Unterschrift | signature · die Unterschrift | ✓ | 1 | schreiben ✓ sure | sky 100% | 1893 |
| ✓ | markieren | to highlight · markieren | – | 1 | – | coral 64% | 3633 |

## Skipped

None in this chunk.

## Gender colour

No pencil may predict the article (scripts/heft/gender.ts).

```
chunk a2-media-1: 23 nouns
  pencil      der  die  das
  brick         ·    ·    1
  camel         1    ·    1
  coral         1    2    ·
  graphite      3    1    1
  leaf          ·    2    2
  ochre         ·    1    1
  sky           2    2    2
  all           7    8    8
  leave-one-out: pencil predicts 7/23, base rate 8/23, lift -4 points
  next to a highlighter: sky→der 2/6 · coral→die 2/3 · leaf→das 2/4
```

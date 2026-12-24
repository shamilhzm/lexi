// A2, the words with no picture: triaged as one list before the first chunk was drawn, so
// that no word is forgotten and the chunks hold only words to draw. A word skipped in a
// chunk's own file was tried or reconsidered there. Where two words would get the same
// picture, the everyday word has it and the other is a DOUBT skip that names it.
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { skip } = c;

// ---- Due to be merged into another card (BACKLOG, *Found while closing tier 1*, 1).
skip('DOUBT', 'Carded twice and due to be merged; the merged card is judged then.', 'der Club', 'der Klub', 'die Disko', 'selbständig');

// ---- The same picture as a word that has it. "→" names the word.
const same = (has: string, ...words: string[]) => skip('DOUBT', `The same picture as ${has}, which has it.`, ...words);
same('das Sofa', 'die Couch');
same('der Aufzug', 'der Lift', 'der Fahrstuhl');
same('das Bad', 'das Badezimmer');
same('die Küche', 'die Einbauküche');
same('die Toilette', 'das Klo');
same('der Tisch', 'der Küchentisch');
same('die Tasse', 'die Kaffeetasse');
same('der Waschsalon', 'die Wäscherei');
same('die Mülltonne', 'die Tonne');
same('der Karton or die Kiste', 'die Box', 'der Kasten');
same('umziehen', 'der Umzug', 'ziehen nach + D');
same('die Etage', 'das Stockwerk', 'das Geschoss');
same('die Treppe', 'das Treppenhaus');
same('das Gebäude', 'der Altbau');
same('das Obst', 'die Frucht');
same('die Nudel', 'die Pasta');
same('das Hähnchen', 'das Hühnchen', 'der Gänsebraten');
same('der Löffel', 'der Esslöffel');
same('der Wein', 'der Rotwein', 'der Weißwein');
same('das Restaurant', 'das Gasthaus', 'der Gasthof', 'die Pizzeria', 'die Gastronomie');
same('die Kantine', 'die Cafeteria');
same('kochen', 'zubereiten');
same('grillen', 'die Grillparty');
same('das Büfett', 'das Frühstücksbüfett');
same('das Wasser', 'das Mineralwasser');
same('der Automat', 'der Getränkeautomat');
same('die Kellnerin or der Kellner', 'servieren', 'die Bedienung');
same('das Hotel', 'die Pension', 'die Unterkunft');
same('das Auto', 'der Pkw', 'der Wagen');
same('der LKW', 'der Lastwagen');
same('fahren', 'der Autofahrer', 'der Kraftfahrer', 'hinfahren', 'mitfahren', 'die Fahrt');
same('der Unfall', 'der Autounfall');
same('die Garage or das Parkhaus', 'die Tiefgarage', 'die Parkmöglichkeit', 'der Stellplatz');
same('die Haltestelle', 'die Bushaltestelle', 'die Station');
same('die Straße', 'die Hauptstraße', 'die Landstraße');
same('abbiegen', 'einbiegen');
same('das Benzin', 'der Diesel');
same('der Dom', 'die Kathedrale');
same('die Route', 'der Stadtplan', 'die Landkarte');
same('die Aussicht', 'der Ausblick');
same('der Spaziergang', 'spazieren', 'der Stadtbummel', 'der Rundgang');
same('wandern (Freizeit), drawn at A1', 'wandern', 'die Wanderung');
same('der Tourist', 'der Urlauber', 'der/die Reisende', 'der Reisepartner', 'die Besichtigung');
same('reisen', 'die Reise', 'verreisen', 'die Tour', 'die Fernreise', 'die Abreise', 'abreisen');
same('das Flugzeug', 'der Flug');
same('der Strand', 'der Badeurlaub', 'die Liegewiese');
same('packen', 'einpacken', 'auspacken');
same('der Ausweis', 'der Personalausweis');
same('die Kreditkarte', 'die EC-Karte', 'die Versichertenkarte');
same('die Kinokarte or die Fahrkarte', 'die Eintrittskarte', 'die Tageskarte', 'das Deutschlandticket');
same('das Geld', 'das Bargeld', 'die Barzahlung');
same('das Portemonnaie', 'die Brieftasche', 'der Geldbeutel', 'die Geldbörse');
same('der Geldautomat', 'der Bankautomat', 'abheben');
same('sparen', 'das Sparkonto', 'das Taschengeld', 'einzahlen');
same('die Bank', 'die Sparkasse', 'die Filiale', 'der Bankschalter');
same('bezahlen', 'die Zahlung');
same('einkaufen', 'shoppen', 'die Ware');
same('das Einkaufszentrum', 'das Kaufhaus');
same('tauschen', 'der Tausch', 'umtauschen');
same('die Tasche or die Tüte', 'der Beutel');
same('die Umkleidekabine', 'die Kabine');
same('anziehen', 'anhaben', 'tragen (Kleidung)');
same('der Mantel', 'der Wintermantel');
same('die Regenjacke', 'die Skijacke');
same('der Schal', 'das Tuch');
same('der Regenschirm', 'der Schirm');
same('die Kamera', 'der Fotoapparat');
same('das Handy', 'das Mobiltelefon');
same('das Telefon', 'das Festnetz', 'der Anrufbeantworter', 'die Mailbox', 'telefonisch', 'zurückrufen');
same('der Chat', 'chatten');
same('die Webseite', 'die Internetseite', 'die Homepage', 'der Blog', 'der Onlineshop', 'der Link');
same('der Computer', 'die EDV', 'digital', 'online');
same('das Ladegerät or das Kabel', 'elektrisch');
same('der Brief', 'abschicken', 'die Mail', 'mailen');
same('das Paket', 'die Verpackung', 'der Lieferdienst', 'liefern');
same('das Papier', 'das Dokument', 'die Bewerbungsunterlagen', 'der Bescheid', 'der Vertrag', 'der Mietvertrag');
same('schreiben', 'notieren', 'reinschreiben', 'eintragen', 'die Schriftstellerin', 'schriftlich');
same('lesen', 'das Lesen', 'die Lesung');
same('das Buch', 'die Literatur', 'das Kapitel', 'die Lektion', 'das Drehbuch');
same('die Bibliothek', 'die Bücherei');
same('die Zeitung', 'der Artikel', 'der Bericht');
same('das Poster', 'das Plakat');
same('die Prüfung, drawn at A1', 'die Prüfung (Uni)', 'die Klausur', 'das Examen');
same('lernen', 'üben', 'erlernen', 'sich vorbereiten auf + A', 'vorbereiten');
same('das Klassenzimmer', 'der Klassenraum');
same('die Schule', 'die Grundschule', 'die Hauptschule', 'die Realschule', 'das Gymnasium', 'die Berufsschule', 'die Berufsfachschule');
same('der Lehrer', 'der Klassenlehrer');
same('die Turnhalle', 'die Sporthalle');
same('turnen', 'der Gymnastikkurs');
same('der Sport', 'die Sportart', 'sportlich', 'aktiv');
same('die Mannschaft', 'die Nationalmannschaft');
same('der Sieger', 'der Weltmeister');
same('der Fußballer', 'die Spielerin');
same('der Snowboarder', 'das Snowboardfahren');
same('das Fahrrad', 'das Mountainbike');
same('springen', 'der Sprung');
same('laufen', 'weglaufen');
same('der Dieb or stehlen', 'klauen');
same('klopfen', 'anklopfen');
same('rufen', 'schreien');
same('reden', 'sich unterhalten', 'die Unterhaltung', 'diskutieren', 'die Kommunikation', 'mündlich', 'die Beratung', 'beraten', 'ansprechen (Person)');
same('sich streiten', 'der Streit', 'das Streitgespräch', 'schimpfen');
same('das Meeting', 'der Workshop');
same('denken', 'überlegen', 'nachdenken über + A', 'denken an + A', 'sich erinnern an + A', 'meinen');
same('träumen', 'der Traum', 'der Wunschtraum');
same('schlafen', 'die Schlafgelegenheit', 'die Übernachtung');
same('aufwachen', 'wach', 'wecken');
same('die Party', 'die Feier', 'das Fest', 'die Abschlussfeier', 'das Dienstjubiläum', 'die Premierenfeier');
same('das Feuerwerk', 'das Silvester', 'das Neujahr', 'das Neujahrsfest');
same('der Weihnachtsbaum', 'Weihnachten', 'das Weihnachtsfest', 'der Heiligabend');
same('schmücken or die Dekoration', 'dekorieren');
same('Ostern or der Osterhase', 'der Ostermontag');
same('das Kostüm or die Maske', 'der Karneval', 'die Fastnacht', 'der Rosenmontag');
same('das Riesenrad or das Karussell', 'das Volksfest', 'die Wiese (Festwiese)');
same('das Konzert', 'das Festival', 'das Konzerthaus', 'auftreten');
same('singen', 'die Sängerin', 'der Rapper');
same('das Theater', 'die Schauspielerin', 'die Inszenierung', 'das Theaterstück', 'die Vorstellung (Theater)', 'das Kabarett', 'die Schau', 'die Show', 'der Festsaal', 'die Hauptrolle');
same('der Film or das Kino', 'der Dokumentarfilm', 'der Kurzfilm', 'der Zeichentrickfilm', 'der Spielfilm', 'der Thriller', 'der Krimi', 'der Filmemacher', 'die Serie');
same('malen', 'die Malerei', 'die Künstlerin');
same('das Museum', 'die Ausstellung', 'die Sammlung');
same('fotografieren', 'der Fotograf');
same('das Interview or der Reporter', 'der Journalist');
same('die Rede', 'der Politiker');
same('der Wissenschaftler', 'die Wissenschaftlerin', 'die Forschung (Medizin)');
same('der Mechaniker', 'der Automechaniker', 'die Werkstatt');
same('die Fabrik', 'die Industrie', 'die Produktion', 'die Herstellung', 'herstellen', 'produzieren');
same('reparieren or bauen', 'renovieren');
same('arbeiten', 'die Tätigkeit', 'der Nebenjob', 'der Teilzeitjob', 'der Ferienjob');
same('das Büro', 'das Amt', 'das Sekretariat', 'die Sekretärin', 'der/die Angestellte', 'die Behörde');
same('die Rezeption', 'die Touristeninformation');
same('der Arzt', 'der Hausarzt', 'behandeln', 'die Behandlung', 'die Sprechstunde', 'die Praxis', 'der Spezialist');
same('das Krankenhaus', 'die Klinik');
same('die Operation', 'der Chirurg');
same('krank', 'die Krankheit', 'die Patientin', 'der Schmerz', 'die Grippe', 'erkältet', 'sich erkälten');
same('die Erkältung', 'der Schnupfen');
same('husten', 'der Husten');
same('die Verletzung', 'sich verletzen');
same('die Tablette or das Medikament', 'das Vitamin', 'verschreiben');
same('die Nacht', 'nachts');
same('der Frühling', 'das Frühjahr');
same('das Gewitter', 'blitzen', 'donnern');
same('der Sturm', 'stürmisch', 'windig');
same('der Nebel', 'neblig');
same('die Sonne', 'sonnig');
same('der Sonnenuntergang', 'der Sonnenaufgang');
same('der Schatten', 'schattig');
same('das Thermometer', 'die Temperatur', 'das Celsius');
same('das Wetter', 'der Wetterbericht');
same('der Berg', 'die Alpen');
same('der Bauernhof', 'die Farm');
same('schmutzig', 'dreckig');
same('kalt', 'kühl');
same('die Zitrone', 'sauer');
same('der Mann', 'der Ehemann');
same('die Frau', 'die Ehefrau', 'die Dame');
same('der Großvater', 'der Urgroßvater', 'der Rentner');
same('die Leute', 'die Gruppe', 'die Menge');
same('die Familie', 'das Familienmitglied');
same('das Paar', 'der Ehepartner', 'die Beziehung');
same('verliebt', 'die Liebe', 'sich verlieben', 'verlieben (sich)');
same('die Hochzeit', 'die Ehe');
same('daneben', 'neben', 'nebenan');
same('hinten', 'hinter', 'dahinter');
same('vor', 'davor', 'vorne', 'vorn');
same('zwischen', 'dazwischen');
same('über', 'darüber', 'drüben');
same('unter', 'darunter');
same('auf', 'drauf', 'dran');
same('in', 'innen', 'drinnen', 'drin', 'darin', 'herein');
same('links', 'link');
same('um', 'herum', 'rund um', 'rund');
same('rauf or runter', 'hinauf', 'hinunter');
same('gegenüber or überqueren', 'rüber');
same('hören', 'zuhören', 'anhören');
same('fernsehen', 'die Sendung');
same('essen', 'die Mahlzeit', 'das Festessen');

// ---- Nouns.
skip('RELATION', 'A person who is one only beside the others: the firm, the family, the neighbour, the host.',
  'der Arbeitgeber', 'der Arbeitnehmer', 'der Nachbar', 'die Nachbarin', 'der Vermieter', 'die Vermieterin', 'der Gastgeber', 'der Schulfreund', 'der Besucher', 'der Besuch', 'die Kollegin', 'die Mitarbeiterin', 'die Chefin', 'der Manager', 'der Mitbewohner', 'der Nachmieter', 'die Enkelin', 'die Schwägerin', 'die Kundin', 'der Liebling', 'die Bürgerin', 'die Ausländerin', 'die Hilfskraft', 'der Azubi', 'der Praktikant', 'der Werkstudent');
skip('PLACE', 'Someone from a place: no maps, no flags, and no costume that stands for a people.',
  'der Berliner', 'der Wiener', 'der Frankfurter', 'der Hamburger', 'der Kölner', 'der Schweizer', 'der Ukrainer', 'der Amerikaner', 'der Italiener', 'der Österreicher', 'der Niederländer', 'der Engländer', 'der Spanier', 'der Franzose', 'die Hansestadt', 'die Hauptstadt', 'das Nachbarland', 'die Heimatstadt', 'die Heimat (Region)', 'der Bezirk', 'der Staat');
skip('DOUBT', 'A job seen only as someone at a desk, in a suit or with a child; a tester names the desk, the suit or the child.',
  'der Augenoptiker', 'der Bankkaufmann', 'der Erzieher', 'der Rechtsanwalt', 'der Anwalt', 'der Übersetzer', 'die Übersetzerin', 'der Bürgermeister', 'der Filmstar', 'der Star');
skip('DOUBT', 'A nurse is told from a doctor by a cap no nurse wears now, or by a cross that is a protected emblem.', 'der Krankenpfleger');
skip('DOUBT', 'A teenager is a young person, which a tester names as a boy or a girl.', 'der Teenager');
skip('TEXT', 'The thing is what is written on it: a form, a list, a price, a certificate, a letter.',
  'das Programm', 'das Rezept', 'der Fahrplan', 'der Lebenslauf', 'das Anschreiben', 'die Bewerbung', 'das Zeugnis', 'der Antrag', 'die Hausordnung', 'der Betreff', 'die Grußformel', 'die Abkürzung', 'der Eintrag', 'der Titel', 'das Motto', 'der Katalog', 'der Gutschein', 'das Wörterbuch', 'die Übersetzung', 'der Veranstaltungskalender', 'das Geburtsdatum', 'der Kosename', 'der Spitzname', 'das Schlüsselwort', 'die Vokabel', 'das Verb', 'der Plural', 'das Nomen', 'der Umlaut', 'das Adverb', 'das Alphabet', 'der Superlativ', 'das Adjektiv', 'das Pronomen', 'der Singular', 'das Komma', 'der Dollar', 'das Quiz', 'die Warnung', 'das Zeichen', 'die Marke', 'die Datei', 'das Dankeschön');
skip('NUMBER', 'A number, a unit, a price or a quantity.',
  'die Million', 'die Milliarde', 'das Drittel', 'das Kilogramm', 'die Summe', 'der Betrag', 'das Sonderangebot', 'die Ermäßigung', 'der Anteil', 'die Besucherzahl', 'die Portion', 'der Rest', 'die Länge', 'die Entfernung', 'elfte', 'zwölfte', 'zwanzigste', 'zweimal', 'dreimal', 'doppelt', 'plus', 'pro', 'circa', 'ungefähr', 'mindestens', 'höchstens', 'weniger', 'zählen', 'rechnen');
skip('ABSTRACT', 'Money as an idea: what is paid, owed or earned looks like das Geld.',
  'das Gehalt', 'der Lohn', 'die Vergütung', 'das Honorar', 'die Rente', 'die Gebühr', 'die Steuer', 'die Zinsen', 'der Kredit', 'die Rate', 'die Kaution', 'das Pfand', 'die Kaltmiete', 'die Nebenkosten', 'die Kosten', 'die Fahrtkosten', 'der Semesterbeitrag', 'die Ablöse', 'die Überweisung', 'der Umsatz', 'das Girokonto', 'die Kontoeröffnung', 'das Bankgeschäft', 'die Bankverbindung', 'die Versicherung', 'die Krankenkasse', 'die Garantie');
skip('TIME', 'A day, a season, a span or a point of time: it would need a calendar or a numeral.',
  'die Zukunft', 'die Vergangenheit', 'die Gegenwart', 'das Jahrhundert', 'der Augenblick', 'der Alltag', 'die Ferien', 'die Sommerferien', 'die Semesterferien', 'das Wintersemester', 'das Auslandssemester', 'das Schuljahr', 'die Arbeitszeit', 'die Gleitzeit', 'die Schicht', 'die Nachtschicht', 'der Ruhetag', 'der Sonnabend', 'der Karfreitag', 'das Monatsende', 'der Montagmorgen', 'der Samstagmorgen', 'der Sonntagmorgen', 'der Sonntagnachmittag', 'die Viertelstunde', 'die Tageszeit', 'das Mal', 'der Jänner', 'die Mittagspause', 'der Muttertag', 'der Vatertag', 'die Verspätung', 'die Ankunft', 'der Kurzurlaub', 'die Eile');
skip('ABSTRACT', 'School, study and training as a path or an institution: its rooms and people are other words.',
  'das Fach', 'der Abschluss', 'der Abschluss (Schule)', 'das Abitur', 'die Ausbildung', 'die Lehre', 'der Studienabschluss', 'der Studienplatz', 'die Akademie', 'die Kunstakademie', 'die Volkshochschule', 'die Uni', 'die Immatrikulation', 'das Bildungssystem', 'die Schulpflicht', 'der Bachelor', 'der Master', 'der Fortbildungskurs', 'die Weiterbildung', 'die Skischule', 'die Mathe', 'die Philosophie', 'die Kenntnis', 'das Wissen', 'die Theorie', 'die Qualifikation');
skip('ABSTRACT', 'No thing to draw: a picture would be a guess at a situation.',
  'die Gesundheit', 'die Erfahrung', 'die Berufserfahrung', 'die Auslandserfahrung', 'die Meinung', 'die Umwelt', 'die Natur', 'die Kultur', 'der Notfall', 'der Notruf', 'der Grund', 'die Möglichkeit', 'die Wahrheit', 'die Lüge', 'der Erfolg', 'der Unterschied', 'der Vergleich', 'der Schaden', 'das Gegenteil', 'der Gegensatz', 'die Lage', 'die Stärke', 'die Reihenfolge', 'der Brauch', 'die Tradition', 'die Absage', 'die Hoffnung', 'die Tatsache', 'der Witz', 'der Humor', 'das Detail', 'das Gewissen', 'der Inhalt', 'das Symptom', 'die Schlafstörung', 'die Diät', 'das Immunsystem', 'die Müdigkeit', 'die Ruhe', 'die Abneigung', 'die Vorliebe', 'die Atmosphäre', 'die Stimmung', 'die Bedeutung', 'der Geschmack', 'das Erlebnis', 'das Ereignis', 'der Hinweis', 'der Tipp', 'die Beachtung', 'die Betreuung', 'die Lebensqualität', 'die Planung', 'der Überblick', 'die Überprüfung', 'die Kontrolle', 'die Regelung', 'die Erlaubnis', 'die Pflicht', 'die Voraussetzung', 'die Arbeitswelt', 'die Buchhaltung', 'der Export', 'der Vertrieb', 'der Verkauf', 'das Marketing', 'die Werbung', 'die Personalabteilung', 'die Abteilung', 'der Rohstoff', 'das Material', 'das Plastik', 'die Einführung', 'die Gründung', 'das Projekt', 'die Karriere', 'der Wettbewerb', 'der Service', 'die Dienstleistung', 'die Politik', 'die Religion', 'die Freiheit (Wert)', 'die Gewalt', 'die Tat', 'die Strafe', 'der Weltkrieg', 'der Schutz', 'das System', 'der Typ', 'die Art', 'die Weise', 'die Form', 'der Fokus', 'die Position', 'die Sache', 'das Ding', 'das Objekt', 'der Gegenstand', 'das Original', 'die Technik', 'die Technologie', 'das Mittel', 'die Qualität', 'das Wunder', 'die Änderung', 'die Verbesserung', 'die Ahnung', 'die Hauptsache', 'der Schluss', 'der Kern', 'der Fall', 'der Raum', 'die Ehrlichkeit', 'die Gemeinsamkeit', 'die Lebensstation', 'der Lieblingsort', 'die Lust', 'das Pech', 'die Suche', 'die Sorge', 'die Bewertung', 'der Ausgangspunkt', 'die Erklärung', 'die Umgangssprache', 'der Dialekt', 'die Mundart', 'die Färbung', 'der Laut', 'die Stimme', 'die Aktion', 'die Verkehrsnachricht', 'die Verkehrsverbindung', 'die Freizeitaktivität', 'die Bestellung', 'das Hauptgericht', 'das Sternzeichen', 'die Bundesliga', 'das Finale', 'die Weltmeisterschaft', 'die Vollpension', 'die Reinigung', 'die Wegbeschreibung', 'die Seite', 'die Rückseite', 'die Nähe', 'die Umgebung', 'die Gegend', 'das Zentrum', 'das Reiseziel', 'der Treffpunkt', 'das Wahrzeichen', 'der Originalschauplatz');
skip('DOUBT', 'A birth, a death, a god: not a picture to meet a hundred times.', 'die Geburt', 'der Tod', 'der Gott', 'das Christkind');
skip('FACE', 'It shows in the face, and the style draws none.', 'die Überraschung', 'der Bart', 'die Träne', 'das Emoji');
skip('DOUBT', 'A part of the figure, which a tester names as the whole person.', 'der Körper', 'die Haut', 'die Brust', 'der Po', 'die Ader', 'der Nerv');
skip('DOUBT', 'A tail alone is a brush, and on its animal a tester names the animal.', 'der Schwanz');
skip('DOUBT', 'A dessert or a dish is whichever one is drawn.', 'der Nachtisch', 'das Gericht');
skip('DOUBT', 'A jar of mayonnaise, a slab of Leberkäse or an unlabelled tube looks like another jar, sandwich or toothpaste.', 'die Mayonnaise', 'der Leberkäse', 'die Tube');
skip('DOUBT', 'Two meanings in one word, and a picture teaches one: a ceiling and a blanket (die Decke (Bett) has the blanket), a step and a level, a button and a key.', 'die Decke', 'die Stufe', 'die Taste');
skip('DOUBT', 'Clothes as such are every picture in the clothes chunk; fashion is a dress.', 'die Bekleidung', 'die Sportkleidung', 'die Mode');
skip('DOUBT', 'A sample of cloth is named for its stripes or checks.', 'das Muster');
skip('DOUBT', 'A room told apart only by its use or its number of beds.', 'das Gästebett', 'der Aufenthaltsraum', 'die Ferienwohnung', 'das Studentenwohnheim', 'die Spielecke', 'die Kita');
skip('DOUBT', 'A town centre or a big city is die Stadt; a police station is die Polizei.', 'die Innenstadt', 'die Metropole', 'die Städtereise', 'die Polizeiwache');
skip('DOUBT', 'A landscape is named for what is in it: the hills, the fields, the wood.', 'die Landschaft', 'der Nationalpark', 'das Gelände');
skip('DOUBT', 'It cannot be seen (air, gas, dust) or is named for its vessel (a liquid).', 'die Luft', 'das Gas', 'der Staub', 'die Flüssigkeit');
skip('DOUBT', 'Any one appliance would be named for itself.', 'das Küchengerät', 'der Apparat');
skip('DOUBT', 'A mark on the page that is named for what it looks like: a dot, a line, a row of chairs, a slice, a lead.', 'der Punkt', 'die Linie', 'die Reihe', 'die Scheibe', 'die Leine');
skip('DOUBT', 'A step is walking (gehen); a way home is a path; a seat is a chair.', 'der Schritt', 'der Heimweg', 'der Sitzplatz');
skip('DOUBT', 'Relaxing is a hammock, a deckchair or a sofa, which a tester names instead.', 'die Entspannung', 'der Aktivurlaub', 'sich ausruhen', 'sich erholen', 'chillen', 'faulenzen', 'entspannt', 'faul', 'genießen');
skip('DOUBT', 'A non-smoker is the sign of das Rauchverbot.', 'der Nichtraucher');
skip('DOUBT', 'An event told only by its crowd: an auction, a trade fair, a club.', 'die Auktion', 'die Messe', 'der Sportverein');
skip('DOUBT', 'An album is photos, records or a book.', 'das Album');
skip('DOUBT', 'The same meaning as das Verkehrsmittel, a second card.', 'das Verkehrsmittel (Stadt)');
skip('DOUBT', 'The same meaning as das Fundbüro, a second card.', 'das Fundbüro (Amt)');

// ---- Verbs.
skip('ABSTRACT', 'What happens is in the mind or in words; a figure doing it is a figure sitting or talking.',
  'sich interessieren', 'sich interessieren für + A', 'vergleichen', 'vorschlagen', 'sich entscheiden', 'annehmen', 'vereinbaren', 'erkennen', 'erleben', 'heilen', 'analysieren', 'beachten', 'formulieren', 'gestalten', 'realisieren', 'erfahren', 'fördern', 'begründen', 'übersetzen', 'unternehmen', 'abschließen', 'bestätigen', 'sich gewöhnen an', 'sich bewerben', 'sich bewerben um + A', 'sich eignen für + A', 'verbessern', 'bitten um + A', 'entwickeln', 'hinweisen auf + A', 'stammen aus + D', 'sich etwas vorstellen', 'vorstellen', 'teilnehmen an + D', 'verfügen über + A', 'merken', 'prüfen', 'hoffen', 'ändern', 'lassen', 'schaffen', 'nennen', 'passieren', 'entdecken', 'beantworten', 'testen', 'lügen', 'stören', 'rausfinden', 'ausreden', 'bedanken', 'aussprechen', 'anstrengen', 'aufzählen', 'auskennen', 'ausreichen', 'lohnen', 'orientieren', 'veranstalten', 'stimmen', 'klappen', 'loben', 'recherchieren', 'verlängern', 'sich weiterbilden', 'wechseln', 'exportieren', 'werben', 'benötigen', 'verwenden', 'betreuen', 'einreichen', 'berichten', 'kontrollieren', 'gründen', 'besitzen', 'sich befinden', 'raten', 'verpassen', 'beenden', 'aufgeben', 'ausgeben', 'anschaffen', 'buchen', 'reservieren', 'anmelden', 'melden', 'eröffnen', 'eröffnen (Veranstaltung)', 'bestehen', 'bestehen (Prüfung)', 'durchfallen', 'entlassen', 'kündigen', 'einstellen', 'abbauen', 'aufbauen', 'abhängen', 'umstellen', 'möblieren', 'aufwachsen', 'verlieren', 'austragen', 'heizen', 'speichern', 'löschen', 'googeln', 'auswählen', 'aussuchen', 'teilen', 'sortieren', 'sammeln', 'einzeichnen', 'losgehen', 'umsteigen', 'zeugen', 'verwöhnen', 'sich trennen');
skip('FACE', 'A feeling shows in the face, and the style draws none.', 'sich fühlen', 'sich wohlfühlen', 'sich ärgern', 'sich freuen', 'sich freuen auf + A', 'vermissen', 'hassen', 'sich beschweren', 'sich verstehen');
skip('FACE', 'Looking is the eyes; a watcher is named for what is watched or for the binoculars.', 'anschauen', 'ansehen', 'schauen', 'gucken', 'zusehen', 'zuschauen', 'umschauen');
skip('DOUBT', 'Giving, taking and lending are one picture seen from two sides.', 'leihen', 'ausleihen', 'wegnehmen', 'zurückgeben', 'zurücknehmen');
skip('DOUBT', 'Coming, going and staying differ in where the speaker stands, not in a picture.', 'ausgehen', 'weitergehen', 'herkommen', 'hingehen', 'reinkommen', 'zurückkommen', 'hierbleiben', 'rauskommen', 'reingehen', 'weggehen', 'vorbeikommen', 'vorbeigehen', 'eintreten', 'mitgehen', 'wiederkommen', 'folgen', 'abfahren');
skip('DOUBT', 'Two people at a door or shaking hands, named as the handshake.', 'begrüßen', 'grüßen', 'sich treffen', 'verabredet');
skip('DOUBT', 'A hand on a thing is named for the thing: the knob, the pin, the screen, the door.', 'drehen', 'anfassen', 'tippen', 'stecken', 'befestigen', 'zumachen', 'verschieben');
skip('DOUBT', 'Putting down, sitting down and hanging differ from lying, sitting and aufhängen in a moment no still picture holds.', 'setzen', 'hinlegen', 'hinsetzen', 'hängen');
skip('DOUBT', 'Loading and unloading are the same boxes at the same van.', 'beladen', 'entladen');
skip('DOUBT', 'Waiting is someone at a stop or looking at a watch, which a tester names as the stop or the time.', 'warten auf + A');
skip('DOUBT', 'Forbidding is a sign, and a sign names what it forbids (das Rauchverbot).', 'verbieten');
skip('DOUBT', 'Burning is das Feuer or a candle; glowing is the lamp; dyeing is a pot of colour the box does not have.', 'brennen', 'leuchten', 'färben');
skip('DOUBT', 'Beating, shooting and dying are not pictures to meet a hundred times.', 'schlagen', 'schießen', 'sterben');

// ---- Adjectives.
skip('COLOUR', 'A colour word: the box has no true red, yellow, black, white or metal, and a shade is seen only beside another.',
  'orange', 'silbern', 'golden', 'farbig', 'einfarbig', 'blassblau', 'dunkelblau', 'hellgrün', 'dunkelgrün', 'hellgrau', 'dunkelgrau', 'hellrot', 'dunkelbraun', 'hellbraun', 'mintgrün', 'cremeweiß', 'violett', 'marine', 'knallrot', 'blass');
skip('PLACE', 'A nation or a direction: no maps, no flags, no compass letters.',
  'italienisch', 'britisch', 'spanisch', 'japanisch', 'russisch', 'amerikanisch', 'chinesisch', 'griechisch', 'indisch', 'französisch', 'österreichisch', 'nördlich', 'westlich', 'östlich', 'regional', 'international');
skip('FACE', 'A feeling or a manner shows in the face, and the style draws none.',
  'ehrlich', 'nervös', 'froh', 'stolz', 'enttäuscht', 'überrascht', 'ärgerlich', 'ängstlich', 'neugierig', 'aufgeregt', 'fröhlich', 'aufmerksam', 'peinlich (Situation)', 'ernst', 'unzufrieden', 'unfreundlich', 'streng', 'böse', 'gemein', 'frech', 'brav', 'witzig', 'komisch', 'leid', 'weh', 'verrückt');
skip('DOUBT', 'A size, a strength or a texture is seen only against another of its kind.', 'riesig', 'schwach', 'niedrig', 'dünn', 'schmal', 'schlank', 'flach', 'tief', 'hart', 'weich', 'fett');
skip('DOUBT', 'Dry and damp are named for the desert or the towel; still is a sound; fresh is the vegetable.', 'trocken', 'feucht', 'still', 'frisch');
skip('DOUBT', 'Rich and poor are named for the money or the beggar.', 'reich', 'arm');
skip('DOUBT', 'Danger is a sign or the animal, which a tester names instead.', 'gefährlich');
skip('DOUBT', 'Not a picture for a word card.', 'nackt', 'sexy', 'schwul');
skip('ABSTRACT', 'A judgement or a relation, not a look: a picture of it is named for whatever is judged.',
  'fleißig', 'bequem', 'unbequem', 'praktisch', 'unpraktisch', 'eigentlich', 'berühmt', 'weltberühmt', 'sicher', 'deutlich', 'ähnlich', 'gemeinsam', 'zentral', 'reduziert', 'unbefristet', 'scheußlich', 'alltäglich', 'attraktiv', 'bedeutend', 'kostenlos', 'kostenfrei', 'lebendig', 'verschieden', 'hässlich', 'ungewöhnlich', 'regelmäßig', 'hübsch', 'genial', 'unglaublich', 'reiselustig', 'zeitgenössisch', 'gleichzeitig', 'informativ', 'originell', 'übersichtlich', 'üblich', 'vertraut', 'wöchentlich', 'monatlich', 'zusätzlich', 'absolut', 'echt', 'elegant', 'familiär', 'fantastisch', 'großartig', 'herrlich', 'traumhaft', 'vielfältig', 'notwendig', 'dringend', 'freiwillig', 'plötzlich', 'erfolgreich', 'abhängig von + D', 'verantwortlich', 'schädlich', 'entfernt', 'klug', 'spannend', 'öffentlich', 'kreativ', 'fair', 'nötig', 'nützlich', 'persönlich', 'unpersönlich', 'anderer', 'angekündigt', 'bereit', 'direkt', 'geführt', 'häufig', 'unklar', 'veröffentlicht', 'vorbei', 'aktuell', 'besondere', 'bestimmt', 'egal', 'rein', 'pur', 'unbedingt', 'speziell', 'extra', 'privat', 'schlimm', 'total', 'unmöglich', 'wahr', 'übrig', 'getrennt', 'kompliziert', 'schade', 'unbekannt', 'wild', 'blöd', 'doof', 'cool', 'dumm', 'furchtbar', 'prima', 'super', 'perfekt', 'einverstanden', 'schrecklich', 'erwachsen', 'fein', 'geheim', 'schlau', 'clever', 'intelligent', 'verdammt', 'aufregend', 'einzig', 'einzeln', 'typisch', 'vergangen', 'altmodisch', 'passend', 'preiswert', 'unverheiratet', 'verwitwet', 'vegan', 'christlich', 'dauernd', 'medizinisch', 'negativ', 'positiv', 'sozial', 'zweisprachig', 'eigen', 'gesamt', 'ungesund');

// ---- Adverbs and prepositions.
skip('FUNCTION', 'A grammar word: its meaning is its use.',
  'wahrscheinlich', 'trotzdem', 'deshalb', 'deswegen', 'besonders', 'ebenso', 'außerdem', 'voraussichtlich', 'zudem', 'genauso', 'anders', 'dadurch', 'durchaus', 'fast', 'lediglich', 'nun', 'somit', 'sonst', 'teilweise', 'dabei', 'dafür', 'dagegen', 'irgendwie', 'nochmal', 'halt', 'normalerweise', 'sowieso', 'wenigstens', 'wieso', 'theoretisch', 'selber', 'vielmals', 'gerade', 'wegen + G', 'außer');
skip('TIME', 'A point or an order in time.',
  'meistens', 'anschließend', 'neulich', 'danach', 'jedes Mal', 'längst', 'damals', 'zuletzt', 'diesmal', 'vorher', 'nachher', 'zuerst', 'erstmal', 'öfter', 'abends', 'morgens', 'tagsüber');
skip('RELATION', 'A direction or a place seen from the speaker, not a thing.',
  'unterwegs', 'außen', 'außerhalb', 'irgendwo', 'überall', 'nirgends', 'her', 'heraus', 'hin', 'raus', 'dorthin', 'ran', 'vorwärts');

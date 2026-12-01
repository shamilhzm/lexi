// telc Deutsch B1 · Übungstest 2 — a second paper in telc's format (2026-12-01;
// BACKLOG, *Das Heft* #3), so that a retake is a new paper and not the first one
// remembered. Same structure, numbering and weighting as Übungstest 1.
//
// New: all forty reading and Sprachbausteine items, and a formal letter where the
// first paper's was to a friend. The same: the oral sheet, which is the level's
// own, and, while Lexi is silent, Hörverstehen. That is paper 1's, carried
// unchanged, because no new script can be played or checked on a phone until an
// open German voice exists (VISION, refusal *A closed voice*; BACKLOG).
//
// Every text below is written for Lexi; none of telc's material is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './telc-b1-01.ts';

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'telc-b1-02',
  title: 'telc Deutsch B1 · Übungstest 2',
  blurb: 'A second full paper in the real format and weighting: new reading and Sprachbausteine, '
    + 'and a formal letter to a landlord. The oral sheet is the level’s own.',

  parts: [
    // ---- Leseverstehen, Teil 1 · Globalverstehen (1–5) --------------------
    {
      id: 'lv1',
      kind: 'match',
      subtest: 'reading',
      teil: 1,
      label: 'Leseverstehen, Teil 1',
      skill: 'Globalverstehen',
      rubric: 'Lesen Sie zuerst die 10 Überschriften. Lesen Sie dann die 5 Texte und entscheiden Sie, '
        + 'welcher Text (1–5) am besten zu welcher Überschrift (a–j) passt.',
      rubricEn: 'Ten headlines, five texts. Each text has a twin headline that uses its words to say '
        + 'the opposite: decide what the text claims before you look for a match.',
      pointsPerItem: 5,
      options: [
        { k: 'a', text: 'Firmen verlangen wieder mehr Überstunden' },
        { k: 'b', text: 'Bürger retten ihren Dorfladen selbst' },
        { k: 'c', text: 'Nachtzüge: mehr Verbindungen, aber zu wenig Plätze' },
        { k: 'd', text: 'Handwerk: weniger Aufträge, weniger Stellen' },
        { k: 'e', text: 'Junge Leute lesen lieber auf Papier' },
        { k: 'f', text: 'Neuer Supermarkt bringt Leben ins Dorf' },
        { k: 'g', text: 'Vier Tage arbeiten, genauso viel schaffen' },
        { k: 'h', text: 'Bahn streicht Nachtzüge wegen hoher Kosten' },
        { k: 'i', text: 'Betriebe locken Auszubildende mit Extras' },
        { k: 'j', text: 'E-Books verdrängen das gedruckte Buch' },
      ],
      texts: [
        {
          n: 1,
          body: 'Fast zwanzig Jahre lang wurden in Europa immer mehr Nachtzüge gestrichen. Jetzt kommen '
            + 'sie zurück: Seit dem letzten Fahrplanwechsel fahren wieder Nachtzüge in mehrere europäische '
            + 'Hauptstädte. Die Nachfrage ist groß, gerade bei Reisenden, die nicht fliegen möchten. Das '
            + 'Problem sind die Wagen. Es gibt zu wenige, und in der Hauptsaison sind die Liegeplätze oft '
            + 'schon Wochen vorher ausverkauft. Neue Wagen sind bestellt, werden aber erst in zwei Jahren '
            + 'geliefert.',
        },
        {
          n: 2,
          body: 'Als im letzten Frühjahr der einzige Supermarkt in Altenbach schloss, mussten die 900 '
            + 'Einwohner zum Einkaufen zwölf Kilometer in die nächste Stadt fahren. Für viele ältere '
            + 'Menschen ohne Auto war das kaum möglich. Deshalb haben die Bürger einen Verein gegründet und '
            + 'den Laden selbst wieder eröffnet. Über 200 Familien haben Anteile gekauft, zwanzig '
            + 'Ehrenamtliche stehen abwechselnd an der Kasse. Brot, Milch und Gemüse kommen von Betrieben '
            + 'aus der Umgebung.',
        },
        {
          n: 3,
          body: 'Bücher aus Papier sind bei Jugendlichen beliebter, als viele denken. Das zeigt eine Umfrage '
            + 'unter 2 000 Schülerinnen und Schülern zwischen 14 und 19 Jahren. Zwar lesen fast alle '
            + 'täglich Nachrichten auf dem Handy, bei Romanen greifen aber drei von vier lieber zum '
            + 'gedruckten Buch. Am Bildschirm könne man sich schlechter konzentrieren, sagen die Befragten, '
            + 'außerdem sei ein Buch schöner zum Verschenken. E-Books nutzen vor allem Erwachsene, die viel '
            + 'unterwegs sind.',
        },
        {
          n: 4,
          body: 'Seit einem Jahr arbeiten die 120 Beschäftigten einer Softwarefirma in Leipzig nur noch von '
            + 'Montag bis Donnerstag, bei vollem Lohn. Die Geschäftsführung war zuerst skeptisch, zieht jetzt '
            + 'aber eine positive Bilanz: Die Aufträge werden genauso schnell erledigt wie vorher, und es '
            + 'gibt deutlich weniger Krankmeldungen. Möglich wurde das vor allem durch kürzere '
            + 'Besprechungen. Ob das Modell auch für Betriebe mit Schichtarbeit funktioniert, ist allerdings '
            + 'offen.',
        },
        {
          n: 5,
          body: 'In vielen Handwerksbetrieben bleiben Ausbildungsplätze leer, weil sich zu wenige Jugendliche '
            + 'bewerben. Einige Firmen lassen sich deshalb etwas einfallen: Eine Bäckerei in Kassel bezahlt '
            + 'ihren Auszubildenden den Führerschein, ein Elektrobetrieb stellt jedem ein E-Bike, und ein '
            + 'Dachdecker bietet eine günstige Wohnung in der Nähe der Werkstatt an. Mit Erfolg: In diesem '
            + 'Jahr waren dort alle Plätze schon im Frühjahr besetzt.',
        },
      ],
      items: [
        { n: 1, answer: 'c', why: 'Two halves: the trains are back, and there are not enough carriages. (h) takes the first sentence, about the past, as if it were the news.' },
        { n: 2, answer: 'b', why: 'The residents founded a club and reopened the shop themselves. (f) borrows *Supermarkt* and *Dorf*, but nothing new opened: the old one closed.' },
        { n: 3, answer: 'e', why: 'Three in four teenagers prefer the printed book for novels. (j) is the opposite claim.' },
        { n: 4, answer: 'g', why: 'Four days, full pay, the same work done. (a) uses the topic, working hours, to say the reverse.' },
        { n: 5, answer: 'i', why: 'A driving licence, an e-bike, a flat: extras to win apprentices. (d) gets the cause wrong. The places are empty for lack of applicants, not of work.' },
      ],
    },

    // ---- Leseverstehen, Teil 2 · Detailverstehen (6–10) -------------------
    {
      id: 'lv2',
      kind: 'mc',
      subtest: 'reading',
      teil: 2,
      label: 'Leseverstehen, Teil 2',
      skill: 'Detailverstehen',
      rubric: 'Lesen Sie zuerst den Zeitungsartikel und lösen Sie dann die fünf Aufgaben (6–10) zum Text. '
        + 'Entscheiden Sie, welche Antwort (a, b oder c) am besten passt.',
      rubricEn: 'An article and five questions in the order of the text. Two of the wrong options are '
        + 'built from a later paragraph: answer each question from its own paragraph.',
      pointsPerItem: 5,
      passage: {
        title: 'Tomaten über dem Parkdeck',
        standfirst: 'Auf dem Dach eines Parkhauses in der Innenstadt wächst seit drei Jahren Gemüse. Was als '
          + 'Experiment begann, ist heute einer der beliebtesten Treffpunkte im Viertel.',
        paras: [
          'Wer im obersten Stock des Parkhauses am Marktplatz aus dem Auto steigt, sieht zuerst Holzkisten: '
          + 'Dutzende, voller Erde, Tomatenpflanzen und Kräuter. Dazwischen stehen Bänke, eine Regentonne und '
          + 'ein kleiner Schuppen für das Werkzeug. „Hier oben war früher nur Beton", sagt Lena Hoffmann, die '
          + 'den Garten zusammen mit einem Nachbarn gegründet hat. „Die Parkplätze auf dem Dach hat kaum '
          + 'jemand benutzt. Im Sommer stand man in der Hitze, im Winter im Schnee."',

          'Die Stadt war zunächst gar nicht begeistert. Man befürchtete, das Dach könne das Gewicht der Erde '
          + 'nicht tragen. Erst nachdem ein Statiker die Pläne geprüft hatte, gab es die Erlaubnis, allerdings '
          + 'mit einer Bedingung: Die Kisten dürfen nur an den Rändern stehen, wo das Dach am stabilsten ist.',

          'Heute gärtnern rund achtzig Menschen auf dem Dach, vom Schulkind bis zur Rentnerin. Jede Familie '
          + 'hat ihre eigene Kiste, um die großen Beete in der Mitte kümmern sich alle gemeinsam. Geld kostet '
          + 'das nicht. Wer mitmacht, verpflichtet sich aber, zwei Stunden im Monat für die gemeinsamen '
          + 'Aufgaben da zu sein: gießen, Unkraut jäten, Kompost umsetzen.',

          'Für viele ist der Garten mehr als ein Hobby. „Ich wohne seit zwanzig Jahren hier im Viertel und '
          + 'kannte kaum jemanden", erzählt Herr Yilmaz, der jeden Morgen vor der Arbeit seine Paprika gießt. '
          + '„Jetzt werde ich auf der Straße gegrüßt." Verkauft wird die Ernte übrigens nicht. Was die '
          + 'Gärtnerinnen und Gärtner nicht selbst essen, geht an die Tafel im Stadtteil, die Lebensmittel an '
          + 'Menschen mit wenig Geld verteilt.',

          'Ganz ohne Probleme läuft es aber nicht. Im heißen Sommer des letzten Jahres musste so viel '
          + 'gegossen werden, dass das Regenwasser nicht reichte und die Gruppe teures Leitungswasser '
          + 'bezahlen musste. In diesem Jahr soll deshalb ein zweiter, größerer Wassertank aufgestellt werden. '
          + 'Und die Warteliste wird immer länger: Über hundert Menschen hoffen auf eine eigene Kiste.',
        ],
      },
      questions: [
        {
          n: 6,
          stem: 'Warum wurden die Parkplätze auf dem Dach früher kaum genutzt?',
          options: [
            { k: 'a', text: 'Weil das Parken dort zu teuer war.' },
            { k: 'b', text: 'Weil man dort bei jedem Wetter im Freien stand.' },
            { k: 'c', text: 'Weil das Dach nicht stabil genug war.' },
          ],
        },
        {
          n: 7,
          stem: 'Unter welcher Bedingung durfte der Garten entstehen?',
          options: [
            { k: 'a', text: 'Die Kisten dürfen nur am Rand des Daches stehen.' },
            { k: 'b', text: 'Die Gärtner müssen dem Parkhaus eine Miete zahlen.' },
            { k: 'c', text: 'Der Garten darf nur im Sommer geöffnet sein.' },
          ],
        },
        {
          n: 8,
          stem: 'Was wird von allen erwartet, die mitmachen?',
          options: [
            { k: 'a', text: 'Sie teilen ihre Kiste mit einer anderen Familie.' },
            { k: 'b', text: 'Sie zahlen einen kleinen Beitrag im Monat.' },
            { k: 'c', text: 'Sie helfen regelmäßig bei den gemeinsamen Arbeiten.' },
          ],
        },
        {
          n: 9,
          stem: 'Was passiert mit dem Gemüse, das übrig bleibt?',
          options: [
            { k: 'a', text: 'Es wird verkauft, damit die Gruppe das Wasser bezahlen kann.' },
            { k: 'b', text: 'Es wird an eine soziale Einrichtung im Viertel gegeben.' },
            { k: 'c', text: 'Es wird an Nachbarn verteilt, die nicht mitgärtnern.' },
          ],
        },
        {
          n: 10,
          stem: 'Welches Problem gab es im letzten Sommer?',
          options: [
            { k: 'a', text: 'Das Regenwasser reichte nicht aus.' },
            { k: 'b', text: 'Viele Pflanzen wurden gestohlen.' },
            { k: 'c', text: 'Zu wenige Menschen wollten mitmachen.' },
          ],
        },
      ],
      items: [
        { n: 6, answer: 'b', why: '„Im Sommer stand man in der Hitze, im Winter im Schnee." (c) takes the city’s worry from the next paragraph, which came later and turned out to be unfounded.' },
        { n: 7, answer: 'a', why: '„…mit einer Bedingung: Die Kisten dürfen nur an den Rändern stehen."' },
        { n: 8, answer: 'c', why: 'Two hours a month for the shared work. „Geld kostet das nicht" rules out (b), and every family has its **own** box, which rules out (a).' },
        { n: 9, answer: 'b', why: 'It goes to the *Tafel*, which hands food to people with little money: a social organisation in the district. (a) borrows the water bill from the last paragraph, and the text says the harvest is not sold.' },
        { n: 10, answer: 'a', why: '„…dass das Regenwasser nicht reichte." (c) is the opposite: more than a hundred people are waiting for a box.' },
      ],
    },

    // ---- Leseverstehen, Teil 3 · Selektives Verstehen (11–20) -------------
    {
      id: 'lv3',
      kind: 'ads',
      subtest: 'reading',
      teil: 3,
      label: 'Leseverstehen, Teil 3',
      skill: 'Selektives Verstehen',
      rubric: 'Lesen Sie zuerst die 10 Situationen (11–20) und dann die 12 Anzeigen (a–l). Welche Anzeige '
        + 'passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Es ist auch möglich, '
        + 'dass Sie das, was Sie suchen, nicht finden. In diesem Fall markieren Sie den Buchstaben x.',
      rubricEn: 'Ten situations, twelve adverts, each usable once, and one situation nothing fits (x). '
        + 'Three adverts are near misses: the right thing at the wrong age, level or place.',
      pointsPerItem: 2.5,
      situations: [
        { n: 11, text: 'Sie machen bald den Führerschein und brauchen dafür einen Erste-Hilfe-Kurs, am besten am Wochenende.' },
        { n: 12, text: 'Ihre Waschmaschine ist kaputt. Sie möchten sie reparieren lassen, und zwar möglichst schnell.' },
        { n: 13, text: 'Ihre Tochter ist sechs Jahre alt. Sie suchen für sie ein Tagesprogramm in den Sommerferien.' },
        { n: 14, text: 'Sie möchten Ihr altes Sofa loswerden, haben aber kein Auto.' },
        { n: 15, text: 'Sie möchten abends mit anderen joggen gehen, weil Sie im Dunkeln nicht allein laufen wollen.' },
        { n: 16, text: 'Sie arbeiten den ganzen Tag. Jemand soll mittags mit Ihrem Hund spazieren gehen.' },
        { n: 17, text: 'Sie haben Ihre Bewerbung fertig und möchten, dass eine Fachfrau oder ein Fachmann sie vorher liest.' },
        { n: 18, text: 'Sie möchten Italienisch lernen, haben noch keine Vorkenntnisse und nur am Samstagvormittag Zeit.' },
        { n: 19, text: 'Sie studieren und suchen ein Zimmer in einer WG, möglichst in der Nähe der Universität.' },
        { n: 20, text: 'Ihre Eltern feiern Goldene Hochzeit. Sie suchen einen Raum für 40 Gäste.' },
      ],
      ads: [
        { k: 'a', head: 'Erste Hilfe für den Führerschein', body: 'Samstag 9–16 Uhr, alle Unterlagen inklusive. Die Bescheinigung bekommen Sie sofort am Ende des Kurses. Rotes Kreuz, Kreisverband Mitte.' },
        { k: 'b', head: 'Hausgeräte-Service Klein', body: 'Reparatur von Waschmaschinen, Trocknern und Kühlschränken aller Marken. Termine meist innerhalb von 48 Stunden. Anfahrt im Stadtgebiet kostenlos.' },
        { k: 'c', head: 'Ferienspaß im Zoo', body: 'Für Kinder von 8 bis 12 Jahren: zwei Wochen im August, täglich 9–15 Uhr, mit Tierpflegerinnen hinter den Kulissen.' },
        { k: 'd', head: 'Sommer auf dem Bauernhof', body: 'Tagesprogramm für Kinder ab 5 Jahren: Tiere füttern, Brot backen, im Bach spielen. Juli und August, Montag bis Freitag, 8–16 Uhr.' },
        { k: 'e', head: 'Sperrmüll? Wir holen ab!', body: 'Alte Möbel und Elektrogeräte holen wir kostenlos bei Ihnen zu Hause ab. Termin einfach online vereinbaren. Ihr städtischer Abfallbetrieb.' },
        { k: 'f', head: 'Lauftreff „Gemeinsam statt einsam"', body: 'Wir laufen dienstags und donnerstags um 19 Uhr in Gruppen, jedes Tempo ist willkommen. Im Winter mit Stirnlampen. Treffpunkt: Parkeingang Nord.' },
        { k: 'g', head: 'Gassi-Service Pfotenglück', body: 'Wir gehen mit Ihrem Hund, wenn Sie keine Zeit haben: vormittags, mittags oder abends, einzeln oder in kleinen Gruppen.' },
        { k: 'h', head: 'Bewerbungscheck im Stadtteilzentrum', body: 'Erfahrene Personalberaterinnen lesen Ihre Unterlagen und geben Ihnen Tipps. Jeden Mittwoch 14–17 Uhr, kostenlos und ohne Anmeldung.' },
        { k: 'i', head: 'Italienisch für Anfänger', body: 'Samstags 10–12.30 Uhr in kleinen Gruppen. Keine Vorkenntnisse nötig. Volkshochschule Mitte, Raum 104.' },
        { k: 'j', head: 'Italienisch im Gespräch', body: 'Konversation für Fortgeschrittene ab Niveau B1. Mittwochs 19–20.30 Uhr, mit einer Muttersprachlerin aus Florenz.' },
        { k: 'k', head: 'Familienwohnung am Stadtrand', body: '3 Zimmer, 85 m², Garten, ruhige Lage, ab 1. Juni frei. Gute Busverbindung in die Innenstadt.' },
        { k: 'l', head: 'Saal im Gasthof Linde', body: 'Platz für bis zu 60 Gäste, eigene Küche, Parkplätze direkt am Haus. Ideal für Familienfeiern und Jubiläen.' },
      ],
      items: [
        { n: 11, answer: 'a', why: 'A first-aid course for the driving licence, on a Saturday.' },
        { n: 12, answer: 'b', why: 'Washing machines, and an appointment usually within 48 hours.' },
        { n: 13, answer: 'd', why: '„ab 5 Jahren", in the summer holidays. The zoo (c) is the near miss: it starts at eight.' },
        { n: 14, answer: 'e', why: 'Old furniture collected from your home, so no car is needed.' },
        { n: 15, answer: 'f', why: 'Group runs at 19 Uhr, with head torches in winter: the dark is exactly what it plans for.' },
        { n: 16, answer: 'g', why: 'Dog walking, and „mittags" is listed.' },
        { n: 17, answer: 'h', why: 'Experienced HR advisers read your application documents.' },
        { n: 18, answer: 'i', why: 'Beginners, Saturday morning. (j) is Italian too, but for B1 and on a Wednesday evening.' },
        { n: 19, answer: 'x', why: 'The only home on offer (k) is a family flat on the edge of town: not a room, not a flatshare, not near the university. Nothing fits, so x. Ads c, j and k stay unused.' },
        { n: 20, answer: 'l', why: 'Room for up to 60, and family celebrations are what it is for.' },
      ],
    },

    // ---- Sprachbausteine, Teil 1 (21–30) ---------------------------------
    {
      id: 'sb1',
      kind: 'cloze',
      mode: 'mc',
      subtest: 'language',
      teil: 1,
      label: 'Sprachbausteine, Teil 1',
      skill: 'Grammatik im Text',
      rubric: 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken '
        + '21–30 passt.',
      rubricEn: 'Ten gaps, three options each, all grammar: clause linkers, case, the auxiliary, a '
        + 'reflexive verb in the Perfekt. Read to the end of the clause before choosing.',
      pointsPerItem: 1.5,
      body: 'Lieber Daniel,\n\n'
        + 'vielen Dank für deine Nachricht! Entschuldige, [[21]] ich erst jetzt antworte, aber die letzten '
        + 'Wochen waren ziemlich voll.\n\n'
        + 'Wie du weißt, habe ich im Frühling angefangen, Volleyball zu spielen. Ich hätte nie gedacht, '
        + '[[22]] mir ein Mannschaftssport so viel Spaß macht! Wir trainieren zweimal pro Woche in der Halle '
        + '[[23]] Gesamtschule, und am Wochenende haben wir oft Spiele. Letzten Samstag [[24]] wir zum ersten '
        + 'Mal ein Turnier gewonnen. Unsere Trainerin, [[25]] früher selbst in der Bundesliga gespielt hat, '
        + 'war ganz stolz auf uns.\n\n'
        + 'Im Juni fahren wir zu einem Turnier nach Hamburg. Ich freue mich schon sehr [[26]], auch wenn die '
        + 'Fahrt sechs Stunden dauert.\n\n'
        + 'Und wie geht es dir in deiner neuen Wohnung? Hast du dich schon an die Stadt [[27]]? Komm mich '
        + 'doch im Herbst besuchen! Dann kannst du uns [[28]] Training zuschauen, vielleicht spielst du ja '
        + 'sogar mit.\n\n'
        + 'Ich [[29]] mich freuen, wenn du bald zurückschreibst. Und grüß bitte deine Schwester von mir. Ich '
        + 'habe sie [[30]] Weihnachten nicht mehr gesehen.\n\n'
        + 'Viele Grüße\nSophie',
      options: {
        21: [{ k: 'a', text: 'weil' }, { k: 'b', text: 'dass' }, { k: 'c', text: 'ob' }],
        22: [{ k: 'a', text: 'ob' }, { k: 'b', text: 'wie' }, { k: 'c', text: 'dass' }],
        23: [{ k: 'a', text: 'der' }, { k: 'b', text: 'die' }, { k: 'c', text: 'den' }],
        24: [{ k: 'a', text: 'sind' }, { k: 'b', text: 'haben' }, { k: 'c', text: 'hatten' }],
        25: [{ k: 'a', text: 'deren' }, { k: 'b', text: 'der' }, { k: 'c', text: 'die' }],
        26: [{ k: 'a', text: 'dafür' }, { k: 'b', text: 'darauf' }, { k: 'c', text: 'davon' }],
        27: [{ k: 'a', text: 'gewöhnt' }, { k: 'b', text: 'gewohnt' }, { k: 'c', text: 'gewöhnen' }],
        28: [{ k: 'a', text: 'zum' }, { k: 'b', text: 'am' }, { k: 'c', text: 'beim' }],
        29: [{ k: 'a', text: 'würde' }, { k: 'b', text: 'hätte' }, { k: 'c', text: 'wäre' }],
        30: [{ k: 'a', text: 'vor' }, { k: 'b', text: 'seit' }, { k: 'c', text: 'ab' }],
      },
      items: [
        { n: 21, answer: 'b', why: '*Entschuldige, **dass** …*: you apologise for a fact. *weil* would give a reason for the apology, and *ob* asks an open question.' },
        { n: 22, answer: 'c', why: '*Ich hätte nie gedacht, **dass** …* reports a thought. *ob* needs an open yes/no question, and *wie* would need „wie viel".' },
        { n: 23, answer: 'a', why: 'Genitiv: the hall **of** the school, feminine → *der Gesamtschule*.' },
        { n: 24, answer: 'b', why: '*gewinnen* takes *haben* in the Perfekt. *hatten … gewonnen* is the Plusquamperfekt, for something earlier than another past event; there is none.' },
        { n: 25, answer: 'c', why: 'Relative pronoun for *die Trainerin*, the subject of „gespielt hat" → Nominativ feminine: **die**.' },
        { n: 26, answer: 'b', why: '*sich freuen **auf*** looks forward to something still to come. *sich freuen über* would be for something that has happened.' },
        { n: 27, answer: 'a', why: '*sich gewöhnen an*, Perfekt *hat sich … gewöhnt*. *gewohnt* comes from *wohnen*: the classic trap.' },
        { n: 28, answer: 'c', why: '*jemandem **bei** etwas zuschauen* → *beim Training*.' },
        { n: 29, answer: 'a', why: '*Ich **würde** mich freuen, wenn …*: Konjunktiv II, the polite fixed phrase.' },
        { n: 30, answer: 'b', why: 'From a point in the past up to now → **seit** Weihnachten. *vor Weihnachten* would say something else: that you did not see her in the time before Christmas.' },
      ],
    },

    // ---- Sprachbausteine, Teil 2 (31–40) ---------------------------------
    {
      id: 'sb2',
      kind: 'cloze',
      mode: 'bank',
      subtest: 'language',
      teil: 2,
      label: 'Sprachbausteine, Teil 2',
      skill: 'Wortschatz im Text',
      rubric: 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Kasten (a–o) in die '
        + 'Lücken 31–40 passt. Sie können jedes Wort im Kasten nur einmal verwenden. Nicht alle Wörter '
        + 'passen in den Text.',
      rubricEn: 'Fifteen words, ten gaps, each word once, five decoys. A complaint letter: connectors, '
        + 'prepositions of time, and the formulas that open and close one.',
      pointsPerItem: 1.5,
      bank: [
        { k: 'a', text: 'ABER' },
        { k: 'b', text: 'ANTWORT' },
        { k: 'c', text: 'BIS' },
        { k: 'd', text: 'DER' },
        { k: 'e', text: 'DESHALB' },
        { k: 'f', text: 'FALLS' },
        { k: 'g', text: 'FEHLEN' },
        { k: 'h', text: 'FÜR' },
        { k: 'i', text: 'INNERHALB' },
        { k: 'j', text: 'LEIDER' },
        { k: 'k', text: 'OBWOHL' },
        { k: 'l', text: 'SEIT' },
        { k: 'm', text: 'SONDERN' },
        { k: 'n', text: 'WEGEN' },
        { k: 'o', text: 'ZWAR' },
      ],
      body: 'Sehr geehrte Damen und Herren,\n\n'
        + 'am 3. März habe ich in Ihrem Online-Shop einen Schreibtisch bestellt, [[31]] am 10. März geliefert '
        + 'wurde. [[32]] musste ich beim Auspacken feststellen, dass die Tischplatte einen langen Kratzer hat. '
        + 'Außerdem [[33]] zwei Schrauben, sodass ich den Tisch nicht aufbauen kann.\n\n'
        + 'Ich habe sofort versucht, Ihren Kundenservice telefonisch zu erreichen, [[34]] leider ohne Erfolg: '
        + 'Dreimal habe ich über zwanzig Minuten in der Warteschleife gewartet.\n\n'
        + 'Ich bitte Sie [[35]], mir so schnell wie möglich eine neue Tischplatte und die fehlenden Schrauben '
        + 'zu schicken. [[36]] das nicht möglich ist, möchte ich den Schreibtisch zurückgeben und den '
        + 'Kaufpreis erstattet bekommen.\n\n'
        + 'Den Tisch habe ich [[37]] einen bestimmten Zweck gekauft: Ich arbeite bald im Homeoffice und '
        + 'brauche ihn spätestens [[38]] zum 1. April. Ich wäre Ihnen daher dankbar, wenn Sie sich [[39]] '
        + 'einer Woche bei mir melden könnten.\n\n'
        + 'Ich freue mich auf Ihre [[40]].\n\n'
        + 'Mit freundlichen Grüßen\nTomasz Nowak',
      items: [
        { n: 31, answer: 'd', why: 'A relative clause about *der Schreibtisch*, which is its subject → **der**.' },
        { n: 32, answer: 'j', why: '**Leider** opens the bad news. It is also the only adverb in the box that can stand first here and make sense.' },
        { n: 33, answer: 'g', why: 'The sentence needs a verb, and *zwei Schrauben* is plural → **fehlen**.' },
        { n: 34, answer: 'a', why: '„…, **aber** leider ohne Erfolg": the effort, then its failure. *sondern* needs a *nicht* before it.' },
        { n: 35, answer: 'e', why: '„Ich bitte Sie **deshalb**": the request follows from everything above. *zwar* would need an *aber* later in the sentence.' },
        { n: 36, answer: 'f', why: 'A condition that may or may not hold → **falls**. *obwohl* would assert that it is impossible.' },
        { n: 37, answer: 'h', why: '*etwas **für** einen bestimmten Zweck kaufen*. *wegen* would need the Genitiv („wegen eines …").' },
        { n: 38, answer: 'c', why: '*spätestens **bis** zum 1. April*: a deadline. *seit* looks back from now, not forward to a date.' },
        { n: 39, answer: 'i', why: '**innerhalb** einer Woche, + Genitiv: within a week from now.' },
        { n: 40, answer: 'b', why: '„Ich freue mich auf Ihre **Antwort**": the closing formula of a formal letter.' },
      ],
    },

    ...FIRST.parts.filter((p) => p.subtest === 'listening'),
  ],

  // ---- Schriftlicher Ausdruck ---------------------------------------------
  writing: {
    id: 'sa-hausverwaltung',
    minutes: 30,
    situation: 'Ihre Hausverwaltung hat allen Mieterinnen und Mietern geschrieben: Im Mai werden im Haus '
      + 'die Fenster erneuert. Antworten Sie auf den Brief.',
    situationEn: 'Your property management writes that the windows will be replaced in May. Answer their '
      + 'letter. This is the formal register (*Sehr geehrte Damen und Herren*, *Mit freundlichen Grüßen*), '
      + 'where the first paper’s letter went to a friend.',
    letter: {
      from: 'Ihre Hausverwaltung Sonnleitner',
      body: [
        'Sehr geehrte Mieterinnen und Mieter,',
        'im Mai werden in unserem Haus in der Lindenstraße 14 alle Fenster erneuert. Die Arbeiten dauern '
        + 'pro Wohnung etwa einen Tag, und die Handwerker müssen dafür in jede Wohnung.',
        'Bitte teilen Sie uns bis zum 15. April mit, an welchen Tagen das bei Ihnen möglich ist. Wenn Sie '
        + 'nicht zu Hause sein können, brauchen wir eine Person, die die Handwerker hereinlässt.',
        'Bei Fragen stehen wir Ihnen gern zur Verfügung.',
      ],
    },
    leitpunkte: [
      { de: 'an welchen Tagen die Handwerker kommen können', en: 'on which days the workmen can come' },
      { de: 'warum andere Tage für Sie schwierig sind', en: 'why other days are difficult for you' },
      { de: 'wer die Handwerker hereinlassen kann, wenn Sie nicht da sind', en: 'who can let them in if you are out' },
      { de: 'eine Frage zu den Arbeiten (z. B. Möbel, Lärm)', en: 'a question about the work (furniture, noise)' },
    ],
    models: [
      {
        band: 'A2', label: 'Sicher',
        note: 'Alle vier Leitpunkte in einfachen Sätzen, mit formeller Anrede und formellem Gruß. Das '
          + 'reicht für Kriterium I.',
        lines: [
          { de: 'Bremen, den 2. April', en: 'Bremen, 2 April' },
          { de: 'Sehr geehrte Damen und Herren,', en: 'Dear Sir or Madam,' },
          { de: 'vielen Dank für Ihren Brief über die neuen Fenster.', en: 'Thank you for your letter about the new windows.' },
          { de: 'Die Handwerker können am Montag, dem 12. Mai, oder am Dienstag, dem 13. Mai, kommen. An diesen Tagen bin ich den ganzen Tag zu Hause.', en: 'The workmen can come on Monday 12 May or Tuesday 13 May. I am at home all day on those days.' },
          { de: 'An den anderen Tagen arbeite ich. Ich arbeite in einem Krankenhaus und fange schon um sechs Uhr an.', en: 'On the other days I am working. I work in a hospital and start at six.' },
          { de: 'Wenn ich nicht da bin, kann meine Nachbarin, Frau Lenz, die Tür öffnen. Sie wohnt im 3. Stock und hat meinen Schlüssel.', en: 'If I am not there, my neighbour Mrs Lenz can open the door. She lives on the third floor and has my key.' },
          { de: 'Ich habe noch eine Frage: Muss ich meine Möbel vom Fenster wegstellen?', en: 'I have one more question: do I have to move my furniture away from the window?' },
          { de: 'Mit freundlichen Grüßen', en: 'Yours faithfully' },
          { de: 'Ana Ferreira', en: 'Ana Ferreira' },
        ],
      },
      {
        band: 'B1', label: 'Ziel',
        note: 'Ein Bezug auf den Brief, Verbindungswörter (denn, weil, falls) und eine Reihenfolge, die den '
          + 'Fragen der Hausverwaltung folgt. Genau das misst Kriterium II.',
        lines: [
          { de: 'Bremen, den 2. April', en: 'Bremen, 2 April' },
          { de: 'Sehr geehrte Damen und Herren,', en: 'Dear Sir or Madam,' },
          { de: 'vielen Dank für Ihr Schreiben vom 28. März. Ich freue mich, dass die alten Fenster endlich erneuert werden, denn im Winter zieht es in meiner Wohnung sehr.', en: 'Thank you for your letter of 28 March. I am glad the old windows are finally being replaced, because my flat is very draughty in winter.' },
          { de: 'Für die Arbeiten in meiner Wohnung (2. Stock links) passen mir Montag, der 12. Mai, oder Dienstag, der 13. Mai, am besten. An beiden Tagen habe ich frei und bin ab acht Uhr zu Hause.', en: 'For the work in my flat (second floor, left) Monday 12 May or Tuesday 13 May would suit me best. I am off on both days and at home from eight.' },
          { de: 'An den übrigen Tagen ist es leider schwierig, weil ich im Krankenhaus im Schichtdienst arbeite und oft schon um sechs Uhr morgens aus dem Haus gehe.', en: 'The other days are unfortunately difficult, because I work shifts at the hospital and often leave the house at six in the morning.' },
          { de: 'Falls die Handwerker an diesen Tagen nicht kommen können, kann meine Nachbarin Frau Lenz aus dem 3. Stock sie hereinlassen. Sie hat einen Schlüssel zu meiner Wohnung und ist tagsüber meistens zu Hause.', en: 'If the workmen cannot come on those days, my neighbour Mrs Lenz from the third floor can let them in. She has a key to my flat and is usually at home during the day.' },
          { de: 'Zum Schluss habe ich noch eine Frage: Muss ich die Möbel vorher von den Fenstern wegräumen, oder machen das die Handwerker? Ich frage, weil mein Schrank sehr schwer ist.', en: 'Finally, one question: do I need to move the furniture away from the windows beforehand, or will the workmen do it? I ask because my wardrobe is very heavy.' },
          { de: 'Ich freue mich auf Ihre Antwort.', en: 'I look forward to your reply.' },
          { de: 'Mit freundlichen Grüßen', en: 'Yours faithfully' },
          { de: 'Ana Ferreira', en: 'Ana Ferreira' },
        ],
      },
      {
        band: 'B2', label: 'Stark',
        note: 'Für die beiden Zusatzpunkte: Nominalstil, Konjunktiv II, ein Konditionalsatz mit *sollte* '
          + 'und Passiv. Achtung: Zusatzpunkte gibt es nur, wenn kein Kriterium mit C bewertet ist.',
        lines: [
          { de: 'Bremen, den 2. April', en: 'Bremen, 2 April' },
          { de: 'Sehr geehrte Damen und Herren,', en: 'Dear Sir or Madam,' },
          { de: 'vielen Dank für Ihr Schreiben vom 28. März, in dem Sie die Erneuerung der Fenster ankündigen. Ich begrüße die Maßnahme sehr: Gerade im Schlafzimmer zieht es im Winter so stark, dass die Heizung kaum ausreicht.', en: 'Thank you for your letter of 28 March announcing the replacement of the windows. I very much welcome it: the bedroom in particular is so draughty in winter that the heating barely copes.' },
          { de: 'Was den Termin betrifft, würden mir Montag, der 12. Mai, und Dienstag, der 13. Mai, am besten passen; an beiden Tagen wäre ich ab acht Uhr durchgehend zu Hause.', en: 'As for the date, Monday 12 May and Tuesday 13 May would suit me best; on both days I would be at home from eight o’clock without a break.' },
          { de: 'An den übrigen Tagen ist das leider kaum möglich, da ich als Pflegekraft im Schichtdienst arbeite und meinen Dienstplan oft erst kurzfristig erhalte.', en: 'On the other days it is hardly possible, as I work shifts as a nurse and often receive my rota only at short notice.' },
          { de: 'Sollte keiner der beiden Tage infrage kommen, wäre meine Nachbarin, Frau Lenz (3. Stock rechts), bereit, die Handwerker in die Wohnung zu lassen. Sie hat einen Ersatzschlüssel und ist tagsüber in der Regel erreichbar; ihre Telefonnummer gebe ich Ihnen gern weiter.', en: 'Should neither day be possible, my neighbour Mrs Lenz (third floor, right) would be willing to let the workmen in. She has a spare key and can usually be reached during the day; I am happy to pass on her number.' },
          { de: 'Abschließend hätte ich zwei Fragen: Wird erwartet, dass die Fensterbereiche vorher freigeräumt werden? Und ist mit viel Staub oder Lärm zu rechnen? Meine Katze reagiert sehr empfindlich auf Lärm, und ich würde sie an dem Tag gegebenenfalls bei Bekannten unterbringen.', en: 'Finally, two questions: are tenants expected to clear the area around the windows beforehand? And should I expect a lot of dust or noise? My cat is very sensitive to noise, and I would board her with friends for the day if necessary.' },
          { de: 'Für eine kurze Rückmeldung wäre ich Ihnen dankbar.', en: 'I would be grateful for a short reply.' },
          { de: 'Mit freundlichen Grüßen', en: 'Yours faithfully' },
          { de: 'Ana Ferreira', en: 'Ana Ferreira' },
        ],
      },
    ],
  },
};

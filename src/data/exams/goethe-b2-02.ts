// Goethe-Zertifikat B2 · Übungstest 2 — a second paper in the reformed modular
// format (2026-12-01; BACKLOG, *Das Heft* #3), so that a resit of the reading
// module is a new paper and not the first one remembered.
//
// New: all five reading tasks and the forum post. The same: the oral sheet, which
// is the level's own, and, while Lexi is silent, Hören. That is paper 1's, carried
// unchanged, because no new script can be played or checked on a phone until an
// open German voice exists (VISION, refusal *A closed voice*; BACKLOG).
//
// Every text is written for Lexi; none of Goethe's Modellsatz is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './goethe-b2-01.ts';

const PER = 25 / 20;   // 20 items carrying 25 points, as in paper 1

const PEOPLE = [{ k: 'a', text: 'Jonas' }, { k: 'b', text: 'Sabine' }, { k: 'c', text: 'Paul' }, { k: 'd', text: 'Irina' }];

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'goethe-b2-02',
  title: 'Goethe-Zertifikat B2 · Übungstest 2',
  blurb: 'A second B2 paper in the modular format: five new reading tasks, from a forum to the small '
    + 'print of a car-sharing contract, and a new forum post. The oral sheet is the level’s own.',

  parts: [
    // ---- Lesen, Teil 1 (1–5) ----------------------------------------------
    {
      id: 'l1',
      subtest: 'reading',
      teil: 1,
      label: 'Lesen, Teil 1',
      skill: 'Detailverstehen · Zuordnung',
      rubric: 'Sie lesen in einem Forum, wie Menschen ohne eigenes Auto leben. Auf welche der vier '
        + 'Personen treffen die einzelnen Aussagen zu? Die Personen können mehrmals gewählt werden.',
      rubricEn: 'Four posts, five statements, and one person is the answer twice. The posts share '
        + 'their words (*überrascht*, *Geld*, *Platz*): match what each person claims, not a word.',
      pointsPerItem: PER,
      kind: 'mc',
      passage: {
        title: 'Forum: Ohne eigenes Auto — wie klappt das bei Ihnen?',
        paras: [
          '[a] Jonas, 38, Lehrer: Wir haben unser Auto vor drei Jahren verkauft, als klar war, dass es die meiste Zeit vor dem Haus stand. Seitdem fahren wir mit dem Rad zur Arbeit und leihen uns für Ausflüge ein Carsharing-Auto. Überraschend war für mich, wie viel Geld übrig bleibt: Versicherung, Werkstatt, Stellplatz — das waren über zweihundert Euro im Monat, die heute in unsere Ferien fließen. Ein Problem sind allenfalls die Großeinkäufe, die wir uns inzwischen liefern lassen.',
          '[b] Sabine, 56, Pflegekraft: Für mich ist das keine Frage der Überzeugung, sondern der Dienstzeiten. Meine Frühschicht beginnt um sechs, der erste Bus fährt um zwanzig nach. Wer in der Stadt wohnt und von neun bis fünf arbeitet, kann leicht auf das Auto verzichten. Ich würde mir wünschen, dass in diesen Debatten öfter an Menschen gedacht wird, deren Arbeit nicht in den Fahrplan passt.',
          '[c] Paul, 24, Student: Ich habe nie ein Auto besessen und vermisse auch nichts. Was mich eher stört, ist, wie selbstverständlich der Platz in der Stadt dem Auto gehört. In meiner Straße parken auf beiden Seiten Wagen, für einen Fahrradständer war angeblich kein Platz. Solange das so bleibt, bleibt das Rad die zweite Wahl, selbst für Leute, die gern umsteigen würden.',
          '[d] Irina, 45, Unternehmerin: Ich lebe auf dem Land und habe es aus Neugier ein halbes Jahr ohne Auto versucht. Es ging, aber nur, weil Nachbarn mich oft mitgenommen haben. Das hat mich ehrlich gesagt mehr überrascht als alles andere: wie hilfsbereit die Leute sind, wenn man fragt. Trotzdem habe ich mir am Ende wieder ein Auto gekauft, ein kleines, gebrauchtes. Auf Dauer wollte ich nicht von anderen abhängig sein.',
        ],
      },
      questions: [
        { n: 1, stem: 'Wer betont, dass der Verzicht auf ein Auto nicht in jedem Beruf gleich leicht ist?', options: PEOPLE },
        { n: 2, stem: 'Wer hat durch den Verzicht vor allem finanziell gewonnen?', options: PEOPLE },
        { n: 3, stem: 'Wer kritisiert, wie der Raum in der Stadt verteilt ist?', options: PEOPLE },
        { n: 4, stem: 'Wen hat die Unterstützung durch andere überrascht?', options: PEOPLE },
        { n: 5, stem: 'Wer hat sich am Ende doch wieder für ein eigenes Auto entschieden?', options: PEOPLE },
      ],
      items: [
        { n: 1, answer: 'b', why: 'Sabine: „Wer … von neun bis fünf arbeitet, kann leicht auf das Auto verzichten“, and her shift starts before the first bus.' },
        { n: 2, answer: 'a', why: 'Jonas: over two hundred euros a month that now go into holidays.' },
        { n: 3, answer: 'c', why: 'Paul: „wie selbstverständlich der Platz in der Stadt dem Auto gehört“, cars on both sides and no room for a bike rack.' },
        { n: 4, answer: 'd', why: 'Irina: „wie hilfsbereit die Leute sind, wenn man fragt“. Jonas is surprised too („Überraschend war für mich“), but by the money: the word is shared, the claim is not.' },
        { n: 5, answer: 'd', why: 'Irina again: „Trotzdem habe ich mir am Ende wieder ein Auto gekauft.“ One person answering twice is how this task is built.' },
      ],
    },

    // ---- Lesen, Teil 2 (6–9) ----------------------------------------------
    {
      id: 'l2',
      subtest: 'reading',
      teil: 2,
      label: 'Lesen, Teil 2',
      skill: 'Textkohärenz',
      rubric: 'Sie lesen in einer Zeitschrift einen Artikel über öffentliche Bibliotheken. Welche Sätze '
        + 'passen in die Lücken? Zwei Sätze passen nicht.',
      rubricEn: 'Six sentences, four gaps, two decoys. Look at what the sentence after each gap needs: '
        + 'a *Sie alle*, an *auch*, a *dagegen* has to have something to point back to.',
      pointsPerItem: PER,
      kind: 'cloze',
      mode: 'bank',
      intro: 'Mehr als Bücher',
      body: 'Lange sah es so aus, als würden öffentliche Bibliotheken das Internet nicht überleben. Wozu '
        + 'ein Buch ausleihen, wenn man fast alles online lesen kann? Die Besucherzahlen sanken, mancherorts '
        + 'wurden Zweigstellen geschlossen. [[6]] Heute sind viele Stadtbibliotheken an den Nachmittagen so '
        + 'voll, dass man um einen Sitzplatz kämpfen muss.\n\n'
        + 'Was die Menschen anzieht, sind dabei oft gar nicht die Bücher. Schülerinnen machen hier ihre '
        + 'Hausaufgaben, Studierende lernen für Prüfungen, Rentner lesen Zeitung. [[7]] In einer Stadt, in '
        + 'der fast jeder andere Ort etwas kostet, ist das keine Kleinigkeit.\n\n'
        + 'Die Bibliotheken haben auf diese Entwicklung reagiert. Sie haben Regale verkleinert, Arbeitstische '
        + 'aufgestellt und Räume geschaffen, in denen man sich unterhalten darf. [[8]] Manche verleihen '
        + 'inzwischen auch Nähmaschinen, Werkzeug oder Musikinstrumente.\n\n'
        + 'Nicht alle sind mit diesem Wandel glücklich. [[9]] Die Leiterin einer großen Stadtbibliothek hält '
        + 'dagegen: Eine Bibliothek sei immer ein Ort des Wissens gewesen, und Wissen stecke heute eben nicht '
        + 'mehr nur in Büchern.',
      bank: [
        { k: 'a', text: 'Kritiker befürchten, dass die Bibliothek zu einem Aufenthaltsraum wird, in dem Bücher nur noch Dekoration sind.' },
        { k: 'b', text: 'Die meisten Bibliotheken verlangen dafür eine kleine Jahresgebühr.' },
        { k: 'c', text: 'Doch inzwischen hat sich der Trend umgekehrt.' },
        { k: 'd', text: 'Viele bieten außerdem Sprachcafés, Computerkurse oder Hilfe bei Behördenformularen an.' },
        { k: 'e', text: 'Auch die Zahl der ausgeliehenen E-Books ist stark gestiegen.' },
        { k: 'f', text: 'Sie alle nutzen einen Raum, der warm ist, WLAN hat und nichts kostet.' },
      ],
      items: [
        { n: 6, answer: 'c', why: 'The paragraph turns from decline to crowded libraries, and the gap is the hinge: *Doch inzwischen* reverses what came before.' },
        { n: 7, answer: 'f', why: '*Sie alle* gathers the pupils, students and pensioners just listed, and „nichts kostet“ is what the next sentence’s „etwas kostet“ answers. (b) says the opposite.' },
        { n: 8, answer: 'd', why: 'Another way the libraries reacted, and the *auch* in „Manche verleihen inzwischen auch …“ needs a list of offers before it.' },
        { n: 9, answer: 'a', why: '„Die Leiterin … hält dagegen“: someone must have said something to argue against. (e) is the decoy: its *Auch* points back to a rise that no paragraph mentions.' },
      ],
    },

    // ---- Lesen, Teil 3 (10–13) --------------------------------------------
    {
      id: 'l3',
      subtest: 'reading',
      teil: 3,
      label: 'Lesen, Teil 3',
      skill: 'Detailverstehen · Meinungen erkennen',
      rubric: 'Sie lesen in einer Zeitung einen Kommentar über das Bezahlen ohne Bargeld. Wählen Sie bei '
        + 'jeder Aufgabe die richtige Lösung.',
      rubricEn: 'A comment piece, four questions. The author concedes before he argues: tell the '
        + 'points he grants apart from the ones he makes.',
      pointsPerItem: PER,
      kind: 'mc',
      passage: {
        title: 'Wer zahlt hier eigentlich noch bar?',
        standfirst: 'Immer mehr Geschäfte nehmen nur noch Karten. Für die meisten ist das bequem, für '
          + 'manche ist es ein Problem, über das zu wenig gesprochen wird.',
        paras: [
          'Vor zehn Jahren galt Deutschland als das Land des Bargelds. Wer im Restaurant mit Karte zahlen wollte, erntete nicht selten einen irritierten Blick. Das hat sich gründlich geändert: An der Supermarktkasse wird heute häufiger mit Karte oder Handy bezahlt als mit Scheinen und Münzen, und an manchen Cafés in den Großstädten hängt bereits ein Schild mit der Aufschrift „Wir sind bargeldlos“.',
          'Die Gründe liegen auf der Hand. Kartenzahlung ist schneller, die Geschäfte sparen sich den Weg zur Bank, und das Risiko eines Überfalls sinkt. Viele Kundinnen und Kunden finden es außerdem angenehm, nicht mehr nach Kleingeld suchen zu müssen. Gegen all das ist wenig einzuwenden.',
          'Bedenklich wird es erst, wenn man fragt, wer bei dieser Entwicklung nicht mitkommt. Menschen ohne Bankkonto etwa, deren Zahl größer ist, als man annimmt. Oder ältere Menschen, die ihre Ausgaben am liebsten im Portemonnaie sehen, weil sie dort den Überblick behalten. Für sie ist Bargeld kein Nostalgieobjekt, sondern ein Werkzeug.',
          'Hinzu kommt ein Argument, das in der Debatte meist untergeht: Jede Kartenzahlung hinterlässt eine Spur. Was jemand wann und wo gekauft hat, ist gespeichert, wenn auch gut geschützt. Man muss den Banken nicht misstrauen, um es für sinnvoll zu halten, dass es eine Zahlungsform ohne Protokoll weiterhin gibt.',
          'Ein Recht auf Barzahlung in jedem Café zu verlangen, halte ich dennoch für übertrieben. Sinnvoller wäre es, dafür zu sorgen, dass Bargeld dort angenommen werden muss, wo niemand ausweichen kann: bei Behörden, in Apotheken, im öffentlichen Nahverkehr. Den Rest darf man ruhig dem Markt überlassen.',
        ],
      },
      questions: [
        {
          n: 10, stem: 'Wie beurteilt der Autor die Gründe für die Kartenzahlung?',
          options: [
            { k: 'a', text: 'Er hält sie für nachvollziehbar.' },
            { k: 'b', text: 'Er hält sie für übertrieben.' },
            { k: 'c', text: 'Er meint, dass sie vor allem den Banken nützen.' },
          ],
        },
        {
          n: 11, stem: 'Warum ist Bargeld für manche ältere Menschen wichtig?',
          options: [
            { k: 'a', text: 'Weil sie Karten für unsicher halten.' },
            { k: 'b', text: 'Weil sie damit ihre Ausgaben besser im Blick behalten.' },
            { k: 'c', text: 'Weil es sie an frühere Zeiten erinnert.' },
          ],
        },
        {
          n: 12, stem: 'Welches Argument kommt nach Ansicht des Autors in der Debatte zu kurz?',
          options: [
            { k: 'a', text: 'Dass Banken für Kartenzahlungen zu hohe Gebühren verlangen.' },
            { k: 'b', text: 'Dass die Herstellung von Bargeld teuer ist.' },
            { k: 'c', text: 'Dass jede Kartenzahlung Daten hinterlässt.' },
          ],
        },
        {
          n: 13, stem: 'Was schlägt der Autor am Ende vor?',
          options: [
            { k: 'a', text: 'Jedes Geschäft soll Bargeld annehmen müssen.' },
            { k: 'b', text: 'Die Kartenzahlung soll eingeschränkt werden.' },
            { k: 'c', text: 'Bargeld soll dort garantiert sein, wo man nicht ausweichen kann.' },
          ],
        },
      ],
      items: [
        { n: 10, answer: 'a', why: '„Gegen all das ist wenig einzuwenden.“ He grants the reasons before turning to who is left out. *Übertrieben* is his word for something else, in the last paragraph.' },
        { n: 11, answer: 'b', why: '„…weil sie dort den Überblick behalten.“ (c) is ruled out in so many words: „kein Nostalgieobjekt, sondern ein Werkzeug“.' },
        { n: 12, answer: 'c', why: '„Hinzu kommt ein Argument, das in der Debatte meist untergeht: Jede Kartenzahlung hinterlässt eine Spur.“ Fees and production costs are never mentioned.' },
        { n: 13, answer: 'c', why: 'Authorities, pharmacies, public transport: „wo niemand ausweichen kann“. (a) is what he calls „übertrieben“.' },
      ],
    },

    // ---- Lesen, Teil 4 (14–17) --------------------------------------------
    {
      id: 'l4',
      subtest: 'reading',
      teil: 4,
      label: 'Lesen, Teil 4',
      skill: 'Hauptaussagen erkennen',
      rubric: 'Sie lesen in einer Zeitschrift Meinungsäußerungen zum Thema Sprachenlernen im '
        + 'Erwachsenenalter. Welche Äußerung passt zu welcher Überschrift? Jede Überschrift kann nur '
        + 'einmal verwendet werden; zwei Überschriften passen nicht.',
      rubricEn: 'Four opinions, six headings, each used once. Every text mentions a second heading’s '
        + 'topic in passing; the heading has to fit what the text argues.',
      pointsPerItem: PER,
      kind: 'match',
      once: true,
      options: [
        { k: 'a', text: 'Fehler gehören zum Lernen dazu' },
        { k: 'b', text: 'Ohne konkretes Ziel hält man nicht durch' },
        { k: 'c', text: 'Erwachsene lernen anders, nicht schlechter' },
        { k: 'd', text: 'Apps ersetzen keinen Unterricht' },
        { k: 'e', text: 'Die Aussprache ist das größte Hindernis' },
        { k: 'f', text: 'Wer im Land lebt, lernt die Sprache von selbst' },
      ],
      texts: [
        { n: 14, body: 'Man hört oft, nach dem zwanzigsten Lebensjahr sei es für eine neue Sprache zu spät. Ich unterrichte seit fünfzehn Jahren Erwachsene und kann das nicht bestätigen. Ja, Kinder ahmen Laute müheloser nach. Aber Erwachsene können Regeln verstehen, Lernstrategien bewusst einsetzen und ihre Zeit planen. Sie kommen auf einem anderen Weg ans Ziel, oft sogar schneller.' },
        { n: 15, body: 'Ich habe dreimal mit Italienisch angefangen und dreimal wieder aufgehört. Erst beim vierten Versuch hat es geklappt, und zwar, weil ich ein Datum hatte: Im September begann mein Auslandssemester in Bologna. Plötzlich hatte jede Vokabel einen Zweck. Seitdem rate ich allen, sich zuerst zu fragen, wofür sie die Sprache brauchen, und erst dann ein Lehrbuch zu kaufen.' },
        { n: 16, body: 'Ich lerne jeden Morgen mit einer App, und ich mag sie. Aber man sollte sich nichts vormachen: Sie trainiert Wörter, keine Gespräche. Nach einem Jahr und hundert Tagen ohne Unterbrechung konnte ich im Restaurant noch immer nicht reagieren, als der Kellner etwas Unerwartetes fragte. Das habe ich erst in einem Kurs gelernt, in dem mir echte Menschen widersprochen haben.' },
        { n: 17, body: 'Als ich nach Deutschland kam, habe ich monatelang kaum etwas gesagt, aus Angst, mich zu blamieren. Eine Kollegin hat mir dann erklärt, dass meine Fehler sie gar nicht stören; sie verstehe mich ja. Seitdem rede ich einfach. Ich mache immer noch Fehler, aber ich lerne aus jedem einzelnen, und das ging vorher nicht, weil ich ja nichts gesagt habe.' },
      ],
      items: [
        { n: 14, answer: 'c', why: 'Adults reach the goal „auf einem anderen Weg“, often faster. The children’s easier pronunciation is a concession on the way there, which is why (e) is tempting and wrong.' },
        { n: 15, answer: 'b', why: 'Three failed starts, then a date in Bologna: „Plötzlich hatte jede Vokabel einen Zweck.“' },
        { n: 16, answer: 'd', why: '„Sie trainiert Wörter, keine Gespräche“, and it took a course with real people.' },
        { n: 17, answer: 'a', why: 'Silence out of fear, then learning from every mistake. Living in Germany is the setting, and the text shows it taught her nothing while she kept quiet: (f) is its opposite.' },
      ],
    },

    // ---- Lesen, Teil 5 (18–20) --------------------------------------------
    {
      id: 'l5',
      subtest: 'reading',
      teil: 5,
      label: 'Lesen, Teil 5',
      skill: 'Orientierendes Lesen · formale Texte',
      rubric: 'Sie möchten sich bei einem Carsharing-Anbieter anmelden und lesen die Allgemeinen '
        + 'Geschäftsbedingungen. Welche der Überschriften aus dem Inhaltsverzeichnis passen zu den '
        + 'Paragrafen? Vier Überschriften werden nicht gebraucht.',
      rubricEn: 'Three paragraphs of contract German, seven headings. Two paragraphs mention money in '
        + 'a clause; match each to its subject, which its first sentence names.',
      pointsPerItem: PER,
      kind: 'match',
      once: true,
      options: [
        { k: 'a', text: 'Anmeldung und Nachweis der Fahrerlaubnis' },
        { k: 'b', text: 'Reservierung und Stornierung' },
        { k: 'c', text: 'Tanken und Laden' },
        { k: 'd', text: 'Unfälle und Schäden' },
        { k: 'e', text: 'Tiere und Rauchen im Fahrzeug' },
        { k: 'f', text: 'Preise und Abrechnung' },
        { k: 'g', text: 'Kündigung' },
      ],
      texts: [
        { n: 18, body: '§ 2 — Kundinnen und Kunden müssen das 21. Lebensjahr vollendet haben und seit mindestens zwei Jahren im Besitz einer gültigen Fahrerlaubnis sein. Die Fahrerlaubnis ist bei der Anmeldung im Original vorzulegen; der Anbieter ist berechtigt, ihre Gültigkeit in regelmäßigen Abständen erneut zu prüfen. Ohne erfolgreiche Prüfung wird kein Zugang zu den Fahrzeugen freigeschaltet.' },
        { n: 19, body: '§ 6 — Fahrzeuge können bis zu vier Wochen im Voraus reserviert werden. Eine Reservierung kann bis 30 Minuten vor ihrem Beginn kostenfrei aufgehoben werden; bei einer späteren Aufhebung wird die Hälfte des gebuchten Zeitraums berechnet. Wird das Fahrzeug nicht innerhalb von 15 Minuten nach Reservierungsbeginn geöffnet, verfällt die Reservierung.' },
        { n: 20, body: '§ 11 — Unfälle sind unverzüglich der Polizei sowie dem Anbieter über die Servicenummer zu melden, auch wenn kein weiteres Fahrzeug beteiligt ist. Bereits vor Fahrtantritt vorhandene Schäden sind in der App zu dokumentieren. Für Schäden, die während der Nutzung entstehen, haftet die Kundin oder der Kunde bis zur Höhe der vereinbarten Selbstbeteiligung.' },
      ],
      items: [
        { n: 18, answer: 'a', why: 'Who may register, and the driving licence shown in the original and checked again later.' },
        { n: 19, answer: 'b', why: 'Reserving and cancelling („aufgehoben“). The charge for a late cancellation makes (f) tempting, but it is one clause in a paragraph about booking.' },
        { n: 20, answer: 'd', why: 'Reporting accidents and documenting damage. The *Selbstbeteiligung*, the excess, is money again, and again a clause, not the subject.' },
      ],
    },

    ...FIRST.parts.filter((p) => p.subtest === 'listening'),
  ],

  // ---- Schreiben ---------------------------------------------------------
  writing: {
    id: 'b2-w1-2',
    situation: 'Schreiben, Teil 1 — Sie schreiben einen Forumsbeitrag zum Thema Einkaufen im Internet '
      + 'und leere Innenstädte. Vorgeschlagene Arbeitszeit: 50 Minuten. Schreiben Sie circa 150 Wörter. '
      + 'Denken Sie an eine Einleitung und einen Schluss.',
    situationEn: 'A public post in a thread, about 150 words: no Anrede, no Grüße, but an opening and a '
      + 'closing sentence, which are marked as content. B2’s Teil 2, a message of about 100 words, is '
      + 'worth drafting on paper.',
    letter: {
      from: 'Forum „Stadt und Leben“ · Beitrag von Malte_K',
      body: [
        'In unserer Fußgängerzone steht inzwischen jedes dritte Geschäft leer. Die Buchhandlung, in der ich als Kind meine ersten Comics gekauft habe, hat im Sommer zugemacht.',
        'Natürlich bestelle ich auch online, das ist bequem und oft billiger. Aber manchmal frage ich mich, ob wir uns damit nicht selbst etwas wegnehmen.',
        'Wie seht ihr das? Und kennt jemand eine Stadt, in der die Innenstadt wieder lebendiger geworden ist?',
      ],
    },
    leitpunkte: [
      { de: 'Äußern Sie Ihre Meinung zum Einkaufen im Internet.', en: 'Give your opinion on shopping online.' },
      { de: 'Nennen Sie Gründe, warum in vielen Innenstädten Geschäfte schließen.', en: 'Give reasons why shops are closing in many town centres.' },
      { de: 'Beschreiben Sie, wie Innenstädte wieder attraktiver werden könnten.', en: 'Describe how town centres could become attractive again.' },
      { de: 'Nennen Sie Vorteile einer lebendigen Innenstadt.', en: 'Give advantages of a lively town centre.' },
    ],
    minutes: 50,
    models: [
      {
        band: 'B1', label: 'Zu wenig',
        note: 'Covers the four points and would pass at B1. At B2 it loses marks for the usual two '
          + 'things: no opening or closing move, and every sentence built the same way.',
        lines: [
          { de: 'Ich kaufe oft im Internet ein, weil es bequem ist. Aber ich finde es schade, dass viele Geschäfte schließen.', en: 'I often shop online because it is convenient. But I think it is a pity that many shops are closing.' },
          { de: 'Die Geschäfte schließen, weil die Mieten hoch sind und die Leute online kaufen.', en: 'The shops are closing because rents are high and people buy online.' },
          { de: 'Die Städte können mehr Cafés und Spielplätze bauen. Dann kommen mehr Leute in die Stadt.', en: 'Towns can build more cafés and playgrounds. Then more people come into town.' },
          { de: 'Eine lebendige Innenstadt ist gut, weil man dort Freunde trifft.', en: 'A lively town centre is good because you meet friends there.' },
        ],
      },
      {
        band: 'B2', label: 'Ziel',
        note: 'The target. The Einleitung takes up Malte_K’s post, each Leitpunkt has its own paragraph, '
          + 'and the Schluss takes a position. Connectors carry the argument: *allerdings*, *während*, '
          + '*meiner Meinung nach*.',
        lines: [
          { de: 'Der Beitrag von Malte_K hat mich nachdenklich gemacht, weil ich mich darin wiedererkenne: Auch ich bestelle vieles online und beklage mich trotzdem, wenn wieder ein Laden in meiner Straße schließt.', en: 'Malte_K’s post made me think, because I recognise myself in it: I too order a lot online and still complain when another shop in my street closes.' },
          { de: 'Grundsätzlich habe ich nichts gegen das Einkaufen im Internet. Bei Dingen, die man vorher genau vergleichen will, ist es oft die bessere Wahl. Problematisch finde ich eher, dass wir kaum darüber nachdenken, was die Bequemlichkeit an anderer Stelle kostet.', en: 'In principle I have nothing against shopping online. For things you want to compare carefully first, it is often the better choice. What I find problematic is rather that we hardly think about what the convenience costs elsewhere.' },
          { de: 'Dass so viele Geschäfte aufgeben, hat allerdings nicht nur mit dem Internet zu tun. In vielen Innenstädten sind die Mieten so stark gestiegen, dass sich kleine Läden kaum noch halten können, während große Ketten sich überall gleichen.', en: 'That so many shops are giving up is not only down to the internet, however. In many town centres rents have risen so sharply that small shops can barely survive, while the big chains look the same everywhere.' },
          { de: 'Attraktiver würden Innenstädte meiner Meinung nach, wenn sie nicht nur zum Einkaufen da wären. Leere Geschäfte könnten zum Beispiel für eine Weile günstig an Werkstätten, Ateliers oder Vereine vermietet werden, und mehr Grün und Sitzplätze würden dazu einladen, länger zu bleiben.', en: 'In my view, town centres would become more attractive if they were not only there for shopping. Empty shops could, for example, be let cheaply for a while to workshops, studios or clubs, and more greenery and seating would invite people to stay longer.' },
          { de: 'Der Vorteil wäre nicht nur wirtschaftlich: Eine belebte Innenstadt ist ein Ort, an dem sich Menschen begegnen, die sonst wenig miteinander zu tun haben.', en: 'The advantage would not only be economic: a busy town centre is a place where people meet who otherwise have little to do with one another.' },
          { de: 'Deshalb glaube ich, dass sich die Innenstadt verändern muss, um zu überleben. Als reine Einkaufsmeile hat sie gegen das Internet keine Chance.', en: 'That is why I believe the town centre has to change in order to survive. As a pure shopping street it stands no chance against the internet.' },
        ],
      },
      {
        band: 'C1', label: 'Stark',
        note: 'Beyond what B2 asks. The opening corrects the premise, a concession is named before it '
          + 'is answered, and nominal style (*Leerstand*, *Wiederbelebung*) compresses the argument.',
        lines: [
          { de: 'Dass Innenstädte veröden, wird gern dem Online-Handel angelastet. Das greift jedoch zu kurz, denn die Fußgängerzone, um die Malte_K trauert, war schon lange vor dem ersten Paketboten in Schwierigkeiten.', en: 'The emptying of town centres is readily blamed on online retail. That falls short, however, because the pedestrian zone Malte_K mourns was in trouble long before the first parcel courier.' },
          { de: 'Gegen das Einkaufen im Netz lässt sich wenig sagen, solange es eine Ergänzung bleibt. Fragwürdig wird es dort, wo es zu einer Gewohnheit wird, die man nicht mehr bemerkt.', en: 'There is little to be said against shopping online as long as it remains a supplement. It becomes questionable where it turns into a habit one no longer notices.' },
          { de: 'Die Ursachen für den Leerstand sind vielschichtig: Mieten, die sich an Spitzenlagen orientieren, Zentren, die nur mit dem Auto bequem erreichbar sind, und ein Angebot, das sich von Stadt zu Stadt kaum unterscheidet. Wer überall dieselben Ketten findet, hat keinen Grund, ausgerechnet hierherzukommen.', en: 'The causes of the vacancies are many-layered: rents pegged to prime locations, centres that are only convenient by car, and a range of shops that barely differs from town to town. Anyone who finds the same chains everywhere has no reason to come here of all places.' },
          { de: 'Gelingen kann eine Wiederbelebung nur, wenn man die Innenstadt nicht länger als Verkaufsfläche, sondern als öffentlichen Raum begreift. Einige Städte vergeben leere Läden befristet und günstig an Gründerinnen, Kulturprojekte oder Reparaturwerkstätten, mit dem Ergebnis, dass Menschen wieder aus anderen Gründen kommen und dann eben doch einkaufen.', en: 'A revival can only succeed if the town centre is understood no longer as retail space but as public space. Some towns let empty shops for a limited period and cheaply to founders, cultural projects or repair workshops, with the result that people come again for other reasons and then do some shopping after all.' },
          { de: 'Gerade darin liegt der eigentliche Gewinn: Eine lebendige Mitte ist einer der wenigen Orte, an denen sich eine Stadtgesellschaft noch zufällig begegnet. Das kann kein Algorithmus ersetzen, so treffsicher er auch Empfehlungen ausspricht.', en: 'That is precisely where the real gain lies: a lively centre is one of the few places where a town’s society still meets by chance. No algorithm can replace that, however accurately it makes recommendations.' },
        ],
      },
    ],
  },
};

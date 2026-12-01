// Goethe-Zertifikat C2 · GDS · Übungstest 2 — a second paper in Goethe's modular
// format (2026-12-01; BACKLOG, *Das Heft* #3), so that a resit of a module is a
// new paper and not the first one remembered.
//
// New: all four reading tasks and the Leserbrief. The same: the oral sheet, which
// is the level's own, and, while Lexi is silent, Hören. That is paper 1's, carried
// unchanged, because no new script can be played or checked on a phone until an
// open German voice exists (VISION, refusal *A closed voice*; BACKLOG).
//
// Every text is written for Lexi; none of Goethe's Modellsatz is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './goethe-c2-01.ts';

const PER = 25 / 20;

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'goethe-c2-02',
  title: 'Goethe-Zertifikat C2 · GDS · Übungstest 2',
  blurb: 'A second C2 paper in the modular format: four new reading tasks, from a commentary on '
    + 'star ratings to calls for grants, and a new Leserbrief. The oral sheet is the level’s own.',

  parts: [
    // ---- Lesen, Teil 1 (1–5) ----------------------------------------------
    {
      id: 'l1',
      subtest: 'reading',
      teil: 1,
      label: 'Lesen, Teil 1',
      skill: 'Interpretierendes Lesen',
      rubric: 'Lesen Sie den folgenden Kommentar. Wählen Sie bei jeder Aufgabe die richtige Lösung '
        + '(a, b, c oder d). Es gibt nur eine richtige Lösung.',
      rubricEn: 'Four options, and most of them borrow the text’s words. Ask of each one: does the '
        + 'author assert this, concede it, report it from someone else, or only hope for it?',
      pointsPerItem: PER,
      kind: 'mc',
      passage: {
        title: 'Fünf Sterne für alle',
        standfirst: 'Über Bewertungen, die nichts mehr unterscheiden, und die Menschen, die von ihnen '
          + 'abhängen. Ein Kommentar.',
        paras: [
          'Wer heute eine Taxifahrt, eine Ferienwohnung oder einen Handwerker bewertet, hat im Grunde nur noch zwei Möglichkeiten: fünf Sterne oder eine Beschwerde. Die Abstufungen dazwischen gibt es auf dem Bildschirm, benutzt werden sie kaum. Wer vier Sterne vergibt, meint es freundlich und richtet doch Schaden an, denn wo fünf der Normalfall sind, gelten vier als Warnung.',
          'Man sollte die Bewertungen deshalb nicht pauschal verdammen. Sie haben Märkte durchschaubar gemacht, auf denen man früher auf die Empfehlungen von Bekannten angewiesen war, und wer einmal in einer Ferienwohnung ohne Heizung gefroren hat, weiß den Hinweis eines Vorgängers zu schätzen. Das Problem ist nicht, dass bewertet wird, sondern was aus dem Bewerten geworden ist.',
          'Denn die Sterne messen längst nicht mehr die Leistung, sondern die Laune des Augenblicks, und sie treffen Menschen, nicht Unternehmen. Eine Fahrerin, deren Durchschnitt unter einen bestimmten Wert fällt, bekommt weniger Aufträge oder gar keine mehr. Die Plattformen verweisen gern darauf, dass niemand gezwungen werde, schlecht zu bewerten. Das ist richtig und geht an der Sache vorbei: Gerade weil jeder weiß, was eine schlechte Note anrichtet, vergibt kaum jemand eine. Die Skala ist nicht an ihrer Strenge gescheitert, sondern an ihrer Wirkung.',
          'Warum halten wir trotzdem daran fest? Ich vermute, weil das System uns eine Rolle anbietet, die wir sonst selten haben: die des Prüfers, der nichts zu verlieren hat. Ein Urteil mit einem Fingertipp, ohne Begründung und ohne Gegenrede, ist bequem, und es fühlt sich an wie Mitbestimmung.',
          'Ein bescheidener Vorschlag wäre, die Durchschnittswerte einzelner Beschäftigter nicht mehr anzuzeigen und nur noch schriftliche Rückmeldungen zu veröffentlichen. Wer etwas zu sagen hat, müsste es dann sagen. Ich mache mir keine Illusionen darüber, wie das aufgenommen würde: als Rückkehr in eine Zeit, in der man den Anbietern ausgeliefert war. Dass heute vor allem die Anbietenden den Kunden ausgeliefert sind, wird dabei selten erwähnt.',
        ],
      },
      questions: [
        {
          n: 1, stem: 'Was meint der Autor mit den „nur noch zwei Möglichkeiten“?',
          options: [
            { k: 'a', text: 'Dass die meisten Plattformen nur zwei Stufen anbieten.' },
            { k: 'b', text: 'Dass die Stufen zwischen den Extremen kaum noch genutzt werden.' },
            { k: 'c', text: 'Dass Kunden heute seltener bewerten als früher.' },
            { k: 'd', text: 'Dass vier Sterne als besonders freundliches Urteil verstanden werden.' },
          ],
        },
        {
          n: 2, stem: 'Wie steht der Autor zu Bewertungen grundsätzlich?',
          options: [
            { k: 'a', text: 'Er lehnt sie ab, weil sie Märkte undurchschaubar machen.' },
            { k: 'b', text: 'Er hält sie nur bei Ferienwohnungen für sinnvoll.' },
            { k: 'c', text: 'Er hält sie für nützlich und sieht das Problem in ihrer heutigen Form.' },
            { k: 'd', text: 'Er hält Empfehlungen von Bekannten für zuverlässiger.' },
          ],
        },
        {
          n: 3, stem: 'Wie beurteilt der Autor den Hinweis der Plattformen, niemand werde zu schlechten Bewertungen gezwungen?',
          options: [
            { k: 'a', text: 'Als zutreffend, aber am eigentlichen Problem vorbei.' },
            { k: 'b', text: 'Als bewusste Irreführung der Öffentlichkeit.' },
            { k: 'c', text: 'Als Beleg dafür, dass die Skala zu streng ist.' },
            { k: 'd', text: 'Als Grund, die Plattformen gesetzlich zu regulieren.' },
          ],
        },
        {
          n: 4, stem: 'Welche Erklärung bietet der Autor dafür an, dass am System festgehalten wird?',
          options: [
            { k: 'a', text: 'Die Plattformen lassen keine Alternative zu.' },
            { k: 'b', text: 'Kunden fürchten sich vor schlechten Leistungen.' },
            { k: 'c', text: 'Bewertungen sind für Unternehmen vorgeschrieben.' },
            { k: 'd', text: 'Das Bewerten verschafft Kunden eine bequeme Machtposition.' },
          ],
        },
        {
          n: 5, stem: 'Wie wird der Vorschlag nach Erwartung des Autors aufgenommen werden?',
          options: [
            { k: 'a', text: 'Als Rückkehr in eine Zeit, in der Kunden den Anbietern ausgeliefert waren.' },
            { k: 'b', text: 'Als wirksamer Schutz der Beschäftigten.' },
            { k: 'c', text: 'Als Angriff auf die Meinungsfreiheit.' },
            { k: 'd', text: 'Als zu bescheiden, um etwas zu ändern.' },
          ],
        },
      ],
      items: [
        { n: 1, answer: 'b', why: '„Die Abstufungen dazwischen gibt es auf dem Bildschirm, benutzt werden sie kaum.“ (a) is the literal reading that sentence rules out, and (d) is how the rater means four stars, not how they count.' },
        { n: 2, answer: 'c', why: '„Man sollte die Bewertungen deshalb nicht pauschal verdammen“, and „Das Problem ist nicht, dass bewertet wird, sondern was aus dem Bewerten geworden ist.“ The holiday flat is an example, which (b) mistakes for a limit.' },
        { n: 3, answer: 'a', why: '„Das ist richtig und geht an der Sache vorbei.“ He grants the point in so many words. (b) is the cynical reading he does not take, and at C2 that is usually where the distractor sits.' },
        { n: 4, answer: 'd', why: '„die des Prüfers, der nichts zu verlieren hat … es fühlt sich an wie Mitbestimmung“, offered as „Ich vermute“: a conjecture, and still the only explanation in the text.' },
        { n: 5, answer: 'a', why: '„als Rückkehr in eine Zeit, in der man den Anbietern ausgeliefert war“. (d) borrows his own word, *bescheiden*, for a judgement he never makes, and (b) is the proposal’s purpose, not its reception.' },
      ],
    },

    // ---- Lesen, Teil 2 (6–10) ---------------------------------------------
    {
      id: 'l2',
      subtest: 'reading',
      teil: 2,
      label: 'Lesen, Teil 2',
      skill: 'Zuordnung von Aussagen zu Textabschnitten',
      rubric: 'Die folgenden Aussagen stammen aus einem Artikel über Nachtzüge. Ordnen Sie jede '
        + 'Aussage dem Abschnitt zu, in dem sie steht. Jeder Abschnitt kommt nur einmal vor; ein '
        + 'Abschnitt bleibt übrig.',
      rubricEn: 'Each statement touches two sections and belongs to one. Ask what the sentence is '
        + '*doing*: giving a cause, proposing a remedy, measuring, or describing people.',
      pointsPerItem: PER,
      kind: 'match',
      once: true,
      options: [
        { k: 'a', text: 'Abschnitt A — Die Rückkehr der Nachtzüge' },
        { k: 'b', text: 'Abschnitt B — Wer heute im Liegewagen reist' },
        { k: 'c', text: 'Abschnitt C — Warum ein Nachtzug so teuer ist' },
        { k: 'd', text: 'Abschnitt D — Der Streit um die Trassen' },
        { k: 'e', text: 'Abschnitt E — Was der Nachtzug fürs Klima bringt' },
        { k: 'f', text: 'Abschnitt F — Wie es weitergehen könnte' },
      ],
      texts: [
        { n: 6, body: 'Manche Fachleute halten kleinere Züge für einen Ausweg, die sich tagsüber auch im Regionalverkehr einsetzen ließen.' },
        { n: 7, body: 'Unter den Fahrgästen sind auffällig viele, die das Fliegen nicht aus Angst meiden, sondern aus Überzeugung.' },
        { n: 8, body: 'Ein großer Teil der Kosten entsteht, weil ein Wagen in einer Nacht nur eine einzige Fahrt schafft und tagsüber stillsteht.' },
        { n: 9, body: 'Gemessen an den gesamten Emissionen des Reiseverkehrs ist die Einsparung bislang gering, so gut jede einzelne Fahrt auch abschneidet.' },
        { n: 10, body: 'Weil Bauarbeiten am Schienennetz meist nachts stattfinden, müssen die Züge oft Umwege fahren oder lange warten.' },
      ],
      items: [
        { n: 6, answer: 'f', why: 'A proposal for what comes next. It answers section C’s problem, carriages idle all day, which is why the two are easy to swap; but it is made where the future is discussed.' },
        { n: 7, answer: 'b', why: 'Who travels, and why: „nicht aus Angst …, sondern aus Überzeugung“.' },
        { n: 8, answer: 'c', why: 'A cause of the price, stated as one: a carriage that makes a single journey a night.' },
        { n: 9, answer: 'e', why: '„Gemessen an den gesamten Emissionen“: a proportion, about the climate effect, conceding that each trip does well.' },
        { n: 10, answer: 'd', why: 'Night-time engineering works competing with night trains for the same track: one side’s complaint in the dispute the heading names.' },
      ],
    },

    // ---- Lesen, Teil 3 (11–15) --------------------------------------------
    {
      id: 'l3',
      subtest: 'reading',
      teil: 3,
      label: 'Lesen, Teil 3',
      skill: 'Textkohärenz über Absätze',
      rubric: 'Lesen Sie die folgende Reportage, aus der Textabschnitte entfernt wurden. Setzen Sie '
        + 'die Abschnitte an der richtigen Stelle wieder ein. Ein Abschnitt passt nicht.',
      rubricEn: 'The join is made at the start of the paragraph *after* each gap: an *Er*, a *Diese '
        + 'Rechnung*, a *Dagegen*, a *selbst*. Find what each one points back to, then find the '
        + 'paragraph that supplies it.',
      pointsPerItem: PER,
      kind: 'cloze',
      mode: 'bank',
      intro: 'Zweihundertvierzig Meter',
      body: 'Die Fähre legt um sechs Uhr zum ersten Mal ab und um einundzwanzig Uhr zum letzten Mal. '
        + 'Dazwischen pendelt sie zweihundertvierzig Meter über den Fluss, hin und zurück, bei '
        + 'Hochwasser ein Stück weiter flussaufwärts, bei Niedrigwasser gar nicht.\n\n[[11]]\n\n'
        + 'Er sagt das ohne Bitterkeit. „Wenn der Fluss nicht will, will ich auch nicht.“ Dreimal '
        + 'stand der Betrieb im vergangenen Sommer deshalb still, einmal für elf Tage.\n\n[[12]]\n\n'
        + 'Diese Rechnung ist es, auf die sich der Gemeinderat beruft. Eine Brücke koste zwar einmal '
        + 'viel Geld, verursache danach aber kaum noch Kosten und stehe auch bei Niedrigwasser zur '
        + 'Verfügung.\n\n[[13]]\n\n'
        + 'Dagegen halten vor allem die Älteren im Dorf. Für sie ist die Fähre kein Verkehrsmittel, '
        + 'sondern ein Ort: Hier trifft man sich, hier erfährt man, wer krank ist und wer geheiratet '
        + 'hat. Auf einer Brücke, sagt eine Frau, die seit sechzig Jahren übersetzt, grüße man sich im '
        + 'Vorbeifahren.\n\n[[14]]\n\n'
        + 'Brandt selbst hält sich aus dem Streit heraus, jedenfalls öffentlich. Wer ihn fragt, bekommt '
        + 'eine Gegenfrage: ob man schon einmal versucht habe, auf einer Brücke ein Gespräch zu '
        + 'führen.\n\n[[15]]\n\n'
        + 'Um einundzwanzig Uhr legt die Fähre zum letzten Mal an. Brandt wirft das Seil über den '
        + 'Poller, schaltet das Licht im Führerhaus aus und geht zu Fuß nach Hause. Er wohnt, wie er '
        + 'sagt, auf der richtigen Seite.',
      bank: [
        { k: 'a', text: '„Bei Niedrigwasser bin ich arbeitslos“, sagt Holger Brandt, der die Fähre seit neunzehn Jahren steuert.' },
        { k: 'b', text: 'Die Antwort gibt er sich dann selbst, und sie ist kürzer als die Frage: Auf einer Brücke sei man immer schon fast drüben.' },
        { k: 'c', text: 'Der Betrieb kostet die Gemeinde jedes Jahr rund hundertachtzigtausend Euro; die Fahrgelder decken davon kaum ein Drittel.' },
        { k: 'd', text: 'Die Fähre wurde 1962 in Dienst gestellt und vor zehn Jahren auf einen elektrischen Antrieb umgerüstet.' },
        { k: 'e', text: 'Inzwischen sammelt eine Bürgerinitiative Unterschriften für den Erhalt der Fähre; im Gemeinderat wird im Frühjahr abgestimmt.' },
        { k: 'f', text: 'Hinzu kommt ein Argument, das im Rathaus gern genannt wird: Mit einer Brücke wäre das Gewerbegebiet am anderen Ufer in fünf Minuten erreichbar, und junge Familien hätten einen Grund mehr zu bleiben.' },
      ],
      items: [
        { n: 11, answer: 'a', why: '„Er sagt das ohne Bitterkeit“ needs a man who has just said something, and (a) is the only paragraph with a speaker and a quotation.' },
        { n: 12, answer: 'c', why: '„Diese Rechnung“ needs figures before it: (c) gives the yearly cost and how little the fares cover.' },
        { n: 13, answer: 'f', why: '*Hinzu kommt* adds to the council’s case, and the next paragraph opens „Dagegen halten vor allem die Älteren“: (f) is the argument they answer.' },
        { n: 14, answer: 'e', why: '„Brandt selbst hält sich aus dem Streit heraus“: *selbst* sets him against people who have taken sides, and (e) supplies them, an initiative collecting signatures and a council about to vote.' },
        { n: 15, answer: 'b', why: '*Die Antwort* needs a question, and the paragraph before ends with his counter-question. (d) is the decoy: a fact about the ferry that nothing before or after it refers to.' },
      ],
    },

    // ---- Lesen, Teil 4 (16–20) --------------------------------------------
    {
      id: 'l4',
      subtest: 'reading',
      teil: 4,
      label: 'Lesen, Teil 4',
      skill: 'Selektives Lesen · formale Texte',
      rubric: 'Sie lesen Ausschreibungen für Stipendien. Welche Ausschreibung (a–e) trifft auf die '
        + 'jeweilige Aussage zu? Jede Ausschreibung kann nur einmal verwendet werden.',
      rubricEn: 'Each statement restates one clause of one call in other words. Two calls mention a '
        + 'publisher and two a place: read for what each one *requires*.',
      pointsPerItem: PER,
      kind: 'ads',
      situations: [
        { n: 16, text: 'Man muss während der Förderung an einem bestimmten Ort wohnen.' },
        { n: 17, text: 'Eine Einzelbewerbung ist nicht möglich.' },
        { n: 18, text: 'Für das geplante Vorhaben muss bereits ein Verlag gewonnen sein.' },
        { n: 19, text: 'Zum Abschluss ist ein Auftritt vor Publikum vorgesehen.' },
        { n: 20, text: 'Wer bisher nur im Eigenverlag veröffentlicht hat, kann sich nicht bewerben.' },
      ],
      ads: [
        {
          k: 'a', head: 'Übersetzungsstipendium Gegenwartsliteratur',
          body: 'Gefördert werden Übersetzungen deutschsprachiger Gegenwartsliteratur in andere Sprachen. Voraussetzung ist ein Verlagsvertrag für das betreffende Werk. Das Stipendium beträgt 1.500 Euro im Monat für bis zu sechs Monate.',
        },
        {
          k: 'b', head: 'Aufenthaltsstipendium Künstlerhaus am See',
          body: 'Wir vergeben drei Wohn- und Arbeitsplätze für jeweils drei Monate. Die Anwesenheit vor Ort während des gesamten Zeitraums ist verpflichtend; Angehörige können leider nicht mit untergebracht werden.',
        },
        {
          k: 'c', head: 'Forschungsstipendium Literaturarchiv',
          body: 'Das Stipendium ermöglicht Nachwuchswissenschaftlerinnen und -wissenschaftlern bis fünf Jahre nach der Promotion die Arbeit mit unseren Beständen. Erwartet wird ein öffentlicher Vortrag zum Abschluss des Stipendiums.',
        },
        {
          k: 'd', head: 'Recherchestipendium Journalismus',
          body: 'Unterstützt werden Recherchen zu Themen, die in der Berichterstattung zu kurz kommen. Bewerbungen sind ausschließlich im Team von mindestens zwei Personen möglich; die Ergebnisse müssen innerhalb eines Jahres erscheinen.',
        },
        {
          k: 'e', head: 'Arbeitsstipendium für Autorinnen und Autoren',
          body: 'Bewerben können sich Autorinnen und Autoren, die mindestens ein Buch in einem Verlag veröffentlicht haben; Selbstverlage werden nicht berücksichtigt. Das Stipendium ist an keinen Aufenthaltsort gebunden.',
        },
      ],
      items: [
        { n: 16, answer: 'b', why: '„Die Anwesenheit vor Ort während des gesamten Zeitraums ist verpflichtend“, in a call that offers *Wohn*- und Arbeitsplätze. (e) says the opposite, „an keinen Aufenthaltsort gebunden“, and that pair is the item.' },
        { n: 17, answer: 'd', why: '„ausschließlich im Team von mindestens zwei Personen“.' },
        { n: 18, answer: 'a', why: '„Voraussetzung ist ein Verlagsvertrag für das betreffende Werk“. (e) asks for a publisher too, but for a book already out, not for the project being funded.' },
        { n: 19, answer: 'c', why: '„Erwartet wird ein öffentlicher Vortrag zum Abschluss“, restated as *ein Auftritt vor Publikum*.' },
        { n: 20, answer: 'e', why: '„Selbstverlage werden nicht berücksichtigt“, restated as *Eigenverlag*.' },
      ],
    },

    ...FIRST.parts.filter((p) => p.subtest === 'listening'),
  ],

  // ---- Schreiben -----------------------------------------------------------
  writing: {
    id: 'c2-w1-2',
    situation: 'Schreiben, Teil 2 — Sie haben in einer überregionalen Zeitung die folgende '
      + 'Artikelserie verfolgt. Schreiben Sie einen ausführlichen Leserbrief an die Redaktion, in '
      + 'dem Sie sich auf die drei genannten Aussagen beziehen und Ihre Meinung dazu äußern. '
      + 'Dauer: 60 Minuten, circa 350 Wörter.',
    situationEn: 'Each statement must be addressed, not necessarily agreed with, and two of them pull '
      + 'against each other. A letter that agrees with all three has not read them closely enough.',
    letter: {
      from: 'Artikelserie · „Wozu noch Fremdsprachen?“ — drei Aussagen aus der Debatte',
      body: [
        '1. „Wenn jedes Telefon übersetzen kann, ist der Fremdsprachenunterricht in seiner heutigen Form eine Investition in die Vergangenheit.“',
        '2. „Eine Sprache lernt man nicht, um Informationen auszutauschen, sondern um zu verstehen, wie andere denken. Das kann einem keine Maschine abnehmen.“',
        '3. „Wer Fremdsprachen zur Pflicht für alle macht, belohnt vor allem jene, die ohnehin mit mehreren Sprachen aufgewachsen sind.“',
      ],
    },
    leitpunkte: [
      { de: 'Beziehen Sie sich auf Aussage 1 und prüfen Sie ihre Voraussetzung.', en: 'Address statement 1 and examine its premise.' },
      { de: 'Beziehen Sie sich auf Aussage 2 und ordnen Sie sie ein.', en: 'Address statement 2 and place it in context.' },
      { de: 'Beziehen Sie sich auf Aussage 3 und wägen Sie ab.', en: 'Address statement 3 and weigh it up.' },
      { de: 'Formulieren Sie eine eigene, begründete Position.', en: 'Formulate a reasoned position of your own.' },
    ],
    minutes: 60,
    models: [
      {
        band: 'B2', label: 'Zu wenig',
        note: 'Addresses all three statements and reaches a view. It would pass B2 and sits well '
          + 'below C2, because it agrees with statements 1 and 2 in turn without noticing that they '
          + 'cannot both be right.',
        lines: [
          { de: 'Sehr geehrte Redaktion, ich habe Ihre Artikelserie über das Sprachenlernen gelesen und möchte meine Meinung dazu sagen.', en: 'Dear Editors, I have read your series of articles on language learning and would like to give my opinion.' },
          { de: 'Die erste Aussage ist teilweise richtig. Übersetzungsprogramme sind heute sehr gut, und viele Menschen benutzen sie im Urlaub oder bei der Arbeit.', en: 'The first statement is partly right. Translation programs are very good today, and many people use them on holiday or at work.' },
          { de: 'Der zweiten Aussage stimme ich auch zu. Wenn man eine Sprache lernt, lernt man auch die Kultur kennen, und das ist wichtig.', en: 'I also agree with the second statement. When you learn a language, you also get to know the culture, and that is important.' },
          { de: 'Die dritte Aussage finde ich ebenfalls richtig. Kinder, die zweisprachig aufwachsen, haben in der Schule Vorteile.', en: 'I find the third statement correct as well. Children who grow up bilingual have advantages at school.' },
          { de: 'Ich denke, man sollte weiterhin Fremdsprachen lernen, aber der Unterricht sollte moderner werden. Mit freundlichen Grüßen', en: 'I think people should go on learning foreign languages, but teaching should become more modern. Yours sincerely' },
        ],
      },
      {
        band: 'C1', label: 'Solide',
        note: 'Structured, connected, and it sees that statements 1 and 2 pull against each other. '
          + 'What keeps it below the top band is that it accepts the series’ split between '
          + 'information and understanding instead of questioning it.',
        lines: [
          { de: 'Sehr geehrte Damen und Herren, Ihre Serie stellt drei Aussagen nebeneinander, die in eine ähnliche Richtung zu weisen scheinen und sich bei genauerem Hinsehen widersprechen. Darauf möchte ich eingehen.', en: 'Dear Sir or Madam, your series places side by side three statements that seem to point in a similar direction and on closer inspection contradict each other. I should like to take that up.' },
          { de: 'Die erste Aussage unterstellt, Fremdsprachenunterricht diene vor allem dem Austausch von Informationen. Für diesen Zweck mag sie zutreffen: Wer im Ausland eine Speisekarte lesen oder nach einer Zugverbindung fragen will, braucht dafür heute tatsächlich kaum noch Schulenglisch. Nur ist das nie das eigentliche Ziel des Unterrichts gewesen.', en: 'The first statement assumes that foreign-language teaching mainly serves the exchange of information. For that purpose it may be right: anyone who wants to read a menu abroad or ask about a train really hardly needs school English for it any more. But that has never been the real aim of the teaching.' },
          { de: 'Genau hier setzt die zweite Aussage an, und ich halte sie im Kern für richtig. Wer eine Sprache lernt, erfährt, dass andere die Welt anders einteilen, etwa wenn eine Sprache für etwas ein eigenes Wort hat, für das die eigene einen ganzen Satz braucht. Diese Erfahrung lässt sich nicht an ein Programm abgeben, weil sie in der Mühe des Lernens selbst liegt.', en: 'This is exactly where the second statement comes in, and at its core I consider it right. Anyone who learns a language discovers that others divide up the world differently, for instance when a language has a word of its own for something for which one’s own needs a whole sentence. That experience cannot be handed to a program, because it lies in the effort of learning itself.' },
          { de: 'Die dritte Aussage nimmt ein reales Problem auf, zieht daraus aber die falsche Konsequenz. Dass mehrsprachig aufgewachsene Kinder im Vorteil sind, spricht nicht gegen eine Pflicht, sondern dafür, den Unterricht so zu gestalten, dass er auch denen etwas bietet, die zu Hause nur eine Sprache hören.', en: 'The third statement takes up a real problem but draws the wrong consequence from it. That children who grew up multilingual are at an advantage speaks not against an obligation but for designing the teaching so that it also offers something to those who hear only one language at home.' },
          { de: 'Meine Position ist daher: Der Unterricht muss sich ändern, aber in Richtung des Verstehens und nicht des bloßen Verständigens. Mit freundlichen Grüßen', en: 'My position is therefore: teaching must change, but towards understanding and not towards mere getting by. Yours sincerely' },
        ],
      },
      {
        band: 'C2', label: 'Ziel',
        note: 'The target. It names the assumption all three statements share and refuses it, grants '
          + 'statement 3 more than the writer would like, and says what would refute the conclusion. '
          + 'It is not longer than the C1 version.',
        lines: [
          { de: 'Sehr geehrte Damen und Herren, die drei Aussagen, die Ihre Serie zusammengetragen hat, teilen eine stillschweigende Annahme: dass sich trennen lasse, was eine Sprache transportiert, und wie sie es tut. Ich halte diese Annahme für falsch, und mit ihr fällt einiges von dem, was die drei Sätze behaupten.', en: 'Dear Sir or Madam, the three statements your series has collected share a tacit assumption: that what a language carries can be separated from how it carries it. I consider this assumption false, and with it falls a good deal of what the three sentences claim.' },
          { de: 'Der erste Satz ist richtig, soweit er reicht. Für die Zugauskunft und die Speisekarte genügt ein Programm, und es wäre unredlich, Schülern etwas anderes zu erzählen. Er unterstellt allerdings, dass in einem Gespräch zuerst eine Information feststeht, die dann nur noch übertragen werden muss. Wer je verhandelt, getröstet oder sich entschuldigt hat, weiß, dass sich die Information oft erst im Wortlaut bildet, und den liefert die Maschine, sie wählt ihn nicht.', en: 'The first sentence is right as far as it goes. For the train enquiry and the menu a program is enough, and it would be dishonest to tell pupils otherwise. It assumes, however, that in a conversation a piece of information is settled first and then merely has to be transferred. Anyone who has ever negotiated, comforted or apologised knows that the information often takes shape only in the wording, and the machine supplies the wording; it does not choose it.' },
          { de: 'Dem zweiten Satz stimme ich zu, aber aus einem Grund, den er selbst nicht nennt. Nicht weil Sprachen Fenster zu fremden Denkweisen wären — diese Metapher hat mehr Kitsch als Erkenntnis hervorgebracht —, sondern weil man beim Lernen die eigene Sprache zum ersten Mal von außen sieht. Was einem keine Maschine abnehmen kann, ist dieser Blick zurück.', en: 'I agree with the second sentence, but for a reason it does not give itself. Not because languages are windows onto other ways of thinking (that metaphor has produced more kitsch than insight) but because in learning one sees one’s own language from outside for the first time. What no machine can take off one’s hands is that look back.' },
          { de: 'Der dritte Satz trifft eine unbequeme Wahrheit, und ich möchte sie nicht kleinreden: Jede Pflicht verteilt Vorteile, und wer mehrsprachig aufgewachsen ist, beginnt mit einem Vorsprung. Daraus folgt aber eher das Gegenteil dessen, was der Satz nahelegt. Wenn nur noch lernt, wer zu Hause ohnehin mehrere Sprachen hört, wird aus dem Vorsprung ein Privileg.', en: 'The third sentence states an uncomfortable truth, and I do not want to play it down: every obligation distributes advantages, and whoever grew up multilingual starts with a lead. But what follows from this is rather the opposite of what the sentence suggests. If only those learn who already hear several languages at home, the lead becomes a privilege.' },
          { de: 'Meine Position lautet daher: Der Unterricht sollte aufhören, mit der Maschine um die Speisekarte zu konkurrieren, und dort ansetzen, wo sie nichts zu bieten hat. Widerlegt wäre ich, wenn sich zeigte, dass Menschen, die nie eine Fremdsprache gelernt haben, ihre eigene ebenso genau gebrauchen wie alle anderen. Ich bezweifle es, aber es ließe sich prüfen. Mit freundlichen Grüßen', en: 'My position is therefore this: teaching should stop competing with the machine over the menu and start where the machine has nothing to offer. I would be refuted if it turned out that people who have never learned a foreign language use their own just as precisely as everyone else. I doubt it, but it could be tested. Yours sincerely' },
        ],
      },
    ],
  },
};

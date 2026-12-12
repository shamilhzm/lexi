// Goethe-Zertifikat C1 · Übungstest 2 — a second paper in Goethe's format
// (2026-12-01; BACKLOG, *Das Heft* #3), so that a retake is a new paper.
//
// New: all three reading tasks, the register letter (Schreiben, Aufgabe 2) and
// the essay. The same: the oral sheet, which is the level's own, and, while Lexi
// is silent, Hören. That is paper 1's, carried unchanged, because no new script
// can be played or checked on a phone until an open German voice exists (VISION,
// refusal *A closed voice*; BACKLOG). The adaptations paper 1's header names
// (a word bank for Lesen Aufgabe 1) hold here too.
//
// Every text is written for Lexi; none of Goethe's Modellsatz is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './goethe-c1-01.ts';

const PER = 25 / 20;    // 20 items carrying 25 points, as in paper 1

const TEXTS = [{ k: 'a', text: 'Text A' }, { k: 'b', text: 'Text B' }, { k: 'c', text: 'Text C' }, { k: 'd', text: 'Text D' }];

const listening = FIRST.parts.filter((p) => p.subtest === 'listening');

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'goethe-c1-02',
  title: 'Goethe-Zertifikat C1 · Übungstest 2',
  blurb: 'A second C1 paper in Goethe’s format: new reading, a new register letter and a new essay, '
    + 'with models at three levels. The oral sheet is the level’s own.',

  parts: [
    // ---- Lesen, Aufgabe 1 (1–8) -------------------------------------------
    {
      id: 'l1',
      subtest: 'reading',
      teil: 1,
      label: 'Lesen, Aufgabe 1',
      skill: 'Rekonstruktion · Syntax und Semantik',
      rubric: 'Ergänzen Sie im folgenden Text die fehlenden Wörter. Wählen Sie für jede Lücke ein '
        + 'Wort aus dem Kasten. Nicht alle Wörter passen; ein Wort kann mehrmals gebraucht werden.',
      rubricEn: 'In the real paper you write the missing word yourself; here you choose it. Read '
        + 'to the end of the clause before you decide: a *zusammen*, a *desto* or a *noch* further '
        + 'on is what settles most of these gaps.',
      pointsPerItem: PER,
      kind: 'cloze',
      mode: 'bank',
      reuse: true,
      intro: 'Der Baum vor der Tür',
      body: 'Wer an einem heißen Augusttag durch eine Innenstadt geht, merkt schnell, wo Bäume stehen '
        + 'und wo nicht. Unter einer ausgewachsenen Linde ist es oft um mehrere Grad kühler als auf dem '
        + 'offenen Platz daneben. Für viele Planerinnen und Planer sind Stadtbäume deshalb längst '
        + '[[1]] Schmuck mehr, sondern Teil der Infrastruktur, so unverzichtbar wie Kanäle oder '
        + 'Leitungen.\n\n'
        + 'Umso erstaunlicher ist, wie schlecht es vielen von ihnen geht. Ein Baum an der Straße lebt '
        + 'im Durchschnitt deutlich kürzer als einer im Wald. Das [[2]] vor allem mit seinem '
        + 'Standort zusammen: Unter dem Asphalt finden die Wurzeln kaum Platz, der Boden ist verdichtet, '
        + 'und im Sommer fehlt Wasser.\n\n'
        + 'Je älter ein Baum ist, [[3]] mehr leistet er für seine Umgebung. Ein junger Baum, der eine '
        + 'alte Buche ersetzen soll, braucht Jahrzehnte, [[4]] dieselbe Kühlung zu bieten. '
        + 'Fachleute halten es deshalb für sinnvoller, bestehende Bäume besser zu pflegen, [[5]] sie '
        + 'bei jeder Baumaßnahme durch junge zu ersetzen.\n\n'
        + 'Einige Städte haben begonnen, die Bewohnerinnen und Bewohner um Hilfe zu bitten. Wer eine '
        + 'Gießpatenschaft übernimmt, verpflichtet sich, einen bestimmten Baum, [[6]] Standort meist '
        + 'in der eigenen Straße liegt, in Trockenzeiten regelmäßig zu wässern. Ob solche Programme '
        + 'langfristig tragen, [[7]] allerdings davon ab, ob die Freiwilligen auch im dritten '
        + 'trockenen Sommer noch dabei sind. Die städtische Pflege können sie [[8]] ersetzen, noch '
        + 'sollten sie das müssen.',
      bank: [
        { k: 'a', text: 'desto' }, { k: 'b', text: 'keine' }, { k: 'c', text: 'hängt' },
        { k: 'd', text: 'als' }, { k: 'e', text: 'liegt' }, { k: 'f', text: 'kein' },
        { k: 'g', text: 'deren' }, { k: 'h', text: 'um' }, { k: 'i', text: 'obwohl' },
        { k: 'j', text: 'weder' }, { k: 'k', text: 'dessen' }, { k: 'l', text: 'wird' },
      ],
      items: [
        { n: 1, answer: 'f', why: '„längst [kein] Schmuck mehr, sondern Teil der Infrastruktur“. The *sondern* needs a negation before it, and a noun without an article is negated with *kein*. *Schmuck* is masculine and the slot is nominative, so not *keine*.' },
        { n: 2, answer: 'c', why: '„Das [hängt] vor allem mit seinem Standort zusammen“: *zusammenhängen mit*, and the particle is waiting at the end of the clause. (e) is the trap: *Das liegt an* is the commoner phrase, but it needs *an*, and *mit … zusammen* is printed.' },
        { n: 3, answer: 'a', why: '*Je* + comparative, then *desto* + comparative. The *Je* is printed, so the second half has only one word that can open it.' },
        { n: 4, answer: 'h', why: '„braucht Jahrzehnte, [um] dieselbe Kühlung zu bieten“: a purpose clause with *zu* + infinitive. (i) would need a finite verb at the end, and *zu bieten* is not one.' },
        { n: 5, answer: 'd', why: '„für sinnvoller …, [als] sie … zu ersetzen“. The comparative *sinnvoller* is waiting for its *als*, and here the second half of the comparison is a whole infinitive clause. (h) makes a grammatical sentence that says the opposite: pflegen *in order to* replace.' },
        { n: 6, answer: 'k', why: '„einen bestimmten Baum, [dessen] Standort …“: the genitive relative pronoun, because the location belongs to the tree. *Baum* is masculine, so *dessen*; *deren* is for feminine and plural owners.' },
        { n: 7, answer: 'c', why: '*hängt … ab*, and the second use of the same word, which the rubric allows. The particle *ab* and *davon* are both printed; only the stem is missing.' },
        { n: 8, answer: 'j', why: '„[weder] ersetzen, noch sollten sie das müssen“. The *noch* opening the second clause is the other half of *weder … noch*.' },
      ],
    },

    // ---- Lesen, Aufgabe 2 (9–14) ------------------------------------------
    {
      id: 'l2',
      subtest: 'reading',
      teil: 2,
      label: 'Lesen, Aufgabe 2',
      skill: 'Detailverstehen über mehrere Texte',
      rubric: 'Lesen Sie die vier Texte. Vier Menschen berichten, wie es ist, in einer anderen Sprache '
        + 'als der eigenen zu leben. In welchem Text (A–D) finden Sie eine Aussage zu den folgenden '
        + 'Punkten? Jeder Text kann mehrmals vorkommen.',
      rubricEn: 'Four texts, six questions, and two texts answer twice. Every person says something '
        + 'near each question; the answer is the one who says the thing asked.',
      pointsPerItem: PER,
      kind: 'mc',
      passage: {
        title: 'Vier Menschen über das Leben in einer zweiten Sprache',
        paras: [
          '[A] Tomasz, Ingenieur, seit zwölf Jahren in Stuttgart: Am Anfang habe ich geglaubt, das Schwierigste sei die Grammatik. Das war ein Irrtum. Die Grammatik hatte ich nach drei Jahren einigermaßen im Griff; was mir bis heute fehlt, ist der Humor. Wenn in einer Besprechung alle lachen, lache ich mit und verstehe die Hälfte. Inzwischen frage ich nach, und erstaunlich oft können mir die Kollegen den Witz selbst nicht erklären. Meine Kinder sprechen besser Deutsch als Polnisch, und darüber denke ich am meisten nach: Ich habe ihnen eine Sprache geschenkt und dabei eine andere genommen.',
          '[B] Leila, Übersetzerin, in Wien aufgewachsen, seit fünf Jahren in Lyon: Ich übersetze beruflich zwischen drei Sprachen, und trotzdem hat mich der Umzug überrascht. Fachlich war ich vorbereitet, auf Telefonate mit Behörden war ich es nicht. Wer am Telefon nicht sofort versteht, wird weiterverbunden, vertröstet oder schlicht abgewimmelt. Ich habe in Lyon zum ersten Mal erlebt, wie es ist, für weniger kompetent gehalten zu werden, als man ist. Das hat meine Arbeit verändert: Formulare und Bescheide übersetze ich heute mit einer Geduld, die ich früher nicht hatte.',
          '[C] Kofi, Arzt, seit zwanzig Jahren in Hamburg: Ich spreche seit zwanzig Jahren jeden Tag Deutsch, im Beruf vermutlich präziser als viele Muttersprachler, weil ich jeden Fachbegriff bewusst gelernt habe. Trotzdem träume ich nicht auf Deutsch, und ich zähle nicht auf Deutsch. Das wird oft als Zeichen gedeutet, dass man nie ganz angekommen sei. Ich halte das für Unsinn. Eine Sprache kann man bewohnen, ohne in ihr geboren zu sein, so wie man eine Wohnung bewohnt, die man nicht selbst gebaut hat. Wer mich nach meinem Akzent fragt, bekommt eine freundliche Antwort. Wer ihn mir abgewöhnen will, nicht.',
          '[D] Ines, Pflegefachkraft, seit zwei Jahren in Leipzig: Ich habe in Portugal ein Jahr lang Deutsch gelernt und war stolz auf mein B2-Zertifikat. Am ersten Tag auf der Station habe ich kaum etwas verstanden: Die Kolleginnen sprachen Sächsisch, die Patienten noch mehr. Ohne eine Kollegin, die mir in den Pausen geduldig erklärt hat, was gemeint war, hätte ich die Probezeit nicht überstanden. Heute bin ich selbst diejenige, die den Neuen hilft. Ich sage ihnen: Das Zertifikat beweist, dass man lernen kann. Was man auf der Station braucht, lernt man erst dort.',
        ],
      },
      questions: [
        { n: 9, stem: 'Wer hat erlebt, wegen der Sprache unterschätzt zu werden?', options: TEXTS },
        { n: 10, stem: 'Wer hat sich darin geirrt, was am schwierigsten sein würde?', options: TEXTS },
        { n: 11, stem: 'Wer hält die eigene Fachsprache für genauer als die vieler Einheimischer?', options: TEXTS },
        { n: 12, stem: 'Wem hat die Unterstützung einer anderen Person über den Anfang hinweggeholfen?', options: TEXTS },
        { n: 13, stem: 'Wer denkt über die Folgen des Lebens im Ausland für die eigenen Kinder nach?', options: TEXTS },
        { n: 14, stem: 'Wer widerspricht der Ansicht, man sei erst angekommen, wenn man in der neuen Sprache träume?', options: TEXTS },
      ],
      items: [
        { n: 9, answer: 'b', why: 'Leila: „für weniger kompetent gehalten zu werden, als man ist“. Kofi’s accent is asked about, but nobody in his text takes him for less than he is.' },
        { n: 10, answer: 'a', why: 'Tomasz: „Am Anfang habe ich geglaubt, das Schwierigste sei die Grammatik. Das war ein Irrtum.“ Ines (D) was wrong about being ready, which is a different mistake: she names no part she expected to be hardest.' },
        { n: 11, answer: 'c', why: 'Kofi: „im Beruf vermutlich präziser als viele Muttersprachler“, because he learned every term on purpose.' },
        { n: 12, answer: 'd', why: 'Ines: „Ohne eine Kollegin, die mir … erklärt hat, … hätte ich die Probezeit nicht überstanden.“ Tomasz’s colleagues appear too, unable to explain their own jokes.' },
        { n: 13, answer: 'a', why: 'Tomasz again: „Ich habe ihnen eine Sprache geschenkt und dabei eine andere genommen.“ Two texts answer twice in this task, and the rubric says a text may.' },
        { n: 14, answer: 'c', why: 'Kofi: „Das wird oft als Zeichen gedeutet, dass man nie ganz angekommen sei. Ich halte das für Unsinn.“ The question paraphrases the view he rejects, not his own words.' },
      ],
    },

    // ---- Lesen, Aufgabe 3 (15–20) -----------------------------------------
    {
      id: 'l3',
      subtest: 'reading',
      teil: 3,
      label: 'Lesen, Aufgabe 3',
      skill: 'Wortschatz und Strukturen',
      rubric: 'Lesen Sie den folgenden Text und wählen Sie bei jeder Lücke das Wort, das am besten '
        + 'passt. Nur eine Lösung ist richtig.',
      rubricEn: 'Four options a gap, all real German. Most gaps are settled by the word printed next '
        + 'to them: a preposition the verb has to take, or a particle at the end of the clause.',
      pointsPerItem: PER,
      kind: 'cloze',
      mode: 'mc',
      body: 'Sehr geehrte Frau Dr. Lindner,\n\n'
        + 'ich nehme [[15]] auf unser Telefonat vom vergangenen Dienstag und sende Ihnen wie '
        + 'besprochen die Unterlagen für die Anerkennung meines Studienabschlusses.\n\n'
        + 'Mein Studium des Bauingenieurwesens habe ich 2019 an der Universität Porto abgeschlossen. '
        + 'Wie Sie mir erläutert haben, kann ein ausländischer Abschluss nur anerkannt werden, wenn er '
        + 'einem deutschen Abschluss [[16]] ist. Ich lege daher neben dem Zeugnis eine Übersicht '
        + 'aller belegten Module bei. Eine beglaubigte Übersetzung [[17]] ich nach, sobald sie '
        + 'mir vorliegt.\n\n'
        + 'Für die Prüfung fällt nach Ihrer Auskunft eine Gebühr an, deren Höhe sich nach dem Aufwand '
        + '[[18]]. Ich bin selbstverständlich bereit, die Kosten zu [[19]].\n\n'
        + 'Damit ich die Bewerbungsfrist für den Masterstudiengang zum Wintersemester [[20]] kann, '
        + 'wäre ich Ihnen für eine zügige Bearbeitung sehr dankbar.\n\n'
        + 'Mit freundlichen Grüßen',
      options: {
        15: [{ k: 'a', text: 'Rücksicht' }, { k: 'b', text: 'Stellung' }, { k: 'c', text: 'Bezug' }, { k: 'd', text: 'Einfluss' }],
        16: [{ k: 'a', text: 'gleichwertig' }, { k: 'b', text: 'gleichgültig' }, { k: 'c', text: 'gleichzeitig' }, { k: 'd', text: 'gleichförmig' }],
        17: [{ k: 'a', text: 'gebe' }, { k: 'b', text: 'lasse' }, { k: 'c', text: 'stelle' }, { k: 'd', text: 'reiche' }],
        18: [{ k: 'a', text: 'stützt' }, { k: 'b', text: 'richtet' }, { k: 'c', text: 'bezieht' }, { k: 'd', text: 'beruft' }],
        19: [{ k: 'a', text: 'übernehmen' }, { k: 'b', text: 'annehmen' }, { k: 'c', text: 'aufnehmen' }, { k: 'd', text: 'einnehmen' }],
        20: [{ k: 'a', text: 'behalten' }, { k: 'b', text: 'erhalten' }, { k: 'c', text: 'enthalten' }, { k: 'd', text: 'einhalten' }],
      },
      items: [
        { n: 15, answer: 'c', why: '*Bezug nehmen auf* is how a letter points back to a conversation. *Stellung nehmen* takes *zu*; *Rücksicht* and *Einfluss* take *auf* too, which is why they are here, and say something absurd about a phone call.' },
        { n: 16, answer: 'a', why: '*gleichwertig* is the word the recognition procedure itself uses. *gleichgültig* with a dative means that something does not matter to someone, so the sentence would say the degree is indifferent to a German one.' },
        { n: 17, answer: 'd', why: '*nachreichen*, to hand in a document later. The particle *nach* is printed at the end of the clause; *nachgeben*, *nachlassen* and *nachstellen* are real verbs with nothing to do with documents.' },
        { n: 18, answer: 'b', why: '*sich richten nach*, to depend on. The other three are reflexive too, and each wants another preposition: *sich stützen auf*, *sich beziehen auf*, *sich berufen auf*.' },
        { n: 19, answer: 'a', why: '*die Kosten übernehmen*, to bear the costs. The other three *-nehmen* verbs make nothing of *Kosten*.' },
        { n: 20, answer: 'd', why: '*eine Frist einhalten*, to meet a deadline. *behalten*, *erhalten* and *enthalten* differ from it by one prefix and in everything else.' },
      ],
    },

    ...listening,

    // ---- Schreiben, Aufgabe 2 (41–50) — objectively scored ----------------
    {
      id: 's2',
      subtest: 'language',
      teil: 2,
      label: 'Schreiben, Aufgabe 2',
      skill: 'Registerwechsel',
      rubric: 'Ein Kollege hat Ihnen eine formlose Notiz hinterlassen. Übertragen Sie sie in einen '
        + 'formellen Brief an das Tagungshotel. Wählen Sie für jede Lücke das passende Wort aus dem '
        + 'Kasten. Jedes Wort kann nur einmal verwendet werden; nicht alle Wörter passen.',
      rubricEn: 'Five points, ten gaps, each the formal counterpart of something the note says '
        + 'casually. The four words left over are traps, each built to look right in one gap.',
      pointsPerItem: 0.5,
      kind: 'cloze',
      mode: 'bank',
      intro: 'Die Notiz: „Hi, kannst du dem Hotel wegen der Tagung im Mai schreiben? Wir hatten 20 '
        + 'Zimmer, jetzt haben sechs Leute abgesagt, also kommen nur 14. Die sechs Zimmer zu viel '
        + 'sollen sie rausnehmen, bis 30 Tage vorher kostet das ja nichts. Und frag, ob wir den großen '
        + 'Saal trotzdem behalten. Wenn ein kleinerer Raum für die besser ist, auch okay. Danke dir!“',
      body: 'Sehr geehrte Damen und Herren,\n\n'
        + 'ich wende mich [[41]] unserer Reservierung vom 12. Januar (Buchungsnummer 4471) für '
        + 'die Fachtagung vom 14. bis 16. Mai an Sie.\n\n'
        + 'Ursprünglich hatten wir zwanzig Einzelzimmer gebucht. Aufgrund kurzfristiger [[42]] wird '
        + 'sich die Zahl der Teilnehmenden jedoch [[43]] vierzehn verringern. Wir möchten daher '
        + 'sechs der Zimmer [[44]].\n\n'
        + 'Laut Ihren Buchungsbedingungen ist eine Stornierung bis dreißig Tage vor Anreise [[45]]. '
        + 'Da diese Frist erst am 14. April abläuft, gehen wir davon aus, dass uns für die sechs '
        + 'Zimmer keine Kosten [[46]].\n\n'
        + 'Darüber hinaus bitten wir um eine kurze [[47]], ob der große Saal trotz der geringeren '
        + 'Teilnehmerzahl weiterhin für uns [[48]] bleibt. [[49]] ein kleinerer Raum für Sie '
        + 'günstiger sein, wären wir auch für ein entsprechendes Angebot offen.\n\n'
        + 'Für Ihre Rückmeldung [[50]] wir uns im Voraus.\n\n'
        + 'Mit freundlichen Grüßen',
      bank: [
        { k: 'a', text: 'Mitteilung' }, { k: 'b', text: 'umsonst' }, { k: 'c', text: 'bezüglich' },
        { k: 'd', text: 'entstehen' }, { k: 'e', text: 'Sollte' }, { k: 'f', text: 'auf' },
        { k: 'g', text: 'danken' }, { k: 'h', text: 'stornieren' }, { k: 'i', text: 'reserviert' },
        { k: 'j', text: 'Absagen' }, { k: 'k', text: 'Wenn' }, { k: 'l', text: 'kostenfrei' },
        { k: 'm', text: 'bedanken' }, { k: 'n', text: 'um' },
      ],
      items: [
        { n: 41, answer: 'c', why: '„wegen der Tagung“ → „bezüglich unserer Reservierung“. *unserer* is genitive, and *bezüglich* is the formal preposition that takes it.' },
        { n: 42, answer: 'j', why: '„sechs Leute abgesagt“ → „aufgrund kurzfristiger Absagen“: the verb of the note becomes a noun, which is most of what a change of register is.' },
        { n: 43, answer: 'f', why: '*sich verringern auf* names where the number ends up, and the note says 14 are coming. (n) is the trap: *um vierzehn* would take 14 away and leave six.' },
        { n: 44, answer: 'h', why: '„rausnehmen“ → „stornieren“, the word for cancelling a booking.' },
        { n: 45, answer: 'l', why: '„kostet das ja nichts“ → „kostenfrei“. (b) *umsonst* means free only in speech, and in writing it reads as *in vain*.' },
        { n: 46, answer: 'd', why: '*jemandem entstehen Kosten*: costs arise for someone, and *uns* is printed in the dative.' },
        { n: 47, answer: 'a', why: '„frag, ob …“ → „bitten wir um eine kurze Mitteilung, ob …“. A request in the first person plural replaces the instruction.' },
        { n: 48, answer: 'i', why: '„ob wir den großen Saal behalten“ → „ob der Saal für uns reserviert bleibt“. The letter turns *we keep it* into *it stays booked for us*.' },
        { n: 49, answer: 'e', why: '„Wenn ein kleinerer Raum … besser ist“ → „Sollte ein kleinerer Raum … günstiger sein“. The verb-first *Sollte* is the formal conditional. (k) *Wenn* would need a finite verb at the end, and *sein* is an infinitive.' },
        { n: 50, answer: 'm', why: '„Danke dir!“ → „bedanken wir uns im Voraus“. (g) is the trap: *danken* is not reflexive, and *uns* is printed.' },
      ],
    },
  ],

  // ---- Schreiben, Aufgabe 1 ------------------------------------------------
  writing: {
    id: 'c1-w1-2',
    situation: 'Schreiben, Aufgabe 1 — In einer überregionalen Zeitung ist der folgende Kommentar '
      + 'erschienen. Sie schreiben eine Zuschrift an die Redaktion. Dauer: 65 Minuten. Schreiben Sie '
      + 'circa 250 Wörter und gehen Sie auf alle vier Leitpunkte ein.',
    situationEn: 'A letter to the editor answers this commentary, not the topic in general. The first '
      + 'Leitpunkt is there so that the other three have something to push against, and C1 marks how '
      + 'each paragraph takes up the last.',
    letter: {
      from: 'Kommentar · „Der freie Freitag“',
      body: [
        'Seit einige Unternehmen die Viertagewoche erproben, wird über sie gestritten, als ginge es um eine Glaubensfrage. Die einen sehen in ihr das Ende der Leistungsgesellschaft, die anderen die Lösung für Erschöpfung und Fachkräftemangel zugleich.',
        'Die ersten Ergebnisse sind tatsächlich ermutigend: Wo die Arbeit neu organisiert wurde, ist die Produktivität kaum gesunken, und die Zahl der Krankheitstage ging zurück. Allerdings stammen diese Zahlen fast ausschließlich aus Büros.',
        'In der Pflege, im Handwerk oder im Einzelhandel lässt sich ein freier Freitag nicht durch effizientere Besprechungen ausgleichen. Wer die Viertagewoche zur Norm erklären will, sollte deshalb zuerst sagen, wer am Freitag die Patienten versorgt.',
      ],
    },
    leitpunkte: [
      { de: 'Fassen Sie die Position des Kommentars kurz zusammen.', en: 'Summarise the commentary’s position briefly.' },
      { de: 'Beschreiben Sie, wie in Ihrem Heimatland über Arbeitszeit diskutiert wird.', en: 'Describe how working hours are discussed in your home country.' },
      { de: 'Nennen Sie Gründe, warum der Wunsch nach kürzerer Arbeitszeit zunimmt.', en: 'Give reasons why the wish for shorter working hours is growing.' },
      { de: 'Nehmen Sie Stellung: Für wen wäre eine Viertagewoche ein Gewinn, für wen nicht?', en: 'Take a position: for whom would a four-day week be a gain, and for whom not?' },
    ],
    minutes: 65,
    models: [
      {
        band: 'B2', label: 'Zu wenig',
        note: 'All four points, in order, each in its own paragraph. At B2 that is a good text. At C1 '
          + 'it fails on connection: the paragraphs could be shuffled and nothing would be lost.',
        lines: [
          { de: 'Der Kommentar sagt, dass die Viertagewoche gute Ergebnisse hat, aber nur in Büros. Der Autor fragt, wer in anderen Berufen am Freitag arbeitet.', en: 'The commentary says that the four-day week has good results, but only in offices. The author asks who works on Fridays in other jobs.' },
          { de: 'In meinem Heimatland arbeiten die meisten Menschen fünf Tage pro Woche. Über die Viertagewoche wird manchmal in den Medien gesprochen, aber nur wenige Firmen haben sie eingeführt.', en: 'In my home country most people work five days a week. The four-day week is sometimes talked about in the media, but only a few firms have introduced it.' },
          { de: 'Viele Menschen wollen weniger arbeiten, weil sie gestresst sind. Außerdem möchten sie mehr Zeit für die Familie und für Hobbys haben.', en: 'Many people want to work less because they are stressed. They would also like more time for their family and their hobbies.' },
          { de: 'Ich denke, die Viertagewoche ist gut für Büroangestellte. Für Pflegekräfte und Verkäufer ist sie schwierig. Man muss für jeden Beruf eine eigene Lösung finden.', en: 'I think the four-day week is good for office workers. For care workers and shop assistants it is difficult. A separate solution has to be found for each occupation.' },
        ],
      },
      {
        band: 'C1', label: 'Ziel',
        note: 'The target. The home-country paragraph is used as evidence for the commentary’s '
          + 'limit, the reasons explain why the wish grows anyway, and the position follows from '
          + 'both instead of being announced.',
        lines: [
          { de: 'Der Kommentar nimmt den Streit um die Viertagewoche zum Anlass für eine unbequeme Frage: Die bisherigen Erfolge seien zwar beachtlich, beruhten aber fast ausschließlich auf Erfahrungen aus Büros und ließen sich nicht ohne Weiteres auf Berufe übertragen, in denen die Arbeit an die Anwesenheit gebunden ist.', en: 'The commentary takes the dispute over the four-day week as the occasion for an uncomfortable question: the successes so far are considerable, it says, but rest almost entirely on experience from offices and cannot simply be transferred to occupations in which the work is tied to being present.' },
          { de: 'Diese Einschränkung trifft auch auf mein Heimatland zu. Dort haben vor allem Softwarefirmen und Agenturen die Viertagewoche eingeführt, und sie werben damit um Fachkräfte. In den Krankenhäusern wird dagegen eher darüber diskutiert, wie sich offene Schichten überhaupt besetzen lassen; von weniger Arbeitstagen ist dort kaum die Rede.', en: 'This limitation applies to my home country too. There it is mainly software firms and agencies that have introduced the four-day week, and they use it to compete for skilled staff. In the hospitals, by contrast, the discussion is rather about how open shifts can be filled at all; fewer working days are hardly mentioned there.' },
          { de: 'Dass der Wunsch nach kürzerer Arbeitszeit dennoch wächst, hat meines Erachtens weniger mit Bequemlichkeit zu tun als mit einer veränderten Rechnung. Wenn in vielen Familien beide Partner berufstätig sind und zugleich Kinder oder Angehörige versorgen, wird freie Zeit zu einem knappen Gut, das man nicht mehr nebenbei nach Feierabend aufbringt.', en: 'That the wish for shorter working hours is growing nonetheless has, in my view, less to do with comfort than with a changed calculation. When in many families both partners work and at the same time care for children or relatives, free time becomes a scarce commodity that can no longer be found on the side after work.' },
          { de: 'Ein Gewinn wäre die Viertagewoche daher vor allem für diejenigen, deren Arbeit sich verdichten lässt. Für alle anderen droht sie, die Kluft zwischen Büro und Schichtdienst zu vertiefen, solange nicht zugleich über Personal und Bezahlung gesprochen wird. Eine allgemeine Norm halte ich deshalb für verfrüht; sinnvoller wären Modelle für einzelne Branchen, die dieselbe Entlastung auf verschiedenen Wegen erreichen.', en: 'The four-day week would therefore be a gain above all for those whose work can be compressed. For everyone else it threatens to deepen the gap between office and shift work, as long as staffing and pay are not discussed at the same time. I therefore consider a general norm premature; models for individual sectors, reaching the same relief by different routes, would make more sense.' },
        ],
      },
      {
        band: 'C2', label: 'Stark',
        note: 'Beyond what C1 asks for. It accepts the commentary’s evidence and disputes its '
          + 'conclusion, and still covers all four points, which is the harder trick.',
        lines: [
          { de: 'Der Kommentar hält der Debatte zu Recht vor, dass sie mit Zahlen aus Büros geführt wird; er zieht daraus aber den falschen Schluss. Dass sich ein Modell nicht auf alle Berufe übertragen lässt, spricht nicht gegen das Modell, sondern gegen die Erwartung, Arbeitszeit müsse überall gleich geregelt sein.', en: 'The commentary rightly reproaches the debate for being conducted with figures from offices; but it draws the wrong conclusion. That a model cannot be transferred to every occupation does not speak against the model but against the expectation that working time must be regulated the same way everywhere.' },
          { de: 'In meinem Heimatland ist das längst Alltag, ohne dass es so genannt würde: Wer im Krankenhaus Nachtdienste leistet, arbeitet nach anderen Regeln als die Kollegin in der Verwaltung, und niemand verlangt, dass sich beides angleicht.', en: 'In my home country this has long been everyday reality without being called that: anyone who works night shifts in a hospital works by different rules from a colleague in administration, and nobody demands that the two be brought into line.' },
          { de: 'Der wachsende Wunsch nach weniger Arbeit ist deshalb weniger ein Symptom nachlassender Leistungsbereitschaft als eine Antwort darauf, dass die Arbeit selbst dichter geworden ist. Wer heute acht Stunden lang ununterbrochen erreichbar ist, leistet in dieser Zeit oft mehr, als früher in neun Stunden verlangt wurde, und er weiß das.', en: 'The growing wish to work less is therefore less a symptom of a declining will to perform than an answer to the fact that work itself has become denser. Anyone who is reachable without a break for eight hours today often achieves more in that time than used to be asked in nine, and knows it.' },
          { de: 'Die eigentliche Frage ist also nicht, wem die Viertagewoche nützt, sondern wer die Entlastung bezahlt, die sie anderswo nicht bringt. Solange darauf keine Antwort gefunden ist, wird jede Reform der Arbeitszeit vor allem denen zugutekommen, die ohnehin über ihre Zeit verfügen.', en: 'The real question, then, is not who benefits from the four-day week but who pays for the relief it does not bring elsewhere. Until that is answered, every reform of working hours will benefit above all those who already have control over their time.' },
        ],
      },
    ],
  },

  remedy: {
    ...FIRST.remedy,
    language: 'Schreiben Aufgabe 2 is five points for fifteen minutes and the best-value part of the '
      + 'paper: every gap is a fixed formula (*bezüglich*, *Sollte … sein*, *bedanken wir uns im '
      + 'Voraus*), and the leftover words are each the informal twin of one that fits.',
  },
};

// Goethe-Zertifikat A2 · Übungstest 2 — a second paper in the same format
// (2026-12-01; BACKLOG, *Das Heft* #3), so that a retake is a new paper.
//
// New: all twenty reading items and the writing task. The same: the oral sheet,
// which is the level's own, and, while Lexi is silent, Hören. That is paper 1's,
// carried unchanged, because no new script can be played or checked on a phone
// until an open German voice exists (VISION, refusal *A closed voice*; BACKLOG).
//
// Every text is written for Lexi; none of Goethe's Modellsatz is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './goethe-a2-01.ts';

const PER = 25 / 20;   // 20 items carrying 25 points, as in paper 1

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'goethe-a2-02',
  title: 'Goethe-Zertifikat A2 · Übungstest 2',
  blurb: 'A second A2 paper in Goethe’s format: a new newspaper piece, directory, email and job '
    + 'adverts, and an email to a teacher. The oral sheet is the level’s own.',

  parts: [
    // ---- Lesen, Teil 1 (1–5) ---------------------------------------------
    {
      id: 'l1',
      kind: 'mc',
      subtest: 'reading',
      teil: 1,
      label: 'Lesen, Teil 1',
      skill: 'Zeitungstext',
      rubric: 'Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die '
        + 'richtige Lösung a, b oder c.',
      rubricEn: 'One short newspaper piece, five questions in the order of the text. The wrong '
        + 'options use the text’s own nouns (the grandmother, the neighbour, the books) for the '
        + 'wrong question.',
      pointsPerItem: PER,
      passage: {
        title: 'Ein Schrank voller Bücher',
        paras: [
          'Seit dem Frühling steht auf dem Marktplatz ein alter Kühlschrank. Kalt ist er nicht mehr, '
          + 'denn er ist voller Bücher. Jeder darf ein Buch herausnehmen und mitnehmen. Wer möchte, '
          + 'stellt dafür ein anderes Buch hinein.',
          'Die Idee hatte Jonas Berger (17), ein Schüler des Goethe-Gymnasiums. „Bei meiner Oma lagen '
          + 'so viele Bücher im Keller", erzählt er, „und wegwerfen wollte sie keins." Den Kühlschrank '
          + 'hat ihm ein Nachbar geschenkt, die Farbe haben seine Mitschüler bezahlt.',
          'Nicht alle waren am Anfang begeistert. Einige Geschäftsleute hatten Angst, dass der Schrank '
          + 'schnell kaputtgeht. Aber bis jetzt ist nichts passiert. Jeden Morgen schaut ein Rentner '
          + 'nach, ob alles in Ordnung ist.',
          'Besonders beliebt sind Kinderbücher und Krimis. Kochbücher bleiben dagegen oft lange im '
          + 'Schrank. Im Herbst möchte Jonas einen zweiten Schrank aufstellen, diesmal vor dem Bahnhof.',
        ],
      },
      questions: [
        { n: 1, stem: 'Was ist das Besondere an dem Kühlschrank?', options: [
          { k: 'a', text: 'Man bekommt dort kalte Getränke.' },
          { k: 'b', text: 'Man kann dort Bücher tauschen.' },
          { k: 'c', text: 'Man kann ihn kaufen.' }] },
        { n: 2, stem: 'Woher hat Jonas den Kühlschrank?', options: [
          { k: 'a', text: 'Von seiner Oma.' },
          { k: 'b', text: 'Von einem Nachbarn.' },
          { k: 'c', text: 'Von seiner Schule.' }] },
        { n: 3, stem: 'Was dachten einige Geschäftsleute am Anfang?', options: [
          { k: 'a', text: 'Der Schrank ist bald kaputt.' },
          { k: 'b', text: 'Niemand bringt Bücher.' },
          { k: 'c', text: 'Der Schrank ist zu teuer.' }] },
        { n: 4, stem: 'Welche Bücher nehmen die Leute nicht so gern mit?', options: [
          { k: 'a', text: 'Krimis.' }, { k: 'b', text: 'Kinderbücher.' }, { k: 'c', text: 'Kochbücher.' }] },
        { n: 5, stem: 'Was plant Jonas?', options: [
          { k: 'a', text: 'Einen zweiten Schrank am Bahnhof.' },
          { k: 'b', text: 'Die Bücher zu verkaufen.' },
          { k: 'c', text: 'Einen neuen Kühlschrank zu kaufen.' }] },
      ],
      items: [
        { n: 1, answer: 'b', why: 'You take a book out and, if you like, put another in: a swap. „Kalt ist er nicht mehr" rules out (a).' },
        { n: 2, answer: 'b', why: '„Den Kühlschrank hat ihm ein Nachbar geschenkt." His grandmother is where the **books** came from.' },
        { n: 3, answer: 'a', why: '„…hatten Angst, dass der Schrank schnell kaputtgeht."' },
        { n: 4, answer: 'c', why: '„Kochbücher bleiben dagegen oft lange im Schrank": a book nobody takes stays where it is.' },
        { n: 5, answer: 'a', why: 'A second cupboard „vor dem Bahnhof" in the autumn. Nothing is sold or bought.' },
      ],
    },

    // ---- Lesen, Teil 2 (6–10) --------------------------------------------
    {
      id: 'l2',
      kind: 'mc',
      subtest: 'reading',
      teil: 2,
      label: 'Lesen, Teil 2',
      skill: 'Informationstafel',
      rubric: 'Sie lesen die Informationstafel in einem Gesundheitszentrum. Lesen Sie die Aufgaben '
        + '6 bis 10 und den Text. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.',
      rubricEn: 'A directory and five errands. Name the place you need first (a dentist, a '
        + 'pharmacy), then find it; *anderer Stock* is right twice here.',
      pointsPerItem: PER,
      passage: {
        title: 'Gesundheitszentrum am Park',
        paras: [
          '4. Stock — Dr. Lindner, Augenärztin · Dr. Haas, Hautarzt',
          '3. Stock — Zahnarztpraxis Dr. Kim',
          '2. Stock — Kinderarztpraxis Dr. Okafor · Hebammen',
          '1. Stock — Physiotherapie · Massage',
          'Erdgeschoss — Apotheke · Anmeldung · Café',
          'Untergeschoss — Parkplätze · Fahrradkeller',
        ],
      },
      questions: [
        { n: 6, stem: 'Ihr Zahn tut seit gestern weh.',
          options: [{ k: 'a', text: '3. Stock' }, { k: 'b', text: '2. Stock' }, { k: 'c', text: 'anderer Stock' }] },
        { n: 7, stem: 'Sie sehen schlecht und möchten Ihre Augen untersuchen lassen.',
          options: [{ k: 'a', text: '1. Stock' }, { k: 'b', text: '3. Stock' }, { k: 'c', text: 'anderer Stock' }] },
        { n: 8, stem: 'Ihre Tochter ist drei Jahre alt und hat Fieber.',
          options: [{ k: 'a', text: '2. Stock' }, { k: 'b', text: 'Erdgeschoss' }, { k: 'c', text: 'anderer Stock' }] },
        { n: 9, stem: 'Sie kommen mit dem Fahrrad und möchten es abstellen.',
          options: [{ k: 'a', text: 'Erdgeschoss' }, { k: 'b', text: '1. Stock' }, { k: 'c', text: 'anderer Stock' }] },
        { n: 10, stem: 'Ihre Ärztin hat Ihnen ein Medikament aufgeschrieben.',
          options: [{ k: 'a', text: '4. Stock' }, { k: 'b', text: 'Erdgeschoss' }, { k: 'c', text: 'anderer Stock' }] },
      ],
      items: [
        { n: 6, answer: 'a', why: 'The dentist, Zahnarztpraxis Dr. Kim, is on the 3rd floor.' },
        { n: 7, answer: 'c', why: 'An *Augenärztin* checks eyes, and she is on the **4th** floor, which is not offered.' },
        { n: 8, answer: 'a', why: 'A child with a fever goes to the *Kinderarzt*, 2nd floor.' },
        { n: 9, answer: 'c', why: 'The *Fahrradkeller* is in the **Untergeschoss**. The Erdgeschoss is the trap, the floor you walk in on.' },
        { n: 10, answer: 'b', why: 'A prescription is collected at the *Apotheke* in the Erdgeschoss. The 4th floor holds doctors, who write it.' },
      ],
    },

    // ---- Lesen, Teil 3 (11–15) -------------------------------------------
    {
      id: 'l3',
      kind: 'mc',
      subtest: 'reading',
      teil: 3,
      label: 'Lesen, Teil 3',
      skill: 'E-Mail',
      rubric: 'Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung '
        + 'a, b oder c.',
      rubricEn: 'A personal email. Each right answer says one sentence of it in other words; each '
        + 'wrong one borrows a word from a different sentence.',
      pointsPerItem: PER,
      passage: {
        title: 'Hallo Paul,',
        paras: [
          'endlich habe ich Zeit, dir zu schreiben! Seit dem 1. März arbeite ich in einem Hotel in '
          + 'Hamburg, an der Rezeption. Die Arbeit gefällt mir sehr, weil ich jeden Tag Gäste aus '
          + 'vielen Ländern kennenlerne. Mein Englisch wird auch immer besser.',
          'Nicht so schön sind die Arbeitszeiten. Ich arbeite oft am Wochenende und manchmal auch '
          + 'nachts. Dafür habe ich unter der Woche zwei Tage frei, und dann ist die Stadt nicht so voll.',
          'Eine Wohnung habe ich noch nicht gefunden. Im Moment wohne ich bei meiner Kollegin Ines. '
          + 'Sie hat ein Zimmer frei, aber nur bis Ende Mai, denn dann kommt ihr Bruder nach Hamburg.',
          'Hast du Lust, mich im Juni zu besuchen? Dann zeige ich dir den Hafen. Wenn ich bis dahin '
          + 'eine Wohnung habe, kannst du bei mir schlafen. Sonst suchen wir dir ein günstiges Zimmer '
          + 'in meinem Hotel!',
          'Liebe Grüße, Elif',
        ],
      },
      questions: [
        { n: 11, stem: 'Elif gefällt ihre Arbeit, weil', options: [
          { k: 'a', text: 'sie dort viel Geld verdient.' },
          { k: 'b', text: 'sie Menschen aus vielen Ländern trifft.' },
          { k: 'c', text: 'sie nur am Wochenende arbeitet.' }] },
        { n: 12, stem: 'Über die Arbeitszeiten schreibt Elif:', options: [
          { k: 'a', text: 'Sie arbeitet nie nachts.' },
          { k: 'b', text: 'Sie hat in der Woche zwei Tage frei.' },
          { k: 'c', text: 'Sie hat am Wochenende immer frei.' }] },
        { n: 13, stem: 'Wo wohnt Elif im Moment?', options: [
          { k: 'a', text: 'Im Hotel.' },
          { k: 'b', text: 'In einer eigenen Wohnung.' },
          { k: 'c', text: 'Bei einer Kollegin.' }] },
        { n: 14, stem: 'Warum kann Elif nur bis Ende Mai dort wohnen?', options: [
          { k: 'a', text: 'Weil dann der Bruder von Ines kommt.' },
          { k: 'b', text: 'Weil Ines umziehen möchte.' },
          { k: 'c', text: 'Weil das Zimmer zu teuer ist.' }] },
        { n: 15, stem: 'Was möchte Elif?', options: [
          { k: 'a', text: 'dass Paul sie im Juni besucht.' },
          { k: 'b', text: 'dass Paul ihr eine Wohnung sucht.' },
          { k: 'c', text: 'dass Paul in ihrem Hotel arbeitet.' }] },
      ],
      items: [
        { n: 11, answer: 'b', why: '„…weil ich jeden Tag Gäste aus vielen Ländern kennenlerne." Money is never mentioned.' },
        { n: 12, answer: 'b', why: '„Dafür habe ich unter der Woche zwei Tage frei." She works weekends and sometimes nights, so (a) and (c) are both untrue.' },
        { n: 13, answer: 'c', why: '„Im Moment wohne ich bei meiner Kollegin Ines." The hotel is where she works, and where Paul might sleep.' },
        { n: 14, answer: 'a', why: '„…denn dann kommt ihr Bruder nach Hamburg." *Denn* gives the reason.' },
        { n: 15, answer: 'a', why: '„Hast du Lust, mich im Juni zu besuchen?" The hotel room is a fallback for his visit, not a job.' },
      ],
    },

    // ---- Lesen, Teil 4 (16–20) -------------------------------------------
    {
      id: 'l4',
      kind: 'ads',
      subtest: 'reading',
      teil: 4,
      label: 'Lesen, Teil 4',
      skill: 'Anzeigen',
      rubric: 'Fünf Personen suchen eine Arbeit. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen '
        + 'a bis f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung. '
        + 'Markieren Sie dann x. Sie können jede Anzeige nur einmal verwenden.',
      rubricEn: 'Five people, six job adverts, and one person nothing fits. Two adverts are near '
        + 'misses: right job, wrong hours or wrong place.',
      pointsPerItem: PER,
      situations: [
        { n: 16, text: 'Maria (20) studiert und sucht einen Job am Abend, zwei- oder dreimal pro Woche.' },
        { n: 17, text: 'Herr Weber hat einen Führerschein und möchte als Fahrer arbeiten, aber nicht in der Nacht.' },
        { n: 18, text: 'Frau Li spricht Chinesisch und Deutsch und sucht eine Stelle im Büro.' },
        { n: 19, text: 'Tobias (16) möchte in den Sommerferien Geld verdienen.' },
        { n: 20, text: 'Frau Koch hat zwei kleine Kinder und möchte von zu Hause aus arbeiten.' },
      ],
      ads: [
        { k: 'a', head: 'Restaurant am Fluss', body: 'Wir suchen Aushilfen für den Service. Dienstag, Donnerstag und Freitag ab 18 Uhr. Gern auch Studierende.' },
        { k: 'b', head: 'Taxi-Zentrale Nord', body: 'Fahrerinnen und Fahrer für die Nachtschicht gesucht (22–6 Uhr). Führerschein seit mindestens drei Jahren.' },
        { k: 'c', head: 'Lieferdienst Frisch', body: 'Wir suchen Fahrer/innen mit Führerschein Klasse B. Arbeitszeit 7–15 Uhr, Montag bis Freitag.' },
        { k: 'd', head: 'Import-Firma Huang', body: 'Bürokraft mit sehr guten Chinesisch- und Deutschkenntnissen gesucht. Teilzeit oder Vollzeit.' },
        { k: 'e', head: 'Ferienjob im Freibad', body: 'Für Juli und August suchen wir Schülerinnen und Schüler ab 15 Jahren für Kasse und Kiosk.' },
        { k: 'f', head: 'Callcenter Sonnenschein', body: 'Mitarbeiter/innen für unseren Telefonservice gesucht. Arbeitsplatz: unser Büro in der Innenstadt.' },
      ],
      items: [
        { n: 16, answer: 'a', why: 'Three evenings a week, and students are welcome.' },
        { n: 17, answer: 'c', why: 'A driving job from 7 to 15 Uhr. The taxi firm (b) wants drivers **for the night**, which is exactly what he rules out.' },
        { n: 18, answer: 'd', why: 'An office job that asks for Chinese and German.' },
        { n: 19, answer: 'e', why: 'July and August are the summer holidays, and „ab 15 Jahren" includes him.' },
        { n: 20, answer: 'x', why: 'Nothing is from home. The call centre (f) is the near miss, and it says where you work: „unser Büro in der Innenstadt".' },
      ],
    },

    ...FIRST.parts.filter((p) => p.subtest === 'listening'),
  ],

  // ---- Schreiben ---------------------------------------------------------
  writing: {
    id: 'a2-schreiben-2',
    minutes: 30,
    situation: 'Schreiben Teil 2. Sie können am Montag nicht zum Deutschkurs kommen. Schreiben Sie '
      + 'Ihrer Kursleiterin, Frau Berger, eine E-Mail.',
    situationEn: 'About 30–40 words plus greeting and sign-off, to someone you call *Sie*. The three '
      + 'points come in the order given, and the order is marked. Practise Teil 1, the 20–30 word '
      + 'SMS, on paper.',
    letter: {
      from: 'An: Frau Berger, Kursleiterin',
      body: [
        'Schreiben Sie eine E-Mail an Ihre Kursleiterin.',
        'Schreiben Sie etwas zu allen drei Punkten und achten Sie auf die Reihenfolge.',
        'Vergessen Sie die Anrede und den Gruß nicht.',
      ],
    },
    leitpunkte: [
      { de: 'Entschuldigen Sie sich.', en: 'Apologise.' },
      { de: 'Schreiben Sie, warum Sie nicht kommen können.', en: 'Say why you can’t come.' },
      { de: 'Fragen Sie nach den Hausaufgaben.', en: 'Ask about the homework.' },
      { de: 'Anrede und Gruß', en: 'Greeting and sign-off' },
    ],
    models: [
      {
        band: 'A2', label: 'Sicher',
        note: 'One sentence a point, in the task’s order. That is a pass at A2.',
        lines: [
          { de: 'Liebe Frau Berger,', en: 'Dear Mrs Berger,' },
          { de: 'es tut mir leid, aber ich kann am Montag nicht zum Kurs kommen.', en: 'I’m sorry, but I can’t come to the course on Monday.' },
          { de: 'Ich habe einen Termin beim Arzt.', en: 'I have a doctor’s appointment.' },
          { de: 'Welche Hausaufgaben haben wir?', en: 'What is the homework?' },
          { de: 'Viele Grüße', en: 'Best wishes' },
          { de: 'Amir Karimi', en: 'Amir Karimi' },
        ],
      },
      {
        band: 'B1', label: 'Ziel',
        note: 'A *weil* clause carries the reason, and *könnten Sie* makes the question polite.',
        lines: [
          { de: 'Liebe Frau Berger,', en: 'Dear Mrs Berger,' },
          { de: 'leider kann ich am Montag nicht am Unterricht teilnehmen. Das tut mir sehr leid.', en: 'Unfortunately I can’t attend the lesson on Monday. I’m very sorry.' },
          { de: 'Mein Sohn ist krank, und ich muss zu Hause bleiben, weil niemand anders auf ihn aufpassen kann.', en: 'My son is ill, and I have to stay at home because nobody else can look after him.' },
          { de: 'Könnten Sie mir bitte schreiben, welche Hausaufgaben wir für Mittwoch machen sollen?', en: 'Could you please let me know what homework we should do for Wednesday?' },
          { de: 'Vielen Dank und viele Grüße', en: 'Many thanks and best wishes' },
          { de: 'Amir Karimi', en: 'Amir Karimi' },
        ],
      },
      {
        band: 'B2', label: 'Stark',
        note: 'Past what A2 asks, to show the ladder: *sich entschuldigen für*, a relative clause, and '
          + 'a request in Konjunktiv II with a plan attached.',
        lines: [
          { de: 'Liebe Frau Berger,', en: 'Dear Mrs Berger,' },
          { de: 'ich muss mich leider für Montag entschuldigen: Ich werde nicht am Kurs teilnehmen können.', en: 'I am afraid I must send my apologies for Monday: I won’t be able to attend the course.' },
          { de: 'Mein Arbeitgeber schickt mich kurzfristig zu einer Schulung nach Frankfurt, die sich nicht verschieben lässt.', en: 'My employer is sending me at short notice to a training course in Frankfurt, which cannot be moved.' },
          { de: 'Wären Sie so freundlich, mir die Hausaufgaben per E-Mail zu schicken? Dann arbeite ich den Stoff bis Mittwoch nach.', en: 'Would you be so kind as to email me the homework? Then I will catch up on the material by Wednesday.' },
          { de: 'Herzliche Grüße', en: 'Kind regards' },
          { de: 'Amir Karimi', en: 'Amir Karimi' },
        ],
      },
    ],
  },
};

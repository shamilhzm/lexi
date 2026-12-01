// Goethe-Zertifikat A1 · Übungstest 2 — a second paper in the same format
// (2026-12-01; BACKLOG, *Das Heft* #3), so that a retake is a new paper and not the
// first one remembered.
//
// New: all fifteen reading items and the writing task, which this time is the
// informal register (a friend, *du*) where the first paper's was formal. The same:
// the oral sheet, which is the level's own, and, while Lexi is silent, Hören. That
// is paper 1's, carried unchanged, because nothing can play a new script, and nobody
// can check one on a phone, until an open German voice exists (VISION, refusal
// *A closed voice*). New Hören scripts are the first job when one does (BACKLOG).
//
// Every text is written for Lexi. Goethe's own Modellsatz is copyrighted and none
// of it is reproduced.
import type { ExamPaper } from '../../lib/exam.ts';
import { PAPER as FIRST } from './goethe-a1-01.ts';

/** 15 items carrying 25 points, as in paper 1. */
const PER = 25 / 15;

export const PAPER: ExamPaper = {
  ...FIRST,
  id: 'goethe-a1-02',
  title: 'Goethe-Zertifikat A1 · Start Deutsch 1 · Übungstest 2',
  blurb: 'A second A1 paper in Goethe’s format: new emails, adverts and notices, and a message '
    + 'to a friend in place of the letter to a school. The oral sheet is the level’s own.',

  parts: [
    ...FIRST.parts.filter((p) => p.subtest === 'listening'),

    // ---- Lesen, Teil 1 (16–20) -------------------------------------------
    {
      id: 'l1',
      kind: 'tf',
      subtest: 'reading',
      teil: 1,
      label: 'Lesen, Teil 1',
      skill: 'Kurze Texte',
      rubric: 'Lesen Sie die beiden Texte und die Aufgaben 16 bis 20. Kreuzen Sie an: Richtig oder Falsch.',
      rubricEn: 'An email from a friend and a letter from a doctor’s surgery. Two of the five '
        + 'statements need a small sum, not a matching word.',
      pointsPerItem: PER,
      intro: '',
      texts: [
        { label: 'Text 1', body: 'Hallo Mia,\n\nam Sonntag fahre ich mit meiner Schwester in den Zoo. Kommst du mit? '
          + 'Wir treffen uns um zehn Uhr am Bahnhof. Eine Karte kostet 18 Euro, aber mein Bruder kann nicht '
          + 'mitkommen, und seine Karte ist jetzt für dich. Essen müssen wir nicht mitnehmen: Im Zoo gibt es '
          + 'ein Restaurant.\n\nViele Grüße\nTom' },
        { label: 'Text 2', body: 'Sehr geehrter Herr Novak,\n\nIhr Termin bei Frau Dr. Brandt ist am Mittwoch, '
          + 'dem 14. Mai, um 15.30 Uhr. Bitte kommen Sie zehn Minuten früher und bringen Sie Ihre '
          + 'Versichertenkarte mit. Können Sie nicht kommen? Dann rufen Sie uns bitte bis Dienstag an.\n\n'
          + 'Mit freundlichen Grüßen\nIhre Praxis Dr. Brandt' },
      ],
      statements: [
        { n: 16, text: 'Tom fährt am Sonntag allein in den Zoo.' },
        { n: 17, text: 'Mia muss für die Karte nichts bezahlen.' },
        { n: 18, text: 'Mia soll etwas zu essen mitbringen.' },
        { n: 19, text: 'Herr Novak soll um 15.20 Uhr in der Praxis sein.' },
        { n: 20, text: 'Herr Novak kann den Termin noch am Mittwoch absagen.' },
      ],
      items: [
        { n: 16, answer: 'f', why: '„…mit meiner Schwester". *Allein* is the word to check against the text.' },
        { n: 17, answer: 'r', why: 'The brother’s ticket is hers: „seine Karte ist jetzt für dich". The 18 euros is what a ticket costs, not what Mia pays.' },
        { n: 18, answer: 'f', why: '„Essen müssen wir nicht mitnehmen", because there is a restaurant in the zoo.' },
        { n: 19, answer: 'r', why: 'Ten minutes before 15.30 is 15.20. The text never prints that time, so this item is a sum.' },
        { n: 20, answer: 'f', why: 'He has to call **by Tuesday** („bis Dienstag"). On Wednesday it is too late.' },
      ],
    },

    // ---- Lesen, Teil 2 (21–25) -------------------------------------------
    {
      id: 'l2',
      kind: 'mc',
      subtest: 'reading',
      teil: 2,
      label: 'Lesen, Teil 2',
      skill: 'Anzeigen',
      rubric: 'Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Kreuzen Sie an: a oder b.',
      rubricEn: 'A situation and two adverts. Both adverts are always about the right thing; one '
        + 'detail (a day, an age, a price) rules one of them out.',
      pointsPerItem: PER,
      questions: [
        { n: 21, stem: 'Sie möchten am Samstagabend mit Freunden essen gehen.',
          stimulus: [
            { label: 'a', body: 'Kantine im Rathaus — gutes Mittagessen für 6,50 €. Montag bis Freitag 11.30–14.00 Uhr.' },
            { label: 'b', body: 'Restaurant „Da Mario" — Pizza und Pasta. Dienstag bis Sonntag 12–23 Uhr, Montag Ruhetag.' },
          ],
          options: [{ k: 'a', text: 'Anzeige a' }, { k: 'b', text: 'Anzeige b' }] },
        { n: 22, stem: 'Sie suchen eine Arbeit am Wochenende.',
          stimulus: [
            { label: 'a', body: 'Bäckerei Sommer sucht Verkäufer/in für Samstag und Sonntag, 6–12 Uhr.' },
            { label: 'b', body: 'Büro in der Stadtmitte sucht Sekretär/in, Montag bis Freitag, 40 Stunden.' },
          ],
          options: [{ k: 'a', text: 'Anzeige a' }, { k: 'b', text: 'Anzeige b' }] },
        { n: 23, stem: 'Sie ziehen um und brauchen für einen Tag ein großes Auto.',
          stimulus: [
            { label: 'a', body: 'Fahrschule Meier — Führerschein in sechs Wochen. Neue Kurse jeden Montag.' },
            { label: 'b', body: 'Autovermietung Blitz — Kleinbusse ab 49 € pro Tag. Auch am Wochenende.' },
          ],
          options: [{ k: 'a', text: 'Anzeige a' }, { k: 'b', text: 'Anzeige b' }] },
        { n: 24, stem: 'Ihr Sohn ist acht Jahre alt und möchte Fußball spielen.',
          stimulus: [
            { label: 'a', body: 'FC Grün-Weiß: Training für Kinder von 6 bis 10 Jahren, mittwochs um 16 Uhr.' },
            { label: 'b', body: 'Fußball für Erwachsene ab 18 Jahren — Training freitags um 19 Uhr. Neue Spieler willkommen!' },
          ],
          options: [{ k: 'a', text: 'Anzeige a' }, { k: 'b', text: 'Anzeige b' }] },
        { n: 25, stem: 'Sie möchten Deutsch sprechen, aber Sie haben nicht viel Geld.',
          stimulus: [
            { label: 'a', body: 'Deutschkurs am Abend in kleinen Gruppen — 250 € im Monat.' },
            { label: 'b', body: 'Deutsch-Café in der Stadtbibliothek — jeden Donnerstag um 18 Uhr. Der Eintritt ist frei.' },
          ],
          options: [{ k: 'a', text: 'Anzeige a' }, { k: 'b', text: 'Anzeige b' }] },
      ],
      items: [
        { n: 21, answer: 'b', why: '„Da Mario" is open on Saturday until 23.00. The canteen is a lunch place and closes at the weekend.' },
        { n: 22, answer: 'a', why: 'Saturday and Sunday. The office job is Monday to Friday.' },
        { n: 23, answer: 'b', why: 'A minibus for a day. The driving school teaches you to drive; it lends you nothing.' },
        { n: 24, answer: 'a', why: '6 to 10 years, and he is eight. The other team starts at 18.' },
        { n: 25, answer: 'b', why: '„Der Eintritt ist frei." The course costs 250 euros a month.' },
      ],
    },

    // ---- Lesen, Teil 3 (26–30) -------------------------------------------
    {
      id: 'l3',
      kind: 'tf',
      subtest: 'reading',
      teil: 3,
      label: 'Lesen, Teil 3',
      skill: 'Schilder und Aushänge',
      rubric: 'Lesen Sie die Texte und die Aufgaben 26 bis 30. Kreuzen Sie an: Richtig oder Falsch.',
      rubricEn: 'Five notices. Each turns on one small word: *keine*, *nur*, *unter*, *heute*, '
        + '*neue*. Find it before you answer.',
      pointsPerItem: PER,
      intro: '',
      texts: [
        { label: 'An der Arztpraxis', body: 'Sprechstunde:\nMo, Di, Do, Fr 8–12 und 15–18 Uhr\nMi 8–12 Uhr\nMittwochnachmittag keine Sprechstunde' },
        { label: 'Im Supermarkt', body: 'Kasse 3:\nNur Kartenzahlung.\nKein Bargeld.' },
        { label: 'Am Kino', body: 'Kinder unter 6 Jahren: Eintritt frei.\nKinder von 6 bis 14 Jahren: 5 €.' },
        { label: 'Am Bahnhof', body: 'Achtung! Der Zug nach Hamburg fährt heute nicht von Gleis 5,\nsondern von Gleis 7.' },
        { label: 'An der Tür', body: 'Sprachschule Linde: Wir sind umgezogen!\nUnsere neue Adresse: Bergstraße 12, 2. Stock.' },
      ],
      statements: [
        { n: 26, text: 'Sie können am Mittwoch um 16 Uhr zum Arzt gehen.' },
        { n: 27, text: 'An Kasse 3 können Sie nicht bar bezahlen.' },
        { n: 28, text: 'Ihr Sohn ist vier Jahre alt. Er muss im Kino nichts bezahlen.' },
        { n: 29, text: 'Der Zug nach Hamburg fährt heute von Gleis 5.' },
        { n: 30, text: 'Die Sprachschule ist jetzt in der Bergstraße.' },
      ],
      items: [
        { n: 26, answer: 'f', why: 'Wednesday has only the morning hours: „Mittwochnachmittag keine Sprechstunde".' },
        { n: 27, answer: 'r', why: '„Nur Kartenzahlung. Kein Bargeld." *Bar bezahlen* means paying in cash.' },
        { n: 28, answer: 'r', why: 'Under six goes in free, and he is four.' },
        { n: 29, answer: 'f', why: '„…nicht von Gleis 5, sondern von Gleis 7." Platform 5 is in the notice only to be crossed out.' },
        { n: 30, answer: 'r', why: '„Wir sind umgezogen", and the new address is in the Bergstraße.' },
      ],
    },
  ],

  // ---- Schreiben ---------------------------------------------------------
  writing: {
    id: 'a1-schreiben-2',
    minutes: 20,
    situation: 'Schreiben Teil 2. Ihre Freundin Julia hat Sie am Samstag zum Essen eingeladen. '
      + 'Sie können nicht kommen. Schreiben Sie Julia eine Nachricht.',
    situationEn: 'About 30 words to a friend, so *du*, *Liebe Julia* and *Viele Grüße*: the informal '
      + 'pair of formulas, where the first paper asked for the formal one. Goethe’s Schreiben also has '
      + 'a Teil 1 form; practise that on paper.',
    letter: {
      from: 'Julia · eine Nachricht an Sie',
      body: [
        'Sie schreiben Julia eine kurze Nachricht.',
        'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter).',
        'Vergessen Sie die Anrede und den Gruß nicht.',
      ],
    },
    leitpunkte: [
      { de: 'Danken Sie für die Einladung.', en: 'Thank her for the invitation.' },
      { de: 'Warum können Sie nicht kommen?', en: 'Why can’t you come?' },
      { de: 'Schlagen Sie einen anderen Tag vor.', en: 'Suggest another day.' },
      { de: 'Anrede und Gruß', en: 'Greeting and sign-off' },
    ],
    models: [
      {
        band: 'A1', label: 'Sicher',
        note: 'One short sentence a point and the two informal formulas. At A1 this is a full pass.',
        lines: [
          { de: 'Liebe Julia,', en: 'Dear Julia,' },
          { de: 'vielen Dank für die Einladung!', en: 'Thank you very much for the invitation!' },
          { de: 'Am Samstag kann ich leider nicht kommen. Meine Mutter hat Geburtstag.', en: 'Unfortunately I can’t come on Saturday. It is my mother’s birthday.' },
          { de: 'Hast du am Sonntag Zeit?', en: 'Are you free on Sunday?' },
          { de: 'Viele Grüße', en: 'Best wishes' },
          { de: 'Amir', en: 'Amir' },
        ],
      },
      {
        band: 'A2', label: 'Ziel',
        note: 'The same three points, joined up: *denn* for the reason, and an offer after the suggestion.',
        lines: [
          { de: 'Liebe Julia,', en: 'Dear Julia,' },
          { de: 'vielen Dank für deine Einladung, ich habe mich sehr gefreut!', en: 'Thank you so much for your invitation, I was really pleased!' },
          { de: 'Leider kann ich am Samstag nicht kommen, denn ich besuche meine Eltern in Köln.', en: 'Unfortunately I can’t come on Saturday, because I am visiting my parents in Cologne.' },
          { de: 'Wollen wir nächsten Freitag zusammen kochen? Ich bringe den Nachtisch mit.', en: 'Shall we cook together next Friday? I’ll bring dessert.' },
          { de: 'Liebe Grüße', en: 'Love,' },
          { de: 'Amir', en: 'Amir' },
        ],
      },
      {
        band: 'B1', label: 'Stark',
        note: 'Past what A1 asks, to show where the ladder goes: a *dass* clause, a polite *hättest du*, '
          + 'and a plan instead of a question.',
        lines: [
          { de: 'Liebe Julia,', en: 'Dear Julia,' },
          { de: 'herzlichen Dank für die Einladung, darüber habe ich mich wirklich gefreut.', en: 'Many thanks for the invitation, I was really pleased about it.' },
          { de: 'Leider muss ich absagen: Meine Eltern feiern am Samstag ihren Hochzeitstag, und ich habe ihnen schon lange versprochen, dass ich komme.', en: 'Unfortunately I have to say no: my parents are celebrating their wedding anniversary on Saturday, and I promised them long ago that I would come.' },
          { de: 'Hättest du stattdessen nächsten Freitag Zeit? Dann koche ich für uns beide.', en: 'Would you be free next Friday instead? Then I’ll cook for the two of us.' },
          { de: 'Liebe Grüße', en: 'Love,' },
          { de: 'Amir', en: 'Amir' },
        ],
      },
    ],
  },
};

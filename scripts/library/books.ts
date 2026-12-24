// The shelf: which public-domain texts Lexi carries, and how to find the text inside
// each source file (2026-12-25; VISION, *The reading room returns as a library*).
//
// Two tests decide what may stand here, and both are the Legal & Licensing seat's:
//   1. the author died in 1955 or earlier, so the work is in the public domain in the EU
//      (life plus seventy years);
//   2. it was printed before 1931, so it is in the public domain in the United States.
// `library.test.ts` holds every row to both.
//
// The files are plain-text transcriptions from Project Gutenberg, named by their ebook
// number. Fetch them into scripts/library/data/ (git-ignored) with fetch.ts.

export interface Book {
  id: string;
  /** Project Gutenberg's ebook number. */
  pg: number;
  title: string;
  en: string;
  author: string;
  /** The author's (or the last surviving co-author's) year of death. */
  died: number;
  /** First printed. */
  year: number;
  kind: 'Märchen' | 'Erzählung' | 'Novelle' | 'Roman' | 'Kinderbuch' | 'Essay' | 'Sachbuch';
  /** Why somebody would read it: one line, in English. */
  why: string;
  /** The first line of the text itself. Everything before it is title pages. */
  start: RegExp;
  /** The first line after the text (transcriber's notes, adverts). */
  end?: RegExp;
  /** A line that is a heading. */
  heading?: RegExp;
  /** Take the headings from the book's own table of contents (*Title   12*). */
  toc?: boolean;
  /** Keep only these headed sections, in this order. `a=b` finds a and prints b, for
   *  a heading the printer set in the wrong spelling. */
  pick?: string[];
}

const ROMAN = /^(?:[IVX]+\.?|[A-ZÄÖÜ][A-ZÄÖÜß ’'.,-]{3,60})$/;

export const BOOKS: Book[] = [
  { id: 'maerchen', pg: 77905, title: 'Grimms Märchen', en: 'Grimms’ fairy tales, ten of them', author: 'Jacob und Wilhelm Grimm', died: 1863, year: 1857,
    kind: 'Märchen', why: 'You know how they end, so you can afford not to know every word. The best place to meet the Präteritum.',
    start: /^Marienkind$/, heading: /^[A-ZÄÖÜ][^.»«!?:,]{2,48}$/,
    pick: ['Frau Holle', 'Die Bremer Stadtmusikanten', 'Rotkäppchen', 'Der Wolf und die sieben jungen Geisslein=Der Wolf und die sieben jungen Geißlein', 'Rumpelstilzchen', 'Hänsel und Gretel', 'Aschenputtel', 'Dornröschen', 'Sneewittchen', 'Der Froschkönig oder der eiserne Heinrich'] },
  { id: 'heidi', pg: 7500, title: 'Heidi', en: 'Heidi’s years of wandering and learning', author: 'Johanna Spyri', died: 1901, year: 1880,
    kind: 'Kinderbuch', why: 'A long book in plain sentences, so the words come round again and again.',
    start: /^Zum Alm-Öhi hinauf$/, heading: /^(?:Zum Alm-Öhi hinauf|Beim Großvater|Auf der Weide|Bei der Großmutter|Es kommt ein Besuch|Ein neues Kapitel|Fräulein Rottenmeier hat|Im Hause Sesemann|Der Hausherr hört|Eine Großmama|Heidi nimmt auf|Am Sommerabend die|Am Sonntag, wenn)/ },
  { id: 'regentrude', pg: 8923, title: 'Die Regentrude', en: 'The Rain Maiden', author: 'Theodor Storm', died: 1888, year: 1863,
    kind: 'Märchen', why: 'A drought, a sleeping rain spirit and a bet between two farmers.',
    start: /^Einen so heißen Sommer/, end: /^\W*Ende dieses Projekt/ },
  { id: 'gott', pg: 38402, title: 'Geschichten vom lieben Gott', en: 'Stories of God', author: 'Rainer Maria Rilke', died: 1926, year: 1900,
    kind: 'Erzählung', why: 'Thirteen short stories told to neighbours, for children to overhear.',
    start: /^DAS MÄRCHEN VON DEN HÄNDEN GOTTES$/, end: /^INHALT$/, heading: ROMAN },
  { id: 'betrachtung', pg: 23532, title: 'Betrachtung', en: 'Meditation: eighteen pieces, some a paragraph long', author: 'Franz Kafka', died: 1924, year: 1912,
    kind: 'Erzählung', why: 'Kafka a page at a time. Finish one in five minutes and think about it all day.',
    start: /^Kinder auf der Landstraße$/, end: /^(?:DRUCK|Druck|Anmerkungen)/, toc: true },
  { id: 'landarzt', pg: 21989, title: 'Ein Landarzt', en: 'A Country Doctor, with “Before the Law”', author: 'Franz Kafka', died: 1924, year: 1919,
    kind: 'Erzählung', why: 'Fourteen stories, among them Vor dem Gesetz, the most argued-over page in German.',
    start: /^Der neue Advokat\.$/, end: /^GEDRUCKT BEI$/, toc: true },
  { id: 'hungerkuenstler', pg: 30655, title: 'Ein Hungerkünstler', en: 'A Hunger Artist', author: 'Franz Kafka', died: 1924, year: 1922,
    kind: 'Erzählung', why: 'A man fasts for a living, and the public loses interest.',
    start: /^In den letzten Jahrzehnten ist/ },
  { id: 'urteil', pg: 21593, title: 'Das Urteil', en: 'The Judgement', author: 'Franz Kafka', died: 1924, year: 1913,
    kind: 'Erzählung', why: 'Written in one night. A letter to a friend, a father, a verdict.',
    start: /^Es war an einem Sonntagvormittag/, end: /^Von demselben Verfasser/ },
  { id: 'verwandlung', pg: 22367, title: 'Die Verwandlung', en: 'The Metamorphosis', author: 'Franz Kafka', died: 1924, year: 1915,
    kind: 'Erzählung', why: 'It opens with the best-known first sentence in German. Short main clauses, strange events.',
    start: /^I\.$/, heading: /^[IVX]+\.$/ },
  { id: 'prozess', pg: 69327, title: 'Der Prozess', en: 'The Trial', author: 'Franz Kafka', died: 1924, year: 1925,
    kind: 'Roman', why: 'Office German turned into a nightmare. The vocabulary of courts, forms and corridors.',
    start: /^ERSTES KAPITEL$/, end: /^NACHWORT$/, heading: /^(?:[A-ZÄÖÜ]+ KAPITEL|[A-ZÄÖÜ][A-ZÄÖÜß ·.,-]{4,})$/ },
  { id: 'immensee', pg: 6651, title: 'Immensee', en: 'Immensee', author: 'Theodor Storm', died: 1888, year: 1849,
    kind: 'Novelle', why: 'An old man remembers. Short, and quietly sad.',
    start: /^An einem Spätherbstnachmittage ging/, heading: ROMAN },
  { id: 'geheimnis', pg: 24173, title: 'Brennendes Geheimnis', en: 'Burning Secret', author: 'Stefan Zweig', died: 1942, year: 1911,
    kind: 'Novelle', why: 'A boy, his mother, a stranger at a hotel. Zweig’s sentences pull you along.',
    start: /^Der Partner$/, end: /^Druck von/, heading: /^(?:Der Partner|Schnelle Freundschaft|Terzett|Angriff|Die Elefanten|Geplänkel|Brennendes Geheimnis|Schweigen|Die Lügner|Spuren im Mondlicht|Der Überfall|Gewitter|Erste Einsicht|Verwirrende Finsternis|Der letzte Traum)$/ },
  { id: 'psychoanalyse', pg: 29097, title: 'Eine Schwierigkeit der Psychoanalyse', en: 'A difficulty in psychoanalysis', author: 'Sigmund Freud', died: 1939, year: 1917,
    kind: 'Essay', why: 'Copernicus, Darwin, Freud: three blows to human vanity, argued in clear academic prose.',
    start: /^Ich will gleich zum Eingang sagen/ },
  { id: 'relativitaet', pg: 77850, title: 'Über die Relativitätstheorie', en: 'On relativity, for everyone: the first ten sections', author: 'Albert Einstein', died: 1955, year: 1917,
    kind: 'Sachbuch', why: 'Einstein explains trains, lightning and clocks to readers without the mathematics. A model of scientific German.',
    start: /^\s*§ 1\. Physikalischer Inhalt/, end: /^\s*§ 11\. Die Lorentz-Transformation/, heading: /^\s*§ \d+\. / },
  { id: 'schimmelreiter', pg: 74008, title: 'Der Schimmelreiter', en: 'The Rider on the White Horse', author: 'Theodor Storm', died: 1888, year: 1888,
    kind: 'Novelle', why: 'Dykes, storms and superstition on the North Sea coast.',
    start: /^Was ich zu berichten beabsichtige/ },
  { id: 'tonio', pg: 23313, title: 'Tonio Kröger', en: 'Tonio Kröger', author: 'Thomas Mann', died: 1955, year: 1903,
    kind: 'Novelle', why: 'An artist who envies ordinary people. Start here before The Magic Mountain.',
    start: /^I$/, heading: /^[IVX]+$/ },
  { id: 'effi', pg: 5323, title: 'Effi Briest', en: 'Effi Briest', author: 'Theodor Fontane', died: 1898, year: 1895,
    kind: 'Roman', why: 'The great German novel of marriage, told mostly in conversation.',
    start: /^Erstes Kapitel$/, heading: /^[A-ZÄÖÜ][a-zäöüß]+ Kapitel$/ },
  { id: 'venedig', pg: 12108, title: 'Der Tod in Venedig', en: 'Death in Venice', author: 'Thomas Mann', died: 1955, year: 1912,
    kind: 'Novelle', why: 'The longest sentences on this shelf, and the most exact.',
    start: /^Erstes Kapitel$/, heading: /^[A-ZÄÖÜ][a-zäöüß]+ Kapitel$/ },
];

/** Headings the printer set in capitals, as they would be written. A learner reads the
 *  capital of a noun as information, and *DER ALTE* throws it away. By hand, because
 *  which words take one is the thing the capitals hid. */
export const HEADS: Record<string, string> = {
  'DAS MÄRCHEN VON DEN HÄNDEN GOTTES': 'Das Märchen von den Händen Gottes',
  'DER FREMDE MANN': 'Der fremde Mann',
  'WARUM DER LIEBE GOTT WILL, DASS ES ARME LEUTE GIBT': 'Warum der liebe Gott will, dass es arme Leute gibt',
  'WIE DER VERRAT NACH RUSSLAND KAM': 'Wie der Verrat nach Russland kam',
  'WIE DER ALTE TIMOFEI SINGEND STARB': 'Wie der alte Timofei singend starb',
  'DAS LIED VON DER GERECHTIGKEIT': 'Das Lied von der Gerechtigkeit',
  'EINE SZENE AUS DEM GHETTO VON VENEDIG': 'Eine Szene aus dem Ghetto von Venedig',
  'VON EINEM, DER DIE STEINE BELAUSCHT': 'Von einem, der die Steine belauscht',
  'WIE DER FINGERHUT DAZU KAM, DER LIEBE GOTT ZU SEIN': 'Wie der Fingerhut dazu kam, der liebe Gott zu sein',
  'EIN MÄRCHEN VOM TOD UND EINE FREMDE NACHSCHRIFT DAZU': 'Ein Märchen vom Tod und eine fremde Nachschrift dazu',
  'EIN VEREIN AUS EINEM DRINGENDEN BEDÜRFNIS HERAUS': 'Ein Verein aus einem dringenden Bedürfnis heraus',
  'DER BETTLER UND DAS STOLZE FRÄULEIN': 'Der Bettler und das stolze Fräulein',
  'EINE GESCHICHTE, DEM DUNKEL ERZÄHLT': 'Eine Geschichte, dem Dunkel erzählt',
  'DIE KINDER': 'Die Kinder',
  'IM WALDE': 'Im Walde',
  'DA STAND DAS KIND AM WEGE': 'Da stand das Kind am Wege',
  'DAHEIM': 'Daheim',
  'EIN BRIEF': 'Ein Brief',
  'IMMENSEE': 'Immensee',
  'MEINE MUTTER HAT’S GEWOLLT': 'Meine Mutter hat’s gewollt',
  'ELISABETH': 'Elisabeth',
  'DER ALTE': 'Der Alte',
  'ERSTES KAPITEL · VERHAFTUNG · GESPRÄCH MIT FRAU GRUBACH · DANN FRÄULEIN BÜRSTNER': 'Erstes Kapitel. Verhaftung. Gespräch mit Frau Grubach. Dann Fräulein Bürstner',
  'ZWEITES KAPITEL · ERSTE UNTERSUCHUNG': 'Zweites Kapitel. Erste Untersuchung',
  'DRITTES KAPITEL · IM LEEREN SITZUNGSSAAL · DER STUDENT · DIE KANZLEIEN': 'Drittes Kapitel. Im leeren Sitzungssaal. Der Student. Die Kanzleien',
  'VIERTES KAPITEL · DIE FREUNDIN DES FRÄULEIN BÜRSTNER': 'Viertes Kapitel. Die Freundin des Fräulein Bürstner',
  'FÜNFTES KAPITEL · DER PRÜGLER': 'Fünftes Kapitel. Der Prügler',
  'SECHSTES KAPITEL · DER ONKEL · LENI': 'Sechstes Kapitel. Der Onkel. Leni',
  'SIEBENTES KAPITEL · ADVOKAT · FABRIKANT · MALER': 'Siebentes Kapitel. Advokat. Fabrikant. Maler',
  'ACHTES KAPITEL · KAUFMANN BLOCK · KÜNDIGUNG DES ADVOKATEN': 'Achtes Kapitel. Kaufmann Block. Kündigung des Advokaten',
  'NEUNTES KAPITEL · IM DOM': 'Neuntes Kapitel. Im Dom',
  'ZEHNTES KAPITEL': 'Zehntes Kapitel',
};

// The course: A1 → C2, every card the corpus teaches, in units and lessons.
// See docs/COURSE.md for the reasoning; this file is the plan as data.
//
// ## What a unit is
//
// A **situation** (Beim Arzt, Besprechung und Protokoll), thematic rather than
// semantic, because the words of one situation help each other and a set of
// near-synonyms interferes (Tinkham 1997; TRAILS.md). It has **one idea about how
// German works**, which its film explains, chosen because the situation needs it.
// And since 2026-11-28 it has the four strands of a complete course (Nation 2013):
// the film and the lessons (study), a chapter of the serial (input, `data/stories/`),
// a writing task (output) and a unit test (fluency and a check).
//
// ## Every card has a lesson *(2026-11-28)*
//
// Until 2026-11-28 a unit taught its 24 commonest cards, so the course reached 1,248
// of 11,582: one card in nine. Now every card is taught in exactly one unit **at its
// own level**, in a lesson of at most twelve. Where a card goes is decided in this
// order, so the plan is the same on every device and cannot drift from the corpus:
//
//   1. The cards a unit **names**: its own `terms`, its film's cards, its story's
//      `teaches`. The first unit at the card's level to name it is its home.
//   2. The unit at the card's level that lists the card's **sector** (`sectors`).
//   3. The unit at the card's level that claims the sector's **theme** (`themes`;
//      the table is `data/themes.ts`).
//   4. A **building block** (*machen*, *gut*, *trotzdem*) belongs to no situation,
//      so it is taught where the serial first uses it: the first unit at its level
//      whose chapter contains it (`USES` in `course-index.ts`, generated).
//   5. The building blocks no chapter uses are dealt across the level's units in
//      frequency order. Unit 1 gets the commonest, because the words a learner needs
//      first should come first.
//
// `course.test.ts` asserts that steps 4 and 5 receive nothing but building blocks, so
// a theme with no unit at a level fails the suite instead of scattering silently.
//
// ## What a unit is not
//
// Not a gate: every unit at every level is open. Not a grade: the film and the story
// never write FSRS, and a lesson is an ordinary Üben session over its words. Not a
// claim: a unit shows how many of its words you know, never that you "can" do the
// situation.
import { WORDS, SECTORS } from './index.ts';
import { freqRankOf } from '../lib/freq.ts';
import { USES, CHAPTERS, FILM_INDEX } from './course-index.ts';
import { beatTerms } from '../films/terms.ts';
import { SECTORS_DE, THEME_DE, THEME_EN, sectorDe, themeOf, type Theme } from './themes.ts';
import type { Film } from '../films/types.ts';
import { ALL_LEVELS, type CEFR, type Word } from '../types.ts';

/** At C1, which kind of German a unit serves. The other levels have no strands. */
export type Strand = 'kern' | 'beruf' | 'hochschule';

export interface Unit {
  id: string;
  level: CEFR;
  /** German, as a course book would name it. */
  title: string;
  /** English, one line: the situation. */
  en: string;
  /** The idea about German the film teaches, in a few words. */
  focus: string;
  /** Sectors the unit is about, exactly as in sectors.json. Their cards at the unit's
   *  level are its own before any theme is consulted, and they open its lessons. */
  sectors: string[];
  /** Themes it claims at its level, for every sector it does not name. */
  themes?: Theme[];
  film?: string;
  /** Cards the unit is built around, by term. They lead its lessons, as a film's
   *  cards do — for a unit whose subject is not a sector (modal particles are A1
   *  words, mastered at C2). */
  terms?: string[];
  strand?: Strand;
  /** A C1 unit that teaches one skill in both settings, side by side. */
  bridge?: boolean;
}

/** A level's prelude: a film with no unit and no session, shown before unit 1.
 *  A1's is the German an English speaker already owns (VISION, *The transfer line*):
 *  it explains how to read every unit after it, so it belongs to none of them. */
export const PRELUDES: Partial<Record<CEFR, { film: string; title: string; en: string }>> = {
  A1: { film: 'a1-vorspann', title: 'Was du schon kannst', en: 'The German you already know' },
  // C1's new words are mostly Latin and French, which Wiktionary does not call
  // English relatives, so the transfer line reaches 2.5% of them. Their endings do.
  C1: { film: 'c1-latein', title: 'Das Latein, das du liest', en: 'The Latin you already read' },
};

const u = (level: CEFR, id: string, title: string, en: string, focus: string, sectors: string[],
  extra: Partial<Unit> = {}): Unit => ({ id, level, title, en, focus, sectors, ...extra });

export const COURSE: Unit[] = [
  // A1 — Erste Schritte
  u('A1', 'a1-hallo', 'Hallo!', 'Greetings and first words', 'der, die, das',
    ['Greetings', 'Everyday greetings and farewells', 'First words to learn', 'People'],
    { themes: ['kontakt', 'recht'], film: 'a1-artikel' }),
  u('A1', 'a1-familie', 'Familie', 'Family and friends', 'One noun, two forms: the plural',
    ['Family', 'Family relationships'], { themes: ['familie', 'gefuehle'], film: 'a1-plural' }),
  u('A1', 'a1-essen', 'Essen und Trinken', 'Food and drink', 'Compound nouns',
    ['Food & drink', 'Restaurant & Dining'], { themes: ['essen'], film: 'a1-komposita' }),
  u('A1', 'a1-wohnen', 'Meine Wohnung', 'Home and furniture', 'ein, eine: the article family',
    ['Home', 'Furniture', 'Housing & Room Search'], { themes: ['wohnen'], film: 'a1-ein' }),
  u('A1', 'a1-tag', 'Mein Tag', 'Daily routine and time', 'The verb in position 2',
    ['Time', 'Days & dates', 'Basic time concepts'], { themes: ['zeit'], film: 'a1-position2' }),
  u('A1', 'a1-lernen', 'Arbeit und Kurs', 'At work and in class', 'du or Sie',
    ['Work', 'Education', 'Learning Languages', 'Work & profession', 'Office & Communication', 'School', 'Communication'],
    { themes: ['arbeit', 'bildung', 'medien', 'technik', 'wissenschaft'], film: 'a1-anrede' }),
  u('A1', 'a1-einkaufen', 'Einkaufen', 'Shopping and prices', 'einen: the accusative',
    ['Money & shopping', 'Clothing', 'Numbers'], { themes: ['einkaufen', 'zahlen', 'geld'], film: 'a1-akkusativ' }),
  u('A1', 'a1-freizeit', 'Freizeit', 'Free time', 'gern and können',
    ['Free time', 'Hobbies & leisure', 'Sport'], { themes: ['freizeit', 'kultur', 'gesellschaft', 'natur'], film: 'a1-gern' }),
  u('A1', 'a1-koerper', 'Körper und Gesundheit', 'The body and feeling ill', 'The imperative: Nehmen Sie …',
    ['Body & health', 'Health'], { themes: ['gesundheit'], film: 'a1-imperativ' }),
  u('A1', 'a1-stadt', 'In der Stadt', 'Around town', 'Questions: W-word, then verb',
    ['Town & travel', 'Directions', 'Transport & Mobility'], { themes: ['stadt', 'reisen', 'politik'], film: 'a1-fragen' }),

  // A2 — Im Alltag
  u('A2', 'a2-arzt', 'Beim Arzt', 'At the doctor’s', 'müssen, sollen, dürfen',
    ['Health', 'Body & health', 'Doctor & patient', 'Ailments'], { themes: ['gesundheit'], film: 'a2-modal' }),
  u('A2', 'a2-beruf', 'Arbeit und Beruf', 'Jobs and workplaces', '-in: der Lehrer, die Lehrerin',
    ['Work', 'Work & profession'], { themes: ['arbeit', 'bildung'], film: 'a2-in' }),
  u('A2', 'a2-wohnung', 'Wohnungssuche', 'Finding a flat', 'Compounds that name things',
    ['Housing & Room Search', 'Real Estate & Moving', 'Home'], { themes: ['wohnen'], film: 'a2-komposita' }),
  u('A2', 'a2-einkaufen', 'Einkaufen und Mode', 'Shops, clothes and prices', 'Comparing: größer, am größten',
    ['Clothes shop', 'Clothing', 'Money & shopping', 'Colours'], { themes: ['einkaufen', 'zahlen'], film: 'a2-vergleich' }),
  u('A2', 'a2-gestern', 'Was hast du gemacht?', 'Talking about the past', 'Perfekt: haben or sein',
    ['Free time'], { themes: ['freizeit', 'zeit', 'gefuehle'], film: 'a2-perfekt' }),
  u('A2', 'a2-feste', 'Feste und Feiern', 'Celebrations', 'Verbs with their preposition',
    ['Festivals & customs', 'Social life'], { themes: ['kultur', 'gesellschaft', 'familie', 'essen'], film: 'a2-praepositionen' }),
  u('A2', 'a2-medien', 'Handy und Internet', 'Phones and the internet', 'Loanwords and false friends',
    ['Technology & Devices', 'Social Networks', 'Post & Communication'],
    { themes: ['medien', 'technik', 'sprache', 'wissenschaft'], film: 'a2-falsch' }),
  u('A2', 'a2-natur', 'Natur und Wetter', 'Nature, animals and weather', 'Wo? or wohin?',
    ['Weather & nature', 'Animals', 'Landscape & nature'], { themes: ['natur'], film: 'a2-wohin' }),
  u('A2', 'a2-reisen', 'Reisen', 'Travel', 'weil, dass: the verb goes last',
    ['Travel', 'Accommodation', 'City sightseeing'], { themes: ['reisen', 'stadt', 'kontakt'], film: 'a2-weil' }),
  u('A2', 'a2-bank', 'Bank und Post', 'Banks, post and offices', 'be-, ver-, er-: prefixes that stay',
    ['At the bank', 'Administration', 'Services & Complaints'], { themes: ['geld', 'recht', 'politik'], film: 'a2-praefixe' }),

  // B1 — Selbstständig
  u('B1', 'b1-bewerbung', 'Bewerbung', 'Applying for work', 'Nouns and their verbs',
    ['Work & career', 'Applying for Jobs', 'Work & Colleagues', 'Employment contract'], { themes: ['arbeit'], film: 'b1-kollokationen' }),
  u('B1', 'b1-umwelt', 'Umwelt und Verkehr', 'The environment and getting around', '-ung, -heit, -keit: always die',
    ['Environment', 'Climate Change', 'Sustainable Lifestyle', 'Weather conditions', 'Transport & Mobility'], { themes: ['natur', 'stadt'], film: 'b1-endungen' }),
  u('B1', 'b1-bildung', 'Bildung', 'School, training, university', 'Word families',
    ['Education', 'School & Education System', 'University & study'], { themes: ['bildung', 'wissenschaft', 'sprache'], film: 'b1-familien' }),
  u('B1', 'b1-gesund', 'Gesund leben', 'Healthy living', 'sich: reflexive verbs',
    ['Health & Prevention', 'Mental health concepts', 'Fitness and training'], { themes: ['gesundheit', 'essen'], film: 'b1-reflexiv' }),
  u('B1', 'b1-gefuehle', 'Gefühle und Beziehungen', 'Feelings, friends and partners', 'als or wenn',
    ['Emotions', 'Relationships', 'Family relationships'], { themes: ['gefuehle', 'familie'], film: 'b1-alswenn' }),
  u('B1', 'b1-konsum', 'Konsum', 'Shopping and advertising', 'One verb, many prefixes',
    ['Advertising & Consumption', 'Money & shopping', 'Personal finance'], { themes: ['einkaufen', 'geld', 'technik', 'zahlen'], film: 'b1-praefixe' }),
  u('B1', 'b1-freizeit', 'Freizeit und Reisen', 'Free time, trips and games', 'The Präteritum: war, hatte, ging',
    ['Hobbies & leisure', 'Games', 'Travel', 'Skiing and snowboarding'], { themes: ['freizeit', 'reisen', 'kultur', 'kontakt'], film: 'b1-praeteritum' }),
  u('B1', 'b1-nachrichten', 'Nachrichten', 'Following the news', 'deshalb, trotzdem: connectors',
    ['News Media', 'Media Critique', 'Connectors'], { themes: ['medien', 'politik'], film: 'b1-konnektoren' }),
  u('B1', 'b1-gesellschaft', 'Zusammenleben', 'Neighbours and society', 'Relative clauses: der, die, das again',
    ['Society', 'Social life', 'Rules & Etiquette'], { themes: ['gesellschaft', 'wohnen'], film: 'b1-relativ' }),
  u('B1', 'b1-amt', 'Ämter und Herkunft', 'Offices, forms and where you come from', 'Long words, short parts',
    ['Administration', 'Migration & Integration', 'Emigration & immigration', 'Countries', 'Countries & Nationalities', 'Home & Europe', 'Languages & Multilingualism', 'Identity'],
    { themes: ['recht', 'zeit'], film: 'b1-komposita' }),

  // B2 — Fließend
  u('B2', 'b2-arbeit', 'Arbeitswelt', 'The changing workplace', 'From verb to noun',
    ['Business & Workplace', 'Working Life', 'Work & Study', 'Digitalisation & Work'], { themes: ['arbeit'], film: 'b2-nominal' }),
  u('B2', 'b2-wissenschaft', 'Bildung und Wissenschaft', 'Learning, science and technology', 'International endings',
    ['Science concepts', 'Technology', 'Science & Technology', 'Lifelong Learning', 'School & Education System'], { themes: ['wissenschaft', 'technik', 'bildung'], film: 'b2-fremdwort' }),
  u('B2', 'b2-wirtschaft', 'Wirtschaft', 'Economy and finance', 'Describing change',
    ['Economy & Markets', 'Finance & Taxes', 'Financial Markets'], { themes: ['geld', 'einkaufen', 'zahlen'], film: 'b2-veraenderung' }),
  u('B2', 'b2-politik', 'Politik', 'Politics and elections', 'The passive: what happens',
    ['Politics', 'Elections', 'Democratic Structures'], { themes: ['politik', 'recht'], film: 'b2-passiv' }),
  u('B2', 'b2-stadt', 'Leben in der Stadt', 'Getting around, living, going out', 'wegen, trotz, während',
    ['Transport & Mobility', 'Urban life', 'Urban Planning & Future', 'Real Estate & Moving'], { themes: ['stadt', 'wohnen', 'reisen', 'essen'], film: 'b2-genitiv' }),
  u('B2', 'b2-meinung', 'Meinung', 'Opinions and debate', 'Phrases for an opinion',
    ['Opinion', 'Negotiation & Argument', 'Rhetoric & Debate'], { themes: ['sprache', 'medien'], film: 'b2-meinung' }),
  u('B2', 'b2-energie', 'Energie und Klima', 'Energy and climate', 'Compounds for ideas',
    ['Energy & Resources', 'Environment', 'Climate Change'], { themes: ['natur'], film: 'b2-komposita' }),
  u('B2', 'b2-miteinander', 'Miteinander', 'Feelings, relationships, society', 'je … desto: two-part connectors',
    ['Emotions', 'Relationships', 'Society', 'Values & Norms'], { themes: ['gesellschaft', 'gefuehle', 'familie', 'kontakt', 'zeit'], film: 'b2-jedesto' }),
  u('B2', 'b2-gesundheit', 'Gesundheitssystem', 'The health system', 'Prepositions that belong to verbs',
    ['Healthcare System', 'Medical Treatment', 'Health'], { themes: ['gesundheit'], film: 'b2-dawort' }),
  u('B2', 'b2-kultur', 'Kultur und Freizeit', 'Art, culture, sport and play', 'Konjunktiv II: würde, hätte, könnte',
    ['Arts and culture', 'Music & Theatre', 'Literature', 'Visual Arts', 'Sport'], { themes: ['kultur', 'freizeit'], film: 'b2-konjunktiv2' }),

  // C1 — three routes in one line: the Kern (general C1, as the Goethe-Zertifikat C1
  // tests it), Beruf (telc Deutsch C1 Beruf, business German) and Hochschule (telc C1
  // Hochschule, DSH, TestDaF), always in turn. Six units each.
  u('C1', 'c1-nominalstil', 'Nominalstil', 'How reports and papers sound', 'weil … → wegen …',
    ['Abstract'], { strand: 'kern', film: 'c1-nominalstil' }),
  u('C1', 'c1-besprechung', 'Besprechung und Protokoll', 'Meetings and minutes', 'The words that run a meeting',
    ['Business & Workplace', 'Leadership & Teamwork', 'Office & Communication', 'Work & Colleagues'], { strand: 'beruf', film: 'c1-besprechung' }),
  u('C1', 'c1-studium', 'Studium', 'Lectures, seminars, office hours', 'The words of a university',
    ['University & study', 'Education', 'School', 'Learning Languages', 'Language Acquisition & Linguistics', 'Multilingualism', 'Language Policy', 'Language'],
    { strand: 'hochschule', themes: ['bildung'], film: 'c1-studium' }),
  u('C1', 'c1-fvg', 'Funktionsverbgefüge', 'Noun-verb expressions', 'eine Entscheidung treffen',
    ['Core verbs', 'Core Vocabulary'], { strand: 'kern', themes: ['zeit'], film: 'c1-fvg' }),
  u('C1', 'c1-korrespondenz', 'Geschäftskorrespondenz', 'Business letters and complaints', 'The formal register',
    ['Business Correspondence', 'Services & Complaints', 'Post & Communication', 'Administration'], { strand: 'beruf', film: 'c1-korrespondenz' }),
  u('C1', 'c1-hausarbeit', 'Wissenschaftlich schreiben', 'Writing a paper', 'Konjunktiv I for other people’s claims',
    ['Academic Writing', 'Academic Work', 'Knowledge & Truth', 'Sources & Evidence', 'Method & Model', 'Limits of Knowledge'],
    { strand: 'hochschule', film: 'c1-hausarbeit' }),
  u('C1', 'c1-argument', 'Argumentieren', 'Arguing in a meeting and in a seminar', 'zwar … aber: conceding and countering',
    ['Argument & Thesis', 'Rhetoric & Debate', 'Opinion', 'Critique & Rebuttal', 'Persuasion & Impact'],
    { strand: 'kern', bridge: true, themes: ['sprache'], film: 'c1-argument' }),
  u('C1', 'c1-karriere', 'Karriere und Verhandlung', 'Career and negotiation', 'Negotiating politely',
    ['Career & Advancement', 'Applying for Jobs', 'Negotiation & Argument', 'Work & profession', 'Employment contract', 'Personal finance'],
    { strand: 'beruf', film: 'c1-verhandlung' }),
  u('C1', 'c1-referat', 'Referat und Diskussion', 'Presenting and discussing', 'Phrases that structure a talk',
    ['Oral Presentation', 'Pragmatics & Communication', 'Communication', 'Rhetorical Devices', 'Register & Style'],
    { strand: 'hochschule', film: 'c1-referat' }),
  u('C1', 'c1-grafik', 'Grafiken beschreiben', 'A chart at work and at university', 'steigen, sinken, stagnieren',
    ['Economy & Markets', 'Numbers', 'Future & Forecast', 'Scenarios & Forecasts', 'Demographic Change'],
    { strand: 'kern', bridge: true, themes: ['zahlen'], film: 'c1-grafik' }),
  u('C1', 'c1-projekt', 'Projekte und Teams', 'Projects, deadlines and the office’s English', 'das Meeting, die Deadline: loanwords and their articles',
    ['Work', 'Work & Study', 'Working Life', 'Digitalisation & Work', 'Transport & Mobility', 'Travel & Transport'],
    { strand: 'beruf', themes: ['stadt', 'reisen'], film: 'c1-lehnwort' }),
  u('C1', 'c1-kultur', 'Geschichte und Kultur', 'History, art and ideas', 'The extended participle: die 1989 gefallene Mauer',
    ['Politics & History', 'Military concepts', 'Arts and culture', 'Literature', 'Visual Arts', 'Music & Theatre', 'Religion', 'Literature & Film', 'Cultural Identity', 'Interculturality'],
    { strand: 'hochschule', themes: ['kultur'], film: 'c1-partizip' }),
  u('C1', 'c1-gesellschaft', 'Politik und Gesellschaft', 'Politics, the press and public life', 'soll, will: the claims of others',
    ['Politics', 'Democratic Structures', 'Elections', 'News Media', 'Populism & Media', 'Society', 'Values & Norms', 'Migration & Integration'],
    { strand: 'kern', themes: ['politik', 'gesellschaft', 'medien', 'kontakt'], film: 'c1-behauptung' }),
  u('C1', 'c1-ethik', 'Wirtschaft und Verantwortung', 'Business, ethics and digital work', 'Abstract nouns of responsibility',
    ['Business Ethics', 'Global Economy', 'Financial Markets', 'Finance & Taxes', 'Sustainability & CSR', 'Advertising & Consumption', 'At the bank'],
    { strand: 'beruf', themes: ['geld', 'einkaufen'], film: 'c1-ethik' }),
  u('C1', 'c1-forschung', 'Forschung und Ethik', 'Research and its ethics', 'Hedging a claim',
    ['Research Ethics', 'Science & Public', 'Science & Technology', 'Science concepts', 'Artificial Intelligence', 'AI & Technology', 'Digital Transformation', 'Technology'],
    { strand: 'hochschule', themes: ['wissenschaft', 'technik'], film: 'c1-forschung' }),
  u('C1', 'c1-mensch', 'Körper und Seele', 'Feelings, health and sport', 'How strongly? Feelings by degree',
    ['Emotions', 'Relationships', 'Health', 'Sport', 'Mental health concepts', 'Body & health', 'Body'],
    { strand: 'kern', themes: ['gefuehle', 'familie', 'gesundheit', 'freizeit', 'essen'], film: 'c1-gefuehle' }),
  u('C1', 'c1-recht', 'Recht und Verträge', 'Contracts, liability and the law at work', 'haften für, verstoßen gegen',
    ['Legal Terms', 'Political and legal philosophy', 'Real Estate & Moving'],
    { strand: 'beruf', themes: ['recht', 'wohnen'], film: 'c1-rechtsverben' }),
  u('C1', 'c1-umwelt', 'Natur und Umwelt', 'Climate, energy and nature as a science', 'lässt sich, ist zu, -bar',
    ['Landscape & nature', 'Energy & Resources', 'Environment', 'Climate Change', 'Animals', 'Weather conditions', 'Sustainability Policy', 'Politics & Sustainability'],
    { strand: 'hochschule', themes: ['natur'], film: 'c1-moeglich' }),

  // C2 — Nuance
  u('C2', 'c2-idiome', 'Redewendungen', 'Idioms', 'Pictures that mean something else',
    ['Idioms & Nuance', 'Idioms'], { film: 'c2-idiome' }),
  u('C2', 'c2-register', 'Register', 'Casual, neutral, formal', 'kriegen, bekommen, erhalten',
    ['Register & Style', 'Connotation & Register', 'Pragmatics & Communication'], { themes: ['sprache'], film: 'c2-register' }),
  u('C2', 'c2-wortbildung', 'Wortbildung', 'Prefixes and suffixes that carry meaning', '-bar and -los',
    ['Adjectives', 'Fine Distinctions'], { film: 'c2-suffixe' }),
  u('C2', 'c2-recht', 'Recht', 'The language of law', 'Legal compounds',
    ['Legal Terms', 'Political and legal philosophy', 'Power & Authority', 'Responsibility & Guilt'], { themes: ['recht', 'politik'], film: 'c2-recht' }),
  u('C2', 'c2-finanzen', 'Finanzwelt', 'Markets and the global economy', 'The register of finance',
    ['Financial Markets', 'Global Economy', 'Global Challenges'], { themes: ['geld', 'arbeit', 'einkaufen'], film: 'c2-finanzen' }),
  u('C2', 'c2-wissenschaft', 'Wissenschaftssprache', 'Scientific German', 'Precision words',
    ['Science & Technology', 'Scientific Language', 'Sources & Evidence', 'Knowledge & Truth', 'Science concepts', 'Method & Model', 'Limits of Knowledge', 'Being & Consciousness'],
    { themes: ['wissenschaft', 'technik', 'bildung'], film: 'c2-praezision' }),
  u('C2', 'c2-partikeln', 'Modalpartikeln', 'Small words that set the tone', 'doch, ja, mal, halt',
    ['Adverbs', 'Communication'],
    { terms: ['doch', 'ja', 'mal', 'halt', 'eben', 'denn', 'schon', 'wohl', 'eigentlich', 'bloß', 'ruhig', 'einfach'], themes: ['medien'], film: 'c2-partikeln' }),
  u('C2', 'c2-stil', 'Stil und Ausdruck', 'Style and expression', 'Words for nuance',
    ['Aesthetic Concepts', 'Literature', 'Rhetoric & Debate', 'Rhetorical Devices', 'Narrative Technique', 'Motifs & Symbols', 'Taste & Judgement', 'Cultural Critique'],
    { themes: ['kultur', 'gesellschaft', 'gefuehle', 'familie', 'natur', 'gesundheit', 'stadt', 'wohnen', 'kontakt', 'zeit', 'freizeit', 'reisen', 'essen'], film: 'c2-stil' }),
];

export const UNIT_BY_ID = new Map(COURSE.map((x) => [x.id, x]));

/** The most words one lesson teaches. One sitting of Üben over twelve new words is
 *  about fifteen minutes with its drills (`estimateMinutes`), and a sector bigger
 *  than this is split into balanced lessons rather than a full one and a stub. */
export const LESSON_SIZE = 12;
/** A sector with fewer cards than this in a unit is pooled with the unit's other
 *  small ones, so no lesson teaches two words. */
const MIN_GROUP = 4;

/** The units of one level, in course order. At C1 that order **is** the integration:
 *  Kern, Beruf and Hochschule in turn, so every C1 learner meets the meeting room and
 *  the seminar, and the words that serve both are learnt once. */
export function unitsFor(level: CEFR): Unit[] {
  return COURSE.filter((x) => x.level === level);
}

/** Every card a film names, in the order it shows them. */
export function filmTerms(film: Film): string[] {
  return beatTerms(film).filter((t) => !!cardByTerm(t));
}

/** The cards a unit names itself: its own `terms`, then its film's — except a film's
 *  scaffolding. The compound film builds *Haustür* out of *Haus* and *Tür*, and the
 *  FVG film sets *fragen* beside *eine Frage stellen*; a B1 or C1 lesson should teach
 *  the new word, not re-serve the A1 one it was built from. So a film card more than
 *  one level below its unit is shown, never taught here. */
export function leadTerms(unit: Unit): string[] {
  const film = unit.film ? FILM_INDEX[unit.film] : undefined;
  const floor = ALL_LEVELS.indexOf(unit.level) - 1;
  const fromFilm = (film?.terms ?? []).filter((t) => { const w = cardByTerm(t); return !!w && ALL_LEVELS.indexOf(w.level) >= floor; });
  return [...(unit.terms ?? []), ...fromFilm];
}

/** The cards a unit's story teaches, in the order the chapter declares them. */
export function storyTerms(unit: Unit): string[] {
  return (CHAPTERS[unit.id]?.teaches ?? []).filter((t) => !!cardByTerm(t));
}

// ---- lessons ----------------------------------------------------------------

export type LessonKind = 'film' | 'story' | 'sector' | 'bausteine' | 'more';

export interface Lesson {
  /** `<unit>:<n>`, n from 1. Nothing is stored against it: a lesson's progress is
   *  its cards' own, so a lesson that changes shape when the corpus grows loses
   *  nothing. */
  id: string;
  unit: string;
  n: number;
  kind: LessonKind;
  /** German, as the course book's contents page would print it. */
  title: string;
  /** English, one line. */
  en: string;
  cards: Word[];
}

interface Plan {
  /** card id → the unit that teaches it (its home, at its own level). */
  home: Map<string, string>;
  /** unit id → its lessons, in order. */
  lessons: Map<string, Lesson[]>;
  /** unit id → every card its lessons teach, home and named guests alike. */
  cards: Map<string, Word[]>;
  /** card ids that reached a unit only because no theme there claimed them —
   *  building blocks, by design; anything else is a gap in the plan. */
  dealt: Set<string>;
}

const rank = (w: Word) => freqRankOf(w.id) ?? Number.MAX_SAFE_INTEGER;
const byRank = (a: Word, b: Word) => rank(a) - rank(b);
const median = (ws: Word[]) => { const r = ws.map(rank).sort((a, b) => a - b); return r[Math.floor(r.length / 2)] ?? Number.MAX_SAFE_INTEGER; };

/** Split a run into balanced lessons: 30 cards become 10 + 10 + 10, not 12 + 12 + 6. */
function chunks<T>(xs: T[], size = LESSON_SIZE): T[][] {
  if (!xs.length) return [];
  const n = Math.ceil(xs.length / size);
  const out: T[][] = [];
  for (let k = 0; k < n; k++) out.push(xs.slice(Math.floor((k * xs.length) / n), Math.floor(((k + 1) * xs.length) / n)));
  return out;
}

const POS_GROUP = (w: Word): { key: string; de: string; en: string } =>
  w.pos === 'verb' ? { key: 'v', de: 'Verben', en: 'verbs' }
    : w.pos === 'adjective' ? { key: 'a', de: 'Adjektive', en: 'adjectives' }
      : w.pos === 'noun' ? { key: 'n', de: 'Nomen', en: 'nouns' }
        : { key: 'x', de: 'Kleine Wörter', en: 'small words' };

let plan: Plan | null = null;
let planFor: Word[] | null = null;
let planN = 0;

/** The whole course, computed once per lexicon. See the header for the order a card
 *  finds its unit in. Course order everywhere, so a unit's lessons are the same for
 *  every learner and every visit. */
function assignment(): Plan {
  if (plan && planFor === WORDS && planN === WORDS.length) return plan;
  const home = new Map<string, string>();
  const dealt = new Set<string>();
  const lead = new Map<string, Word[]>();   // unit → named cards, in naming order
  const film = new Map<string, Set<string>>(); // unit → ids named by its film or terms
  const homed = new Map<string, Word[]>();  // unit → home cards not named

  // Course cards only: a learner's own words (`usr:`) and grammar cards never enter
  // the course. A card id has one home.
  const pool = WORDS.filter((w) => w.kind === 'word' && !w.id.startsWith('usr:'));

  // 1. Named cards.
  for (const unit of COURSE) {
    const fromFilm = leadTerms(unit).map((t) => cardByTerm(t)!);
    const fromStory = storyTerms(unit).map((t) => cardByTerm(t)!);
    const seen = new Set<string>();
    const named: Word[] = [];
    for (const w of [...fromFilm, ...fromStory]) if (!seen.has(w.id)) { seen.add(w.id); named.push(w); }
    film.set(unit.id, new Set(fromFilm.map((w) => w.id)));
    lead.set(unit.id, named);
    for (const w of named) if (w.level === unit.level && !home.has(w.id)) home.set(w.id, unit.id);
  }

  // 2–4. Every other card at its own level.
  for (const level of ALL_LEVELS) {
    const units = unitsFor(level);
    if (!units.length) continue;
    const bySector = new Map<string, string>();
    const byTheme = new Map<Theme, string>();
    for (const x of units) {
      for (const s of x.sectors) if (!bySector.has(s)) bySector.set(s, x.id);
      for (const t of x.themes ?? []) if (!byTheme.has(t)) byTheme.set(t, x.id);
    }
    const deal: Word[] = [];
    // A building block's first chapter, in course order.
    const usedIn = new Map<string, string>();
    for (const x of units) for (const id of USES[x.id] ?? []) if (!usedIn.has(id)) usedIn.set(id, x.id);
    for (const w of pool) {
      if (w.level !== level || home.has(w.id)) continue;
      const to = bySector.get(w.field) ?? byTheme.get(themeOf(w.field));
      if (to) { home.set(w.id, to); continue; }
      const story = usedIn.get(w.id);
      if (story) { home.set(w.id, story); dealt.add(w.id); }
      else deal.push(w);
    }
    // Building blocks, commonest to unit 1. Contiguous shares, so each unit's
    // everyday words are of one frequency band and the first units carry the
    // words every later sentence uses.
    deal.sort(byRank);
    deal.forEach((w, k) => {
      home.set(w.id, units[Math.floor((k * units.length) / deal.length)].id);
      dealt.add(w.id);
    });
  }
  for (const w of pool) {
    const to = home.get(w.id);
    if (!to) continue;
    const named = lead.get(to)!;
    if (named.some((x) => x.id === w.id)) continue;
    const a = homed.get(to) ?? [];
    a.push(w);
    homed.set(to, a);
  }

  // Lessons.
  const lessons = new Map<string, Lesson[]>();
  const cards = new Map<string, Word[]>();
  for (const unit of COURSE) {
    const out: Lesson[] = [];
    const push = (kind: LessonKind, title: string, en: string, ws: Word[]) => {
      const parts = chunks(ws);
      parts.forEach((cs, k) => out.push({
        id: `${unit.id}:${out.length + 1}`, unit: unit.id, n: out.length + 1, kind,
        title: parts.length > 1 ? `${title} · ${k + 1}` : title, en, cards: cs,
      }));
    };
    // A named card the unit does not own (an earlier unit taught it, or it is at
    // another level) still leads here: a film coming back to a word on purpose.
    const named = lead.get(unit.id)!;
    const filmIds = film.get(unit.id)!;
    const fromFilm = named.filter((w) => filmIds.has(w.id));
    const fromStory = named.filter((w) => !filmIds.has(w.id));

    interface Group { kind: LessonKind; de: string; en: string; ws: Word[] }
    const groups = new Map<string, Group>();
    for (const w of homed.get(unit.id) ?? []) {
      const blocks = dealt.has(w.id);
      const pg = POS_GROUP(w);
      const key = blocks ? `bausteine:${pg.key}` : w.field;
      const g = groups.get(key) ?? (blocks
        ? { kind: 'bausteine' as const, de: `Alltagswörter: ${pg.de}`, en: `Everyday words: ${pg.en}`, ws: [] }
        : { kind: 'sector' as const, de: sectorDe(w.field), en: w.field, ws: [] });
      g.ws.push(w);
      groups.set(key, g);
    }
    for (const g of groups.values()) g.ws.sort(byRank);
    // The unit's own sectors first, in the order it lists them; then the sectors it
    // took by theme, commonest first. A sector too small for a lesson joins its
    // theme's pool, so C2's dozen three-card sectors become *Sprache* and *Kultur*
    // rather than a row of "more words".
    const lead1 = unit.sectors.filter((s) => groups.has(s));
    const rest = [...groups.keys()].filter((k) => !lead1.includes(k))
      .sort((a, b) => median(groups.get(a)!.ws) - median(groups.get(b)!.ws));
    const situ: Group[] = [];
    const blocks: Group[] = [];
    const pools = new Map<Theme, Word[]>();
    const odd: Word[] = [];
    for (const k of [...lead1, ...rest]) {
      const g = groups.get(k)!;
      if (g.kind === 'bausteine') blocks.push(g);
      else if (g.ws.length >= MIN_GROUP) situ.push(g);
      else {
        const t = themeOf(k);
        pools.set(t, [...(pools.get(t) ?? []), ...g.ws]);
      }
    }
    for (const [t, ws] of pools) {
      if (ws.length >= MIN_GROUP) situ.push({ kind: 'sector', de: THEME_DE[t], en: THEME_EN[t], ws: ws.sort(byRank) });
      else odd.push(...ws);
    }
    const tinyBlocks = blocks.filter((g) => g.ws.length < MIN_GROUP);
    const fullBlocks = blocks.filter((g) => g.ws.length >= MIN_GROUP);
    const loose = tinyBlocks.flatMap((g) => g.ws);
    if (loose.length >= MIN_GROUP) fullBlocks.push({ kind: 'bausteine', de: 'Alltagswörter', en: 'Everyday words', ws: loose.sort(byRank) });
    else odd.push(...loose);
    const tail: Group[] = [];
    if (odd.length >= MIN_GROUP || (!situ.length && !fullBlocks.length)) {
      if (odd.length) tail.push({ kind: 'more', de: 'Weitere Wörter', en: 'More words of this unit', ws: odd.sort(byRank) });
    } else (situ[situ.length - 1] ?? fullBlocks[fullBlocks.length - 1]).ws.push(...odd.sort(byRank));
    // The film's and the story's words open the unit. Too few for a lesson of
    // their own, they open its first lesson instead.
    const leads: Group[] = [];
    if (fromFilm.length) leads.push({ kind: 'film', de: 'Die Wörter des Films', en: 'The words the film shows', ws: fromFilm });
    if (fromStory.length) leads.push({ kind: 'story', de: 'Die Wörter der Geschichte', en: 'The words of this unit’s chapter', ws: fromStory });
    const head = situ.length ? situ : fullBlocks.length ? fullBlocks : tail;
    const keep = leads.filter((g) => g.ws.length >= MIN_GROUP || !head.length);
    for (const g of [...leads].reverse()) if (!keep.includes(g)) head[0].ws.unshift(...g.ws);
    for (const g of keep) push(g.kind, g.de, g.en, g.ws);
    // Everyday words come in among the situation's lessons, one every few, so a
    // unit is never a run of its topic followed by a run of *machen* and *gut*.
    const sLessons = situ.flatMap((g) => chunks(g.ws).map((cs, k, all) => ({ g, cs, k, all: all.length })));
    const bLessons = fullBlocks.flatMap((g) => chunks(g.ws).map((cs, k, all) => ({ g, cs, k, all: all.length })));
    const every = bLessons.length ? Math.max(1, Math.ceil(sLessons.length / bLessons.length)) : Infinity;
    const seq: typeof sLessons = [];
    let b = 0;
    sLessons.forEach((x, i) => {
      seq.push(x);
      if ((i + 1) % every === 0 && b < bLessons.length) seq.push(bLessons[b++]);
    });
    while (b < bLessons.length) seq.push(bLessons[b++]);
    for (const g of tail) seq.push(...chunks(g.ws).map((cs, k, all) => ({ g, cs, k, all: all.length })));
    for (const { g, cs, k, all } of seq) {
      out.push({
        id: `${unit.id}:${out.length + 1}`, unit: unit.id, n: out.length + 1, kind: g.kind,
        title: all > 1 ? `${g.de} · ${k + 1}` : g.de, en: g.en, cards: cs,
      });
    }
    lessons.set(unit.id, out);
    cards.set(unit.id, out.flatMap((l) => l.cards));
  }

  plan = { home, lessons, cards, dealt };
  planFor = WORDS;
  planN = WORDS.length;
  return plan;
}

/** Every card a unit's lessons teach, in lesson order. */
export function unitCards(unit: Unit): Word[] {
  return assignment().cards.get(unit.id) ?? [];
}

/** A unit's lessons, in order. */
export function lessonsOf(unit: Unit): Lesson[] {
  return assignment().lessons.get(unit.id) ?? [];
}

/** The unit that teaches a card, when the course teaches it. */
export function homeUnitOf(cardId: string): Unit | undefined {
  const id = assignment().home.get(cardId);
  return id ? UNIT_BY_ID.get(id) : undefined;
}

/** Cards that reached their unit by the frequency deal, for the test that asserts
 *  only building blocks do. */
export function dealtCards(): Set<string> { return assignment().dealt; }

/** Sector names that exist — for the test that holds the plan to the corpus. */
export function knownSectors(): Set<string> { return new Set(SECTORS.map((s) => s.name)); }

/** Sector names the theme table covers. */
export function themedSectors(): Set<string> { return new Set(Object.keys(SECTORS_DE)); }

let byTerm: Map<string, Word> | null = null;
let byTermFor: Word[] | null = null;
let byTermN = 0;
/** A card by its exact term (`der Tisch`), or by its article-stripped headword.
 *  Rebuilt when the lexicon grows — the learner's own words join `WORDS` in place. */
export function cardByTerm(term: string): Word | undefined {
  if (!byTerm || byTermFor !== WORDS || byTermN !== WORDS.length) {
    byTerm = new Map();
    for (const w of WORDS) {
      const k = w.term.toLowerCase();
      if (!byTerm.has(k)) byTerm.set(k, w);
    }
    for (const w of WORDS) {
      const k = w.term.replace(/^(der|die|das)\s+/i, '').toLowerCase();
      if (!byTerm.has(k)) byTerm.set(k, w);
    }
    byTermFor = WORDS;
    byTermN = WORDS.length;
  }
  return byTerm.get(term.toLowerCase());
}

/** Where a learner is in a level: the first unit whose words are not mostly known. */
export function nextUnit(units: Unit[], knownShare: (u: Unit) => number): Unit | undefined {
  return units.find((x) => knownShare(x) < 0.8) ?? units[units.length - 1];
}

/** The next lesson to take in a level: the first, in course order, with a word the
 *  learner has never studied. A suggestion, never a gate, and "studied" rather than
 *  "known", so the lesson a learner finished an hour ago is not suggested again
 *  while its words are still in their learning steps. */
export function nextLesson(level: CEFR, met: (id: string) => boolean): Lesson | undefined {
  for (const unit of unitsFor(level)) {
    for (const l of lessonsOf(unit)) if (l.cards.some((w) => !met(w.id))) return l;
  }
  return undefined;
}

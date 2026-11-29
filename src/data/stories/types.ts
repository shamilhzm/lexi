// A unit's story: one chapter of a serial that runs through the whole course.
//
// ## Why a story, and why one serial
//
// A course that only drills words is one strand of four. Paul Nation's frame for a
// vocabulary course (*Learning Vocabulary in Another Language*, 2013) asks for
// roughly equal time on **meaning-focused input** (reading where nearly every word is
// known), **language-focused learning** (the films and the lessons), **meaning-focused
// output** (writing) and **fluency** (doing known things faster). Lexi had the second
// strand and nothing else. The story is the first: a text written at the unit's level,
// in the unit's situation, out of words the learner has been taught.
//
// One serial rather than sixty unrelated texts, because a reader who wants to know
// what happens next comes back, and because the people in it can carry a learner
// from *Hallo, ich bin Maya* in A1 to a works-council negotiation and a seminar paper
// at C1. Maya is an English speaker who moves to Leipzig, which is the learner's own
// position, so every chapter is German they might need next week.
//
// ## What is checked, and what cannot be
//
// `stories.test.ts` holds every chapter to the corpus. Every word it declares it
// teaches must be in the text, found by the app's own matcher, and filed at the
// unit's level. Nearly every other content word must be a card at or below that level
// (a graded reader needs 95–98% known, Hu & Nation 2000), and none may be a
// card above it beyond a small allowance. Names are declared, so they are never
// counted as unknown German. What no script can check is whether the German is
// *good*: the sentences are written for Lexi and read by the Head of German (BOARD.md),
// which is why they stay plain and standard, the way a course book's are.
//
// ## What it never does
//
// It never grades. Reading writes nothing to FSRS; tapping a word opens its card,
// and only a deliberate press there (or the unit's lessons) teaches it.
import type { CEFR } from '../../types.ts';

export type Genre =
  | 'Dialog' | 'Erzählung' | 'Nachricht' | 'E-Mail' | 'Brief' | 'Blog' | 'Anzeige'
  | 'Artikel' | 'Bericht' | 'Protokoll' | 'Interview' | 'Vortrag' | 'Forum' | 'Tagebuch'
  | 'Aushang' | 'Vertrag' | 'Rede' | 'Essay' | 'Postkarte' | 'Entwurf' | 'Ratgeber' | 'Kommentar'
  | 'Referat' | 'Notizen' | 'Aufruf' | 'Stellungnahme' | 'Erörterung' | 'Kritik' | 'Mitschrift'
  | 'Hausarbeit' | 'Gutachten' | 'Einladung' | 'Nachruf' | 'Glosse' | 'Leserbrief';

export interface StoryLine {
  /** Who says it, in a dialogue. Omitted in prose. */
  who?: string;
  de: string;
  en: string;
}

/** One block of a chapter: a scene, a message, a letter. A chapter may move between
 *  them (a dialogue, then the text message that follows it). */
export interface StoryPart {
  genre: Genre;
  /** A heading the text itself would have: a subject line, a notice's title. */
  head?: string;
  lines: StoryLine[];
}

export interface WritingTask {
  /** The task, in German, as a course book would set it. */
  de: string;
  en: string;
  /** Phrases to build the answer from (Redemittel). */
  phrases: { de: string; en: string }[];
  /** Card terms worth using; the writing sheet shows which ones it finds. */
  use: string[];
}

/** What the course knows about a chapter without its text *(2026-11-29)*: generated
 *  into `data/course-index.ts` by `scripts/course-index.ts`, so the unit list, the unit page and
 *  Heute's Kurs band never wait on the serial. The text loads a level at a time
 *  (`load.ts`), when a unit page opens. */
export interface ChapterIndex {
  unit: string;
  /** The chapter's number in the serial, from 1. */
  n: number;
  level: CEFR;
  title: string;
  en: string;
  /** Words of German, for the reading-time estimate. */
  words: number;
  teaches: readonly string[];
  /** The task's two lines, for the unit page; its phrases come with the text. */
  task: Pick<WritingTask, 'de' | 'en'>;
}

export interface Story {
  unit: string;
  level: CEFR;
  title: string;
  en: string;
  /** One line of English before the text: where we are in the serial. */
  setup: string;
  parts: StoryPart[];
  /** Card terms (article included for nouns) this chapter teaches in context: each
   *  is in the text and filed at the unit's level. They lead the unit's lessons. */
  teaches: string[];
  /** Proper names in the text — people, places, firms — so they are never counted
   *  as German the learner should know. */
  names: string[];
  task: WritingTask;
}

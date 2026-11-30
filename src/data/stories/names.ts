// Small pure helpers over a chapter, shared by the reader and the checks.
import type { ChapterIndex, Story } from './types.ts';

/** A chapter's names as the matcher sees them, with the genitive a story uses
 *  (*Mayas Wohnung*) and each part of a two-word name. */
export function storyNames(story: Story): Set<string> {
  return new Set(story.names.flatMap((n) => [n, `${n}s`, ...n.split(/\s+/), ...n.split(/\s+/).map((p) => `${p}s`)]));
}

/** The names a chapter declares outright, one token each, with the genitive: these
 *  win over a card in the reader (*Faust*, *Herr Dorn*, *Frau Lange*). The parts of a
 *  longer name do not, so *Frau* in *Frau Nowak* and *Keller* in *Auerbachs Keller*
 *  are still read as the words they are. */
export function storyDeclared(story: Story): Set<string> {
  return new Set(story.names.filter((n) => !/\s/.test(n)).flatMap((n) => [n, `${n}s`]));
}

/** The words a chapter runs to, for its reading time. */
export function storyWords(story: Story): number {
  return story.parts.reduce((n, p) => n + p.lines.reduce((k, l) => k + l.de.split(/\s+/).filter(Boolean).length, 0), 0);
}

/** The serial's index, in serial order: what `course-index.ts` carries as `CHAPTERS`. */
export function chapterIndex(stories: Story[]): Record<string, ChapterIndex> {
  return Object.fromEntries(stories.map((s, i) => [s.unit, {
    unit: s.unit, n: i + 1, level: s.level, title: s.title, en: s.en,
    words: storyWords(s), teaches: s.teaches, task: { de: s.task.de, en: s.task.en },
  }]));
}

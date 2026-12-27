// The card terms a film's beats name, as written (2026-11-29). Pure: no corpus
// lookup, so `scripts/course-index.ts` can index the films and `data/course.ts` can
// filter the terms against the cards at run time.
import type { Film, FilmIndex } from './types.ts';

export function beatTerms(film: Film): string[] {
  const out: string[] = [];
  for (const b of film.beats) {
    if (b.kind === 'words') out.push(...b.terms);
    if (b.kind === 'gender' || b.kind === 'example' || b.kind === 'trap') out.push(b.term);
    if (b.kind === 'plural') out.push(...b.terms);
    if (b.kind === 'compound') out.push(...b.parts, b.whole);
    if (b.kind === 'pair') out.push(...b.left.items, ...b.right.items);
    if (b.kind === 'scale') for (const s of b.steps) if (s.term) out.push(s.term);
    if (b.kind === 'shift' || b.kind === 'suffix') out.push(...b.terms);
    if (b.kind === 'laut') out.push(...b.rows.map((r) => r.term));
  }
  return out;
}

/** The films' index: what `course-index.ts` carries as `FILM_INDEX`. */
export function filmIndex(films: Film[]): Record<string, FilmIndex> {
  return Object.fromEntries(films.map((f) => [f.id, { id: f.id, title: f.title, minutes: f.minutes, terms: beatTerms(f) }]));
}

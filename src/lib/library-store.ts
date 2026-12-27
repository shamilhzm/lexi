// Where the learner is in each book of the library (2026-12-25).
//
// Two things a book: the page open now, and the pages finished. Finished pages are what
// the shelf shows and what counts as words read; the open page is only a bookmark, so
// leafing back to reread changes nothing and leafing ahead claims nothing. They are kept
// page by page, not as a high-water mark: somebody who opens *Der Prozess* at the
// parable has read those pages and not the forty before them.
//
// In the backup (SETTING_KEYS). Nothing here is a grade, and nothing in the scheduler
// reads it.
import { useSyncExternalStore } from 'react';
import { logDay } from './plan-store.ts';

export const LIBRARY_KEY = 'lexi.library.v1';

export interface Place {
  /** The page open, from 0. */
  at: number;
  /** The pages finished, in order. */
  done: number[];
  /** When it was last opened. */
  t: number;
}
type Places = Record<string, Place>;

const listeners = new Set<() => void>();
let version = 0;
const emit = () => { version++; for (const fn of listeners) fn(); };

const int = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);

export function places(): Places {
  try {
    const v = JSON.parse(localStorage.getItem(LIBRARY_KEY) || '{}') as Record<string, Partial<Place>>;
    return Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {})
      .filter(([, p]) => p && typeof p === 'object')
      .map(([id, p]) => [id, { at: int(p.at), done: Array.isArray(p.done) ? [...new Set(p.done.map(int))].sort((a, b) => a - b) : [], t: int(p.t) }]));
  } catch { return {}; }
}

export const placeIn = (id: string): Place => places()[id] ?? { at: 0, done: [], t: 0 };

function put(id: string, p: Place) {
  try { localStorage.setItem(LIBRARY_KEY, JSON.stringify({ ...places(), [id]: p })); } catch { /* quota */ }
  emit();
}

/** Open a page, without claiming to have read anything. */
export function openPage(id: string, at: number): void {
  const p = placeIn(id);
  if (p.at === at && p.t) return;
  put(id, { ...p, at, t: Date.now() });
}

/** Finish a page and open the next. A page counts once, so rereading adds nothing to
 *  the day's words. */
export function finishPage(id: string, at: number, words: number, pages: number): void {
  const p = placeIn(id);
  const fresh = !p.done.includes(at);
  if (fresh) logDay('lesen', words);
  put(id, { at: Math.min(at + 1, pages - 1), done: fresh ? [...p.done, at].sort((a, b) => a - b) : p.done, t: Date.now() });
}

/** The book opened last and not finished, if any. `pagesOf` says how long each is. */
export function openBook(pagesOf: (id: string) => number | undefined): string | undefined {
  return Object.entries(places())
    .filter(([id, p]) => { const n = pagesOf(id); return n !== undefined && p.done.length < n; })
    .sort((a, b) => b[1].t - a[1].t)[0]?.[0];
}

export function useLibrary(): number {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => version, () => version,
  );
}

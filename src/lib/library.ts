// A book of the library, fetched when it is opened. The service worker keeps every
// `/data/` file it has served, so a book opened once reads offline.
import { useEffect, useState } from 'react';
import { ASSISTED, INDEPENDENT } from './coverage.ts';

export interface BookPage { h?: string; p: string[] }
export interface BookText { id: string; pages: BookPage[] }

const base = () => (import.meta.env?.BASE_URL ?? '/');
const held = new Map<string, BookText>();

export async function loadBook(id: string): Promise<BookText> {
  const hit = held.get(id);
  if (hit) return hit;
  const res = await fetch(`${base()}data/library/${id}.json`);
  if (!res.ok) throw new Error(`library ${id}: ${res.status}`);
  const book = await res.json() as BookText;
  held.set(id, book);
  return book;
}

export function useBook(id: string): { book: BookText | undefined; failed: boolean; retry: () => void } {
  const [book, setBook] = useState<BookText | undefined>(() => held.get(id));
  const [failed, setFailed] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    setFailed(false);
    loadBook(id).then((b) => { if (live) setBook(b); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [id, n]);
  return { book, failed, retry: () => setN((x) => x + 1) };
}

/** What a page asks of the reader, from the share of its words they know. The two lines
 *  are coverage.ts's own; under them the advice is what to do, never what the reader is. */
export function pageAdvice(known: number): string {
  if (known >= INDEPENDENT) return 'You can read this page without stopping.';
  if (known >= ASSISTED) return 'Read on, and tap the few words you miss.';
  if (known >= 0.85) return 'Slow reading. Tap as you go, and let some words pass.';
  return 'Hard going for now. Read for the story, or come back in a few weeks.';
}

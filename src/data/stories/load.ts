// The serial's text, one chunk a level, loaded when a unit page opens (2026-11-29).
//
// All six levels come to about 125 KB gzipped. Imported whole, they rode in the Kurs
// chunk, which Heute's Kurs band also loads, and put it at 174 KB against its 64 KB
// budget (`scripts/budget.ts`). The course itself needs only each chapter's index,
// which `uses.ts` carries as `CHAPTERS`; only the reader needs the text.
import { useCallback, useEffect, useState } from 'react';
import type { CEFR } from '../../types.ts';
import type { Story } from './types.ts';

const LOAD: Record<CEFR, () => Promise<Story[]>> = {
  A1: () => import('./a1.ts').then((m) => m.A1),
  A2: () => import('./a2.ts').then((m) => m.A2),
  B1: () => import('./b1.ts').then((m) => m.B1),
  B2: () => import('./b2.ts').then((m) => m.B2),
  C1: () => import('./c1.ts').then((m) => m.C1),
  C2: () => import('./c2.ts').then((m) => m.C2),
};

const loaded = new Map<string, Story>();
const pending = new Map<CEFR, Promise<void>>();

/** Fetch a level's chapters once. A failed fetch (offline, before the chunk was ever
 *  cached) is forgotten, so the next open tries again. */
export function loadChapters(level: CEFR): Promise<void> {
  let p = pending.get(level);
  if (!p) {
    p = LOAD[level]().then((xs) => { for (const s of xs) loaded.set(s.unit, s); });
    pending.set(level, p);
    p.catch(() => pending.delete(level));
  }
  return p;
}

/** A unit's chapter, fetching its level on first use. `story` is undefined until it
 *  arrives; `failed` says the fetch did not (offline, before this level was ever
 *  cached), and `retry` asks again, so a tap is never silently lost. */
export function useChapter(unit: string, level: CEFR): { story?: Story; failed: boolean; retry: () => void } {
  const [, bump] = useState(0);
  const [failed, setFailed] = useState(false);
  const retry = useCallback(() => {
    setFailed(false);
    loadChapters(level).then(() => bump((n) => n + 1), () => setFailed(true));
  }, [level]);
  useEffect(() => { if (!loaded.has(unit)) retry(); }, [unit, retry]);
  return { story: loaded.get(unit), failed, retry };
}

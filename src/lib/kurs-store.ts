// What a learner has done in the course beyond its words (2026-11-28).
//
// A unit has five parts: the film, the chapter of the serial, the lessons, the
// writing task and the unit test. Four of them are already recorded somewhere that
// means something on its own: a film in `lexi.films.v1`, a lesson in the cards'
// FSRS rows, the writing in the journal (`kurs:<unit>`), a test's best in
// `lexi.quiz.v1` under `kurs-<unit>`. Having read a chapter had no home, so this key
// holds it, and since 2026-12-25 the best first pass on a unit's practice sheet.
//
// In the backup (SETTING_KEYS): a learner who restores on a new phone should find
// the chapters they read marked as read. Nothing here is a grade, and nothing reads
// it but the course page.
import { useSyncExternalStore } from 'react';

export const KURS_KEY = 'lexi.kurs.v1';

/** A practice sheet's best first pass: `best` right of `of`, last done at `t`. */
export interface SheetMark { best: number; of: number; t: number }
interface KursState { read: Record<string, number>; uebung: Record<string, SheetMark> }

const listeners = new Set<() => void>();
let version = 0;
const emit = () => { version++; for (const fn of listeners) fn(); };

function load(): KursState {
  try {
    const v = JSON.parse(localStorage.getItem(KURS_KEY) || '{}') as Partial<KursState>;
    const obj = <T,>(x: T | undefined): T | undefined => (x && typeof x === 'object' && !Array.isArray(x) ? x : undefined);
    return { read: obj(v.read) ?? {}, uebung: obj(v.uebung) ?? {} };
  } catch { return { read: {}, uebung: {} }; }
}

export function chapterRead(unit: string): boolean {
  return unit in load().read;
}

export function markChapterRead(unit: string): void {
  const s = load();
  if (s.read[unit]) return;
  s.read[unit] = Date.now();
  try { localStorage.setItem(KURS_KEY, JSON.stringify(s)); } catch { /* quota */ }
  emit();
}

export function sheetMark(unit: string): SheetMark | undefined {
  const m = load().uebung[unit];
  return m && Number.isFinite(m.best) && Number.isFinite(m.of) ? m : undefined;
}

/** File a sheet's first pass. The best share stands, so a worse day takes nothing away. */
export function recordSheet(unit: string, right: number, of: number): void {
  const s = load();
  const was = sheetMark(unit);
  const better = !was || right / of >= was.best / was.of;
  s.uebung[unit] = { best: better ? right : was.best, of: better ? of : was.of, t: Date.now() };
  try { localStorage.setItem(KURS_KEY, JSON.stringify(s)); } catch { /* quota */ }
  emit();
}

/** The journal id a unit's writing task files under, so the journal lists it with
 *  the articles the learner wrote back to. */
export const writingId = (unit: string) => `kurs:${unit}`;

/** The quiz key a unit's test records under (`lexi.quiz.v1`, `<key>:<level>`). */
export const testKey = (unit: string) => `kurs-${unit}`;

/** Re-render on a chapter marked read or a sheet handed in. */
export function useKurs(): number {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => version, () => version,
  );
}

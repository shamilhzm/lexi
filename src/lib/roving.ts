// The arrow keys inside a radio group or a tab list.
//
// Lexi's answer sheets are buttons with `role="radio"`, and a role is a promise about
// the keyboard: one Tab stop for the group, and the arrows move inside it. Without that
// a screen reader says "radio button, use the arrow keys" and the arrows do nothing,
// and one exam part of thirteen letters by ten items was a hundred and thirty Tab stops
// (2026-12-26). The arrows move focus and Space or Enter picks: an answer is always a
// deliberate press, never a side effect of looking.
import type { KeyboardEvent } from 'react';

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Where the arrow goes from `at` among `n`, wrapping; `null` for any other key. */
export function rovingIndex(key: string, at: number, n: number): number | null {
  if (n === 0) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return n - 1;
  const step = STEP[key];
  return step === undefined ? null : (at + step + n) % n;
}

/** `onKeyDown` for the element that holds the radios or tabs. */
export function onRovingKeys(e: KeyboardEvent<HTMLElement>): void {
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role=radio]:not(:disabled), [role=tab]:not(:disabled)')];
  const at = items.indexOf(document.activeElement as HTMLElement);
  if (at < 0) return;
  const to = rovingIndex(e.key, at, items.length);
  if (to === null) return;
  e.preventDefault();
  // Prüfung and a session listen for the arrows on `window`.
  e.stopPropagation();
  items[to].focus();
}

/** The group's one Tab stop: the picked item, or the first while none is. */
export const rovingTab = (picked: boolean, anyPicked: boolean, n: number): 0 | -1 =>
  (picked || (!anyPicked && n === 0) ? 0 : -1);

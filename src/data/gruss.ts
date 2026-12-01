// The part of the day and the greeting for it, on their own *(2026-12-01)*.
//
// The feed's welcome greets a stranger before first paint, and the rest of Jetzt
// (`jetzt.ts`: number words, the named days, the regions) loads with its slot. Kept
// apart so the entry chunk carries six lines and not the calendar.

export type Tageszeit = 'morgen' | 'vormittag' | 'mittag' | 'nachmittag' | 'abend' | 'nacht';

/** The part of the day, as German divides it. *Vormittag* is its own part —
 *  English has no word for the hours between breakfast and lunch. */
export function tageszeit(h: number): Tageszeit {
  if (h >= 5 && h < 9) return 'morgen';
  if (h >= 9 && h < 12) return 'vormittag';
  if (h >= 12 && h < 14) return 'mittag';
  if (h >= 14 && h < 18) return 'nachmittag';
  if (h >= 18 && h < 23) return 'abend';
  return 'nacht';
}

/** How a German says hello at this hour, and the card the greeting is made of.
 *  After midnight nobody says *Guten Abend* to a person still awake, and *Gute
 *  Nacht* is a goodbye, so the small hours get the question instead. */
export function gruss(h: number): { de: string; en: string; term: string } {
  if (h >= 5 && h < 11) return { de: 'Guten Morgen', en: 'Good morning.', term: 'der Morgen' };
  if (h >= 11 && h < 18) return { de: 'Guten Tag', en: 'Hello. Literally, good day.', term: 'der Tag' };
  if (h >= 18) return { de: 'Guten Abend', en: 'Good evening.', term: 'der Abend' };
  return { de: 'Noch wach?', en: 'Still up?', term: 'wach' };
}

// A card's second spellings: the ones that had a card of their own until the 2026-12-25
// merges. Everything that turns a typed or printed word into a card reads this list: the
// matcher (a text that has *Klub*) and the search box (a learner who types it). While it was
// in the matcher alone, *Klub* found nothing in search.

/** Headword → its other accepted spellings, with the plural where it differs, in lower
 *  case. A card's `syn` is not used, because most of it is other words. */
export const OTHER_SPELLINGS: Record<string, string[]> = {
  selbstständig: ['selbständig'],
  'der Club': ['klub', 'klubs'],
  'die Disco': ['disko', 'diskos'],
  'der Whisky': ['whiskey', 'whiskeys'],
};

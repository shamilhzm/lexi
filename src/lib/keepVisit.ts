// The first visit, kept.
//
// The worker keeps what passes through it, and on a first visit it arrives after the page
// has fetched its level's examples, its pictures, the list of recordings and the
// inflection table. Those were never kept, so a learner who went offline after one visit
// had the words and little else. Since 2026-12-25 the examples were asked for again by
// name; since 2026-12-26 the page's own record of what it fetched is the list, so a new
// file cannot be left off it.

/** Of the files this page has fetched, the ones a worker would keep. Pure. */
export function visited(names: string[], root: string): string[] {
  return [...new Set(names.map((n) => n.split('#')[0]))]
    .filter((n) => n.startsWith(`${root}data/`) || n.startsWith(`${root}assets/`));
}

/** Ask again, through the worker, for whatever it does not hold. The browser's own cache
 *  answers, so this costs a check with the server and not a second download. */
export async function keepVisit(): Promise<void> {
  const root = new URL(import.meta.env.BASE_URL || '/', location.href).href;
  for (const url of visited(performance.getEntriesByType('resource').map((e) => e.name), root)) {
    try { if (!(await caches.match(url))) await (await fetch(url)).arrayBuffer(); } catch { /* the next visit keeps it */ }
  }
}

// Everything Lexi teaches, on this device, in one deliberate step.
//
// The service worker keeps what a learner has *visited*: the boot set on install,
// then each detail level, lazy screen and dictionary shard the first time it is
// asked for. That is the right default — nobody pays for a screen they never open
// — and it is the wrong answer to "I am about to get on a plane". A learner who
// placed at A2 and went offline had no examples for B1, no text scanner if they
// had never opened it, and a dictionary holding only the pages they had looked
// up (*added 2026-11-10*).
//
// So this fetches the rest on request. It does not cache anything itself: every
// URL goes through `fetch`, the worker's cache-first handler stores the answer,
// and one copy of the caching rules stays in `public/sw.js`. Without a worker
// (dev, or a browser that refused it) the fetches still succeed and simply are not
// kept — which is why the result is read back from `caches`, not from the fetches.
//
// Three sizes, because they are different promises:
//
//   the words        every card's examples and definitions, the inflection table,
//                    the pictograms and the Heftskizzen, the library's 18 books, and the
//                    screens, chapters, films, sheets and papers that load on demand
//   the dictionary   the 93,046-headword lookup layer, 232 shards
//   the recordings   people saying the words, one small file each (lib/voice.ts,
//                    2026-12-22). `VOICE_MB` is their size, held to the files by a test.
//
// Gzipped as a host serves them: **3.7 MB** for the words, the books, the chapters, the
// films and the papers (the 2026-12-25 build), **4.40 MB** for the dictionary (2026-11-14,
// 19.8 MB once stored). The first labels
// on the buttons said 2 and 29, which were a guess and a `du`.
import { VOICE_LEVELS, clipUrls } from './voice.ts';

export interface OfflineOptions { dictionary: boolean; voice?: boolean }
export interface OfflineProgress { done: number; total: number }
export interface OfflineResult {
  fetched: number;
  failed: number;
  /** How many of the data files are in Cache Storage afterwards — the claim the
   *  screen makes. `null` where the browser has no Cache Storage to ask. */
  kept: number | null;
  /** The data files asked for, so `kept` has a denominator. */
  wanted: number;
  persisted: boolean | null;
}

const DETAIL_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
const PICTO = ['index.json', 'A1.json', 'A2.json'] as const;
/** The pictures, one file per level that has any (`scripts/heft/build.ts`). */
const HEFT = ['index.json', 'A1.json', 'A2.json'] as const;
/** The library, one file a book. Held to `library-index.ts` by the walk in
 *  `offline.test.ts`; the shelf itself stays out of the chunk Settings loads. */
const BOOKS = [
  'betrachtung', 'effi', 'geheimnis', 'gott', 'heidi', 'hungerkuenstler', 'immensee',
  'landarzt', 'maerchen', 'prozess', 'psychoanalyse', 'regentrude', 'relativitaet',
  'schimmelreiter', 'tonio', 'urteil', 'venedig', 'verwandlung',
] as const;
/** What the recordings weigh, for the button, and whose words they are. */
export const VOICE_MB = 19;
export { VOICE_LEVELS };
const KEY = 'lexi.offline.v1';

/** The data URLs a complete offline copy needs beyond the boot set. Pure, so the
 *  list can be tested against what is actually in `public/data/`. */
export function offlineUrls(base: string, opts: OfflineOptions & { shards?: number; clips?: string[] }): string[] {
  const d = `${base}data/`;
  const out = [
    ...DETAIL_LEVELS.map((l) => `${d}detail/${l}.json`),
    `${d}inflections.json`,
    `${d}provenance.json`,
    `${d}transfer.json`,
    ...PICTO.map((f) => `${d}picto/${f}`),
    ...HEFT.map((f) => `${d}heft/${f}`),
    ...BOOKS.map((b) => `${d}library/${b}.json`),
    ...VOICE_LEVELS.map((l) => `${d}voice/${l}.json`),
    `${d}lex/index.json`,
  ];
  if (opts.dictionary) for (let i = 0; i < (opts.shards ?? 0); i++) out.push(`${d}lex/${i}.json`);
  if (opts.voice) out.push(...(opts.clips ?? []));
  return out;
}

/** The screens and texts that are separate chunks. Importing one is how its file is
 *  fetched (and so cached); the modules themselves are discarded.
 *
 *  Until 2026-12-25 this was four entries written from memory, and the button said
 *  "nothing is missing offline" while every chapter, film and exam paper was. The list is
 *  now held to the source: `offline.test.ts` walks every `import()` in `src/`. */
const LAZY: (() => Promise<unknown>)[] = [
  () => import('../views/Settings.tsx'),
  () => import('../components/SearchSheet.tsx'),
  () => import('../views/TextGaps.tsx'),
  () => import('../views/Exam.tsx'),
  () => import('../views/Kurs.tsx'),
  () => import('../views/Plan.tsx'),
  () => import('../views/Library.tsx'),
  () => import('../views/Konnektoren.tsx'),
  () => import('../views/Hinhoeren.tsx'),
  // The world brief's text needs the network on the day; its screens must not.
  () => import('../components/brief/BriefSlot.tsx'),
  () => import('../components/brief/BriefLayer.tsx'),
  () => import('../components/JetztSlot.tsx'),
  () => import('../components/WortbauSlot.tsx'),
  () => import('../films/films.ts'),
  // What each of these loads in turn: a chapter file and a practice sheet a level, and
  // the twelve exam papers.
  () => import('../data/stories/load.ts').then((m) => Promise.all(DETAIL_LEVELS.map(m.loadChapters))),
  () => import('../data/uebungen/load.ts').then((m) => Promise.all(DETAIL_LEVELS.map(m.loadSheets))),
  () => import('./exam.ts').then((m) => Promise.all(m.PAPERS.map((p) => p.load()))),
];
const lazyScreens = (): Promise<unknown>[] => LAZY.map((f) => f());

export interface OfflineRecord { at: string; dictionary: boolean; voice?: boolean; sha: string }

/** What the last completed download covered, or null. Device state, not learner
 *  state: deliberately absent from the backup, because a restore onto another
 *  phone has not downloaded anything. */
export function offlineRecord(): OfflineRecord | null {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) || 'null') as OfflineRecord | null;
    return r && typeof r.at === 'string' ? r : null;
  } catch { return null; }
}

/** Fetch everything, six at a time. Never throws: a failed file is counted and
 *  the rest carry on, because 231 of 232 shards is worth having on a bad
 *  connection. Only a run with no failures is recorded as complete. */
export async function downloadOffline(
  opts: OfflineOptions,
  sha: string,
  onProgress: (p: OfflineProgress) => void = () => {},
  signal?: AbortSignal,
): Promise<OfflineResult> {
  const base = import.meta.env.BASE_URL || '/';
  let shards = 0;
  if (opts.dictionary) {
    try {
      const m = await fetch(`${base}data/lex/index.json`).then((r) => (r.ok ? r.json() : null)) as { bounds?: unknown[] } | null;
      shards = m?.bounds?.length ?? 0;
    } catch { /* counted as a failure below, when index.json is fetched again */ }
  }
  const clips = opts.voice ? await clipUrls() : [];
  const urls = offlineUrls(base, { ...opts, shards, clips });
  const screens = lazyScreens();
  const total = urls.length + screens.length;
  // Asked for the recordings and could not learn which there are: that is a failure too.
  let done = 0, failed = opts.voice && !clips.length ? 1 : 0;
  const tick = () => onProgress({ done: ++done, total });

  await Promise.all(screens.map((p) => p.then(tick, () => { failed++; tick(); })));

  let next = 0;
  const worker = async () => {
    while (next < urls.length && !signal?.aborted) {
      const url = urls[next++];
      try {
        const r = await fetch(url, { signal });
        if (!r.ok) failed++;
        else await r.arrayBuffer();     // drain it: a body left unread may never be stored
      } catch { failed++; }
      tick();
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));

  // Ask the browser not to evict this origin. It already holds the learner's
  // history; now it also holds the thing that makes that history usable offline.
  let persisted: boolean | null = null;
  try { persisted = (await navigator.storage?.persist?.()) ?? null; } catch { /* unsupported */ }

  // **Report what is on the device, not what was downloaded.** With no worker in
  // control — a dev server, a private window, a browser that refused it — every
  // fetch above succeeds and nothing is kept, and "Words on this device" would
  // be false in exactly the case the learner most needs it to be true.
  let kept: number | null = null;
  if (typeof caches !== 'undefined') {
    try {
      const hits = await Promise.all(urls.map((u) => caches.match(u).then((r) => !!r, () => false)));
      kept = hits.filter(Boolean).length;
    } catch { kept = null; }
  }

  if (!failed && !signal?.aborted && kept === urls.length) {
    // What this build had already put here is still here, so one button never forgets
    // what another one fetched.
    const had = offlineRecord();
    const same = had?.sha === sha ? had : null;
    const record: OfflineRecord = {
      at: new Date().toISOString(), sha,
      dictionary: opts.dictionary || !!same?.dictionary, voice: !!opts.voice || !!same?.voice,
    };
    try { localStorage.setItem(KEY, JSON.stringify(record)); }
    catch { /* a full or blocked localStorage loses the label, not the download */ }
  }
  return { fetched: total - failed, failed, kept, wanted: urls.length, persisted };
}

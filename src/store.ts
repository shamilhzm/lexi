// Local-first store: FSRS card state per word, persisted to localStorage.
// Exposes a tiny pub/sub so React can subscribe via useSyncExternalStore.
// Adds a CEFR level filter and group/sector/all scoped stats + sessions.
import { WORDS, WORDS_BY_SECTOR, SECTORS, SECTOR_GROUP, SECTOR_FINEGROUP, GROUP_SECTORS, BY_ID, registerWords, USER_WORDS_KEY } from './data/index.ts';
import { byFrequency } from './lib/freq.ts';
import { ID_MAP } from './data/idmap.ts';
import { emptyCard, schedule, reviveCard, isDue, setRetention, retrievability, State, Rating, type Card, type Grade } from './srs.ts';
import { idbGet, idbSet, idbReady, idbUpdate, idbSetMany } from './lib/idb.ts';
import { logReview, dropLastReview, loadLedger, replaceLedger, type ReviewEvent } from './lib/ledger.ts';
import type { Word, GroupStat, SectorStat, Target, CEFR } from './types.ts';
import { ALL_LEVELS } from './types.ts';
import { FOCUS, visibleMode } from './lib/focus.ts';
import { plan, newPerDay, studyDays } from './lib/plan-store.ts';
import type { Region } from './data/jetzt.ts';

const CARDS_KEY = 'lexi.cards.v1';
const VISITS_KEY = 'lexi.visits.v1';
const MISS_KEY = 'lexi.miss.v1';
const ATTEMPT_KEY = 'lexi.attempts.v1';
const LEVELS_KEY = 'lexi.levels.v1';
const DRILLMODES_KEY = 'lexi.drillmodes.v1';
const NEW_PER_DAY = 24;
const PACE_KEY = 'lexi.pace.v1';
// After a gap, FSRS marks *everything* overdue at once; serving it all in one
// briefing ("312 cards queued") is the classic SRS rage-quit moment. Cap the
// day at the oldest-due slice — FSRS tolerates the extra delay by design — and
// report the true backlog so Today can frame it honestly (UX-PATHS F2).
const DAILY_DUE_CAP = 60;

// ---- daily pace ----------------------------------------------------------
// The two caps above are good defaults and were also a ceiling: a learner with an
// exam in three weeks could not ask for more work, and one coming back from a
// long gap could not ask for less. FSRS does not care — it tolerates delay by
// design and a bigger new-card budget only front-loads what it would schedule
// anyway — so this is a preference, not a scheduling parameter.
export type Pace = 'gentle' | 'steady' | 'intense';
/** New cards per day, and how much of the due backlog one day serves. */
export const PACE: Record<Pace, { fresh: number; due: number; label: string }> = {
  gentle:  { fresh: 10, due: 30,  label: 'Gentle' },
  steady:  { fresh: NEW_PER_DAY, due: DAILY_DUE_CAP, label: 'Steady' },
  intense: { fresh: 50, due: 150, label: 'Intense' },
};
export function pace(): Pace {
  // Hidden under focus (lib/focus.ts): the default applies and the stored choice
  // waits, untouched, for the day the setting comes back.
  if (!FOCUS.tuning) return 'steady';
  const v = localStorage.getItem(PACE_KEY);
  return v === 'gentle' || v === 'intense' ? v : 'steady';
}
/** The day's two caps: the plan's when the learner has one, the pace's otherwise.
 *
 *  **A plan lifts the ceiling** *(2026-12-25)*. Hidden at *steady*, the pace meets about
 *  2,000 cards in a year, so a learner who came for more could not have it however long
 *  they sat (`scripts/corpus/path50k-load.ts`). With a plan the new words are what its
 *  date asks for, and every due review is served: a review the scheduler asked for and
 *  the app withheld is the one thing that makes a fast pace fail. */
function dayCaps(): { fresh: number; due: number } {
  const g = planGoal();
  return g ? { fresh: g.perDay, due: Infinity } : PACE[pace()];
}

/** What the plan asks of today, or null without one (or once its date has passed).
 *  `left` counts the words from the learner's level to the goal that are still unmet at
 *  the start of today, so the day's figure does not shrink as the day is worked off. */
export function planGoal(): { perDay: number; left: number; goal: Goal } | null {
  const p = plan(), g = p && goal();
  if (!p || !g) return null;
  const today = todayKey();
  if (studyDays(today, g.date, p.week) <= 0) return null;
  const left = unmetTo(g.level) + introducedToday();
  return { perDay: newPerDay(left, today, g.date, p.week), left, goal: g };
}

/** Words of one level not yet met. */
export function unmetAt(level: CEFR): number {
  return WORDS.reduce((n, w) => n + (w.level === level && statusOf(w.id) === 'new' ? 1 : 0), 0);
}
/** Words not yet met, from the level the learner is working at up to `level`. */
function unmetTo(level: CEFR): number {
  return ALL_LEVELS.slice(ALL_LEVELS.indexOf(studyLevel()), ALL_LEVELS.indexOf(level) + 1).reduce((n, l) => n + unmetAt(l), 0);
}

export function setPace(p: Pace) {
  try { localStorage.setItem(PACE_KEY, p); } catch { /* */ }
  emit();
}

// ---- the course ------------------------------------------------------------
// The one thing the course remembers: which films a learner has watched. It is
// their own history, so it is in the backup (SETTING_KEYS). There is no C1 track
// setting — the course integrates Beruf and Hochschule into one line by design
// (docs/COURSE.md), so there is nothing to choose and nothing to store.
const FILMS_KEY = 'lexi.films.v1';

export function filmsSeen(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(FILMS_KEY) || '[]') as string[]); } catch { return new Set(); }
}
export function markFilmSeen(id: string): void {
  const seen = filmsSeen();
  if (seen.has(id)) return;
  seen.add(id);
  try { localStorage.setItem(FILMS_KEY, JSON.stringify([...seen])); } catch { /* */ }
  emit();
}

// ---- persistence ---------------------------------------------------------
// Progress state — FSRS cards, blind-spot misses, and visit days — lives in
// IndexedDB (src/lib/idb.ts), held in memory here as the synchronous source of
// truth and written through on change. hydrate() loads it once before first
// render, migrating any pre-existing localStorage data on first run. Settings
// (levels, theme, retention, …) stay in localStorage: they're tiny and some are
// read pre-paint by the theme bootstrap in index.html.
const live = new Map<string, Card>();
let misses: MissEvent[] = [];
let attempts: AttemptEvent[] = [];
let visits: string[] = [];

let version = 0;
const listeners = new Set<() => void>();
function emit() { version++; listeners.forEach((l) => l()); }
/** Tell every subscriber the lexicon itself changed — not a card's schedule but
 *  the card data. `data/detail.ts` calls this after attaching examples and
 *  definitions, so surfaces that rendered without them re-render with them. */
export function notifyLexiconChanged() { emit(); }

function cardsObject(): Record<string, Card> {
  const obj: Record<string, Card> = {};
  live.forEach((c, id) => (obj[id] = c));
  return obj;
}
// Writing progress is debounced, because `cardsObject()` copies the ENTIRE card
// map and `review()` fires on every grade. That is fine at 200 cards and not fine
// later: a mature learner holds a card per word plus a `gym:<mode>:<wordId>` card
// per eligible drill mode (seven of them) plus `gex:` exercises — tens of
// thousands of entries, rebuilt and structured-cloned once per keystroke, on a
// phone, mid-session.
//
// The trailing window is short enough that a normal grade-to-grade gap still
// writes, and the flush handlers below guarantee the one case that actually
// matters — the learner leaving — is never lost. `live` stays the synchronous
// source of truth throughout, so nothing reads a stale value in the meantime.
const PERSIST_DEBOUNCE_MS = 400;
let persistTimer: ReturnType<typeof setTimeout> | null = null;

// ---- the write guard -------------------------------------------------------
// `live` starts empty and is only the learner's history once hydrate() has read
// it. Three routine paths used to write it before that, or after it stopped being
// the truth, and every one of them replaced a real history with a shorter one:
//
//   1. **Before hydrate.** The post-deploy auto-reload, or a learner who switches
//      away during the splash, fires `visibilitychange`/`pagehide` while `live` is
//      still `{}` — and `flushCards` wrote `{}`.
//   2. **A boot that could not open IndexedDB.** The read falls back to
//      localStorage (empty for everyone past the one-time migration), hydrate
//      succeeds with nothing, and the first grade wrote a one-card map into the
//      IndexedDB that a blocking tab had just released.
//   3. **After a restore.** `importData` writes the backup, then the app reloads —
//      and the reload's `pagehide` flushed the *old* in-memory map over it.
//
// Found by reading the code (panel review, 2026-09-25), not by a report — which is
// the point: a local-first app holds the only copy, and nobody reports a loss they
// cannot see. The rule is now structural: nothing is written until hydrate() has
// read, a degraded boot writes to localStorage only, a restore stops all writes
// until the reload, and a card map smaller than the one hydrate() loaded is never
// written at all (nothing in the app removes a stored card; undo only removes a
// card created in the same session).
let writable = false;
let localOnly = false;
let floor = 0;

function writeKV(key: string, value: unknown) {
  if (!writable) return;
  if (localOnly) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota */ }
    return;
  }
  idbSet(key, value);
}

// ---- two tabs ---------------------------------------------------------------
// Every tab used to write its **whole** in-memory map, on every grade and every
// time it was hidden or closed. Two tabs open, and closing the idle one put back
// the map it loaded at boot: the other tab's grades were gone, and so was a
// restore made in the other tab (persona pass, 2026-11-20). Nothing coordinated
// tabs, and the floor guard could not see it: both maps were the same size.
//
// Now a tab writes only the cards **it** changed, merged into what is stored
// inside one IndexedDB transaction (`idbUpdate`), which the browser runs one at a
// time across tabs. A tab that changed nothing writes nothing, and cards another
// tab stored are read back into this one as it writes.
/** Keys a boot without IndexedDB left in localStorage, until they are merged back. */
const leftovers = new Set<string>();
const settled = (key: string) => { if (leftovers.delete(key)) localStorage.removeItem(key); };

/** Cards this tab changed and has not yet written; `null` is an undo to New. */
const changed = new Map<string, Card | null>();
const touched = (id: string) => changed.set(id, live.get(id) ?? null);
/** Batches handed to IndexedDB that it has not confirmed yet, oldest first. */
const inFlight = new Set<Map<string, Card | null>>();

function writeCards() {
  if (!writable || changed.size === 0) return;
  if (live.size < floor) {
    console.warn(`[lexi] refused to write ${live.size} cards over the ${floor} loaded at boot`);
    return;
  }
  if (localOnly) {
    // The degraded boot has no transaction to merge in; it keeps the old rule.
    changed.clear();
    try { localStorage.setItem(CARDS_KEY, JSON.stringify(cardsObject())); } catch { /* quota */ }
    return;
  }
  const delta = new Map(changed);
  changed.clear();
  inFlight.add(delta);
  let absorbed = 0;
  idbUpdate<Record<string, Card>>(CARDS_KEY, (stored) => {
    const out: Record<string, Card> = stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
    for (const [id, c] of delta) { if (c) out[id] = c; else delete out[id]; }
    // What another tab stored since this one loaded. Compared on `reps` and
    // `due`, which every grade moves, so an unchanged card costs two reads.
    for (const id of Object.keys(out)) {
      if (delta.has(id) || changed.has(id)) continue;
      const theirs = out[id];
      const mine = live.get(id);
      if (mine && mine.reps === theirs?.reps && new Date(mine.due).getTime() === new Date(theirs.due).getTime()) continue;
      try { live.set(id, reviveCard({ ...theirs })); absorbed++; } catch { /* corrupt row: leave it */ }
    }
    return out;
  }).then(() => {
    inFlight.delete(delta);
    // The stash can hold a later batch than this one, so it goes when all have landed.
    if (inFlight.size === 0 && changed.size === 0) settled(CARDS_KEY);
    if (absorbed) emit();
  }, () => {
    inFlight.delete(delta);
    // Keep the change for the next write rather than dropping a grade.
    for (const [id, c] of delta) if (!changed.has(id)) changed.set(id, c);
  });
}

/** Put unsaved cards where the next boot will find them, without waiting.
 *
 *  A page that is closing gets no more callbacks, and `idbUpdate` needs one between
 *  its read and its write: a grade given in the last 400 ms before a tab closed was
 *  never stored (found by `scripts/e2e/journeys.ts`, 2026-12-26). localStorage is
 *  written before the call returns. `adoptLeftovers` merges it at the next boot, and
 *  the write below removes it if it does get to finish.
 *
 *  A batch already handed to IndexedDB is unsaved too, until it is confirmed: leaving
 *  between its read and its write dropped it, with `changed` empty and nothing stashed
 *  (2026-12-27). */
function stashCards() {
  if (!writable || localOnly) return;
  const unsaved = new Map([...inFlight, changed].flatMap((batch) => [...batch]));
  if (unsaved.size === 0) return;
  try {
    const kept = JSON.parse(localStorage.getItem(CARDS_KEY) || '{}') as Record<string, Card>;
    for (const [id, c] of unsaved) { if (c) kept[id] = c; else delete kept[id]; }
    localStorage.setItem(CARDS_KEY, JSON.stringify(kept));
    leftovers.add(CARDS_KEY);
  } catch { /* quota: the write below is still tried */ }
}

function flushCards() {
  if (persistTimer !== null) { clearTimeout(persistTimer); persistTimer = null; }
  stashCards();
  writeCards();
}

/** Write any debounced grade now. The Mac app calls this before it quits: quitting
 *  an app fires neither `visibilitychange` nor `pagehide`, so the last 400 ms of
 *  grades would otherwise die with the window (lib/shell.ts). */
export function flushProgress(): void { flushCards(); }

function persistCards() {
  if (persistTimer !== null) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => { persistTimer = null; writeCards(); }, PERSIST_DEBOUNCE_MS);
}

// Backgrounding a tab on mobile can be the last code that runs before the page is
// discarded, so a pending write has to land here. `visibilitychange` is the
// reliable one; `pagehide` covers the bfcache path. Guarded for the Node test env.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushCards(); });
}
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushCards);
}
// ---- the three logs, two tabs ------------------------------------------------
// The blind-spot log, the attempt log and the visit days were still written
// **whole** after the card map stopped being (persona pass, 2026-11-20): two tabs
// open, and each write put back that tab's copy, dropping every miss and every
// visit the other had logged since it loaded. Lower stakes than a grade, the same
// shape of loss. Each log now appends what this tab added to what is stored, in
// one transaction, and reads the merged log back. A degraded boot keeps the old
// rule, as the card map does.
const MISS_CAP = 800;
const ATTEMPT_CAP = 4000;
const unwritten: Record<string, unknown[]> = { [MISS_KEY]: [], [ATTEMPT_KEY]: [], [VISITS_KEY]: [] };

/** Append this tab's new entries to the stored log, keep the newest `cap`, and
 *  hand the merged log back with anything logged while the write was in flight. */
function appendLog<T>(key: string, whole: T[], cap: number, id: (e: T) => string,
  order: (a: T, b: T) => number, adopt: (all: T[]) => void) {
  const queue = unwritten[key] as T[];
  if (!writable || queue.length === 0) return;
  if (localOnly) { queue.length = 0; writeKV(key, whole); return; }
  const batch = queue.splice(0);
  let merged: T[] | null = null;
  idbUpdate<T[]>(key, (stored) => {
    const base = Array.isArray(stored) ? stored : [];
    const have = new Set(base.map(id));
    const out = base.concat(batch.filter((e) => !have.has(id(e)))).sort(order);
    merged = out.length > cap ? out.slice(-cap) : out;
    return merged;
  }).then(() => {
    settled(key);
    if (!merged) return;
    const later = queue.slice();
    adopt(later.length ? merged.concat(later) : merged);
  }, () => { queue.unshift(...batch); });
}

const byAt = (a: { at: number }, b: { at: number }) => a.at - b.at;
const missId = (e: MissEvent) => `${e.at}|${e.tag}|${e.term ?? ''}|${e.chose ?? ''}`;
function persistMisses() { appendLog(MISS_KEY, misses, MISS_CAP, missId, byAt, (all) => { misses = all; }); }
function persistAttempts() { appendLog(ATTEMPT_KEY, attempts, ATTEMPT_CAP, (e: AttemptEvent) => `${e.at}|${e.tag}`, byAt, (all) => { attempts = all; }); }
function persistVisits() {
  appendLog(VISITS_KEY, visits, Infinity, (d: string) => d, (a, b) => (a < b ? -1 : a > b ? 1 : 0), (all) => { visits = all; });
}

export function subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn); }
export function getVersion() { return version; }

// ---- card-level events ---------------------------------------------------
// `subscribe` says *something* changed and hands back a version integer, which
// is exactly right for the aggregates every view reads. It is not enough for a
// consumer that has to animate one card: the brain map lights the neuron you
// just graded, and it cannot find it by diffing 7,394 of them.
//
// Deliberately narrow, and deliberately not a general event bus — one shape,
// fired from the two functions that can change a card.

/** `grade` is null on an undo. `before`/`after` are the FSRS records either
 *  side of the change; `after` is undefined when an undo returns a card to New. */
export interface CardEvent {
  id: string;
  grade: Grade | null;
  before: Card | undefined;
  after: Card | undefined;
  at: number;
  undo: boolean;
}

const cardListeners = new Set<(e: CardEvent) => void>();

/** Subscribe to individual card changes. Returns an unsubscribe. */
export function onCardEvent(fn: (e: CardEvent) => void) {
  cardListeners.add(fn);
  return () => { cardListeners.delete(fn); };
}

function emitCard(e: CardEvent) {
  // A listener that throws must not take the session down with it — this fires
  // from inside `review`, which is the primary study loop.
  for (const fn of cardListeners) {
    try { fn(e); } catch { /* a display listener is never load-bearing */ }
  }
}

/** Load one key from IndexedDB, migrating a legacy localStorage value on first
 *  run (then dropping the localStorage copy so IDB becomes the single source). */
async function loadKV<T>(key: string, fallback: T): Promise<T> {
  const fromIdb = await idbGet<T>(key);
  if (fromIdb !== undefined) return fromIdb;
  try {
    const legacy = localStorage.getItem(key);
    if (legacy != null) {
      const parsed = JSON.parse(legacy) as T;
      // Rejects where `idbSet` falls back to localStorage: the line after it would
      // then have deleted the copy the fallback had just written (2026-12-26).
      try { await idbSetMany([[key, parsed]]); localStorage.removeItem(key); }
      catch { localOnly = true; /* it stays where it is, and so does this session */ }
      return parsed;
    }
  } catch { /* corrupt legacy — ignore */ }
  return fallback;
}

/** Carry stored schedules across a corpus correction that renamed or merged
 *  card ids (see scripts/corpus/casefix.ts). Without this, fixing a headword
 *  would silently reset that card to new. Where both ids carry a schedule the
 *  more-practised one wins. Runs on every hydrate and is a no-op once the old
 *  ids are gone. */
function migrateIds(): number {
  let moved = 0;
  for (const [from, to] of Object.entries(ID_MAP)) {
    const old = live.get(from);
    if (!old) continue;
    live.delete(from);
    const cur = live.get(to);
    if (!cur || old.reps > cur.reps) live.set(to, old);
    touched(from); touched(to);
    moved++;
  }
  return moved;
}

// **`gex:*` and `gram:*` cards are left where they are.** The 2026-09-05 refocus
// removed the grammar syllabus, so nothing reads those schedules any more — but a
// local-first app holds the only copy of what a learner built, and deleting rows
// because a feature moved is exactly the betrayal commitment 2 forbids. They are
// inert, they cost a few kilobytes, and if the syllabus ever returns they are
// still correct. Nothing here writes to them.

/** Grades given before the stored history arrived (main.tsx paints after a budget). */
let early: { id: string; grade: Grade; at: number }[] = [];

/** Merge back what a boot without IndexedDB saved to localStorage.
 *
 *  Such a boot writes there and nowhere else, and the next good boot read only
 *  IndexedDB: a whole session's grades stayed on the disk and were never seen again
 *  (2026-12-26). The more-practised card wins, the rule `migrateIds` uses, so a word
 *  the bad boot took for new cannot replace its real schedule. */
function adoptLeftovers() {
  const stored = <T>(key: string): T | null => {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    try { return JSON.parse(raw) as T; } catch { return null; }
  };
  const cards = stored<Record<string, unknown>>(CARDS_KEY);
  if (cards && typeof cards === 'object' && !Array.isArray(cards)) {
    leftovers.add(CARDS_KEY);
    for (const [was, row] of Object.entries(cards)) {
      const id = ID_MAP[was] ?? was;
      let card: Card;
      try { card = reviveCard(row); } catch { continue; }
      if (card.reps > (live.get(id)?.reps ?? 0)) { live.set(id, card); touched(id); }
    }
    if (changed.size === 0) settled(CARDS_KEY);
  }
  for (const key of [MISS_KEY, ATTEMPT_KEY, VISITS_KEY]) {
    const rows = stored<unknown[]>(key);
    if (!Array.isArray(rows)) continue;
    leftovers.add(key);
    const good = rows.filter((r) => typeof r === 'string' || (!!r && typeof r === 'object' && 'tag' in r));
    if (good.length) unwritten[key].unshift(...good); else settled(key);
  }
}

let hydrated = false;
/** Hydrate progress state from IndexedDB (with one-time localStorage migration).
 *  Call once, awaited, before the app first renders. Idempotent. */
export async function hydrate(): Promise<void> {
  if (hydrated) return;
  // Asked first: `open()` is memoised, so the reads below reuse this connection.
  localOnly = !(await idbReady());
  const [cards, m, att, vis] = await Promise.all([
    loadKV<Record<string, unknown>>(CARDS_KEY, {}),
    loadKV<MissEvent[]>(MISS_KEY, []),
    loadKV<AttemptEvent[]>(ATTEMPT_KEY, []),
    loadKV<string[]>(VISITS_KEY, []),
  ]);
  live.clear();
  // Whatever was graded before this line was scheduled against an empty map, so a word
  // with a year behind it was marked as brand new and would have been written over its
  // own history (2026-12-26). The grades themselves are real: they are replayed below.
  changed.clear();
  for (const id of Object.keys(cards)) { try { live.set(id, reviveCard(cards[id])); } catch { /* skip corrupt */ } }
  const moved = migrateIds();
  // A merge in the id map can legitimately shrink the map, so the floor is taken
  // after it; from here on the map only grows.
  floor = live.size;
  writable = true;
  if (!localOnly) adoptLeftovers();
  for (const e of early) {
    live.set(e.id, schedule(live.get(e.id) ?? emptyCard(), e.grade, new Date(e.at)));
    touched(e.id);
  }
  early = [];
  if (moved || changed.size) persistCards();
  misses = Array.isArray(m) ? m : [];
  // Absent for every learner who existed before the attempt log; an empty array
  // is the correct starting state and `missStats` falls back to count ranking
  // until it fills.
  attempts = Array.isArray(att) ? att : [];
  visits = Array.isArray(vis) ? vis : [];
  // Logged before the history arrived, or left by a boot without IndexedDB. Visits
  // first: the study days below are seeded from them.
  const tagged = (e: { tag: string } | null) => typeof e?.tag === 'string';
  misses = misses.concat(unwritten[MISS_KEY] as MissEvent[]).filter(tagged);
  attempts = attempts.concat(unwritten[ATTEMPT_KEY] as AttemptEvent[]).filter(tagged);
  visits = [...new Set(visits.concat(unwritten[VISITS_KEY] as string[]))].filter((d) => typeof d === 'string').sort();
  persistMisses(); persistAttempts(); persistVisits();
  migrateStudyDays();
  hydrated = true;
  if (pendingBoot.visit) recordVisit();
  if (pendingBoot.snapshot) recordSnapshot();
  pendingBoot.visit = pendingBoot.snapshot = false;
  // main.tsx paints without waiting past its budget, so the first screen may be
  // drawn from an empty map; this is what tells it the history arrived.
  emit();
}
const pendingBoot = { visit: false, snapshot: false };

// ---- which drills a session may contain ----------------------------------
// "Sometimes I just want to casually flick through new words." A mixed session
// interleaves flips with generated drills, which is the right default and the
// wrong thing when the learner wants to browse — and there was no way to say so.
//
// Two deliberate differences from the CEFR filter:
//
//   * **Empty is allowed, and it is the point.** The level filter refuses to empty
//     because a session with no levels has nothing to serve; a session with no
//     drills is a perfectly good flip-only session, which is the case this exists
//     for.
//   * **It governs sessions, not the gym.** `eligibleModes` answers "can this word
//     carry this drill?", a fact about the word; this answers "do I want it in my
//     session", a preference. Opening Kasus from the Fundamentals gym still drills
//     Kasus — you asked for it by name.
//
// Stored as the *excluded* set rather than the included one, so a mode added to
// the app later is on by default for everyone instead of silently missing for
// every learner who ever touched this screen.
function loadOffModes(): Set<string> {
  try {
    const a = JSON.parse(localStorage.getItem(DRILLMODES_KEY) || 'null');
    if (Array.isArray(a)) return new Set(a as string[]);
  } catch { /* */ }
  return new Set();
}
let offModes = loadOffModes();

/** Drill modes the learner has switched **off** for mixed sessions. */
export function mutedModes(): Set<string> { return offModes; }
/** Is this drill mode allowed into a mixed session?
 *
 *  Under focus (lib/focus.ts) the toggles are not on screen, and a preference
 *  nobody can see or change is not a preference — so the defaults apply: every
 *  visible mode is on. The stored mutes are kept for the day the toggles return. */
export function modeEnabled(m: string): boolean {
  if (!FOCUS.grammar) return visibleMode(m);
  return !offModes.has(m);
}

export function toggleDrillMode(m: string) {
  const next = new Set(offModes);
  if (next.has(m)) next.delete(m); else next.add(m);
  offModes = next;
  try { localStorage.setItem(DRILLMODES_KEY, JSON.stringify([...next])); } catch { /* */ }
  emit();
}

/** Turn every drill on (`[]`) or off (`all`) in one move — the two ends learners
 *  actually reach for. */
export function setAllDrillModes(all: string[], on: boolean) {
  offModes = on ? new Set() : new Set(all);
  try { localStorage.setItem(DRILLMODES_KEY, JSON.stringify([...offModes])); } catch { /* */ }
  emit();
}

// ---- CEFR level filter ---------------------------------------------------
function loadLevels(): Set<CEFR> {
  try {
    const a = JSON.parse(localStorage.getItem(LEVELS_KEY) || 'null');
    const known = Array.isArray(a) ? ALL_LEVELS.filter((l) => a.includes(l)) : [];
    if (known.length) return new Set(known);
  } catch { /* */ }
  return new Set(ALL_LEVELS);
}
let levelFilter = loadLevels();
export function levels(): Set<CEFR> { return levelFilter; }
export function toggleLevel(l: CEFR) {
  const next = new Set(levelFilter);
  if (next.has(l)) next.delete(l); else next.add(l);
  if (next.size === 0) return; // never empty
  setLevels(next);
}
/** Replace the whole CEFR filter (ignored if empty). */
export function setLevels(next: Set<CEFR>) {
  if (next.size === 0) return;
  levelFilter = next;
  try { localStorage.setItem(LEVELS_KEY, JSON.stringify([...next])); } catch { /* */ }
  emit();
}
const inLevels = (w: Word) => levelFilter.has(w.level);

/** Open the levels of a lesson the learner chose to study.
 *
 *  Placement sets the filter to the levels up to its own, and the course is open at
 *  every level. A learner placed at A1 who went on to the A2 units met A2 words that
 *  *Heute* then never brought back: its reviews are drawn from the filter, and nothing
 *  widened it *(found 2026-12-25)*. Studying a lesson is a later and plainer
 *  instruction than the placement was. Narrowing the filter afterwards still holds. */
export function includeLevels(ids: readonly string[]): void {
  const add = ids.map((id) => BY_ID.get(id)?.level).filter((l): l is CEFR => !!l && !levelFilter.has(l));
  if (add.length) setLevels(new Set([...levelFilter, ...add]));
}

/** The levels *Heute* takes new words from first: the unbroken run up from the lowest
 *  one in the filter. A C1 lesson studied out of curiosity adds C1 for its reviews, and
 *  must not start serving an A1 learner C1 words. */
function climbing(): Set<CEFR> {
  const lo = ALL_LEVELS.findIndex((l) => levelFilter.has(l));
  const out = new Set<CEFR>();
  for (let i = lo; i >= 0 && i < ALL_LEVELS.length && levelFilter.has(ALL_LEVELS[i]); i++) out.add(ALL_LEVELS[i]);
  return out;
}

// ---- card status ---------------------------------------------------------
export type Status = 'new' | 'learning' | 'known';
export function statusOf(id: string): Status {
  const c = live.get(id);
  if (!c || c.state === State.New) return 'new';
  if (c.state === State.Review) return 'known';
  return 'learning';
}
export function cardOf(id: string): Card | undefined { return live.get(id); }

export function review(id: string, grade: Grade) {
  const before = live.get(id);
  const cur = before ?? emptyCard();
  const after = schedule(cur, grade);
  live.set(id, after);
  touched(id);
  if (!hydrated) early.push({ id, grade, at: Date.now() });
  emitCard({ id, grade, before, after, at: Date.now(), undo: false });
  recordVisit();
  noteStudyDay();
  bumpReviewLog(grade);
  if (introduces(id, before, grade)) {
    const ids = readIntroduced();
    if (!ids.includes(id)) writeIntroduced([...ids, id]);
  }
  // The ledger: what was reviewed, when, and how. `bumpReviewLog` above only keeps
  // a daily count, which cannot rebuild a card — see lib/ledger.ts. Fire-and-forget
  // on purpose: a ledger failure must never break a session.
  //
  // `before`, not `after`: the row records what the scheduler believed while it
  // still had no idea how this went. That is what makes the ledger answerable to
  // the question "was FSRS right about you" — see lib/calibration.ts. A first
  // sight has no `before`, so it carries no prediction and is skipped by the
  // calibration reader rather than counted as a miss.
  const at = Date.now();
  logReview(id, grade, at, before && {
    r: retrievability(before, new Date(at)),
    s: before.stability,
    d: before.difficulty,
    // Computed from `last_review`, not read off `Card.elapsed_days` — that field
    // is deprecated in ts-fsrs and holds the gap before the *previous* review, so
    // using it would label every row with the wrong interval.
    e: before.last_review ? (at - new Date(before.last_review).getTime()) / 86_400_000 : undefined,
    st: before.state,
  });
  persistCards();
  emit();
}

/** Undo a review: restore the card's prior FSRS state, or remove it if it was
 *  never seen before (returns to 'new'). Powers the session's prev/undo control.
 *
 *  `wasAgain` reverses the review-log entry the undone grade wrote. Without it
 *  the FSRS card and the session counters rewound exactly while the log kept the
 *  review, so an undo still fed `reviewedToday()` (the streak-at-risk banner),
 *  the Stats reviews/day panel and the recall percentage. Small numbers, but
 *  this app's whole argument is that its numbers are honest. */
export function restoreCard(id: string, snap: Card | undefined, wasAgain = false) {
  const before = live.get(id);
  if (snap) live.set(id, snap); else live.delete(id);
  touched(id);
  const last = early.map((e) => e.id).lastIndexOf(id);
  if (last >= 0) early.splice(last, 1);
  // A rewound review did not happen, so anything that lit up for it has to go
  // back out — the same reasoning `unbumpReviewLog` applies to the daily counts.
  emitCard({ id, grade: null, before, after: snap, at: Date.now(), undo: true });
  unbumpReviewLog(wasAgain);
  // An undone first sight gives its word back to today's budget — but only when
  // the card is new again. Undoing a *second* grade of a word first met today
  // leaves it met today.
  if (!snap || snap.state === State.New) {
    const ids = readIntroduced();
    if (ids.includes(id)) writeIntroduced(ids.filter((x) => x !== id));
  }
  recheckStudyDay();
  // A rewound review did not happen, so it leaves the ledger too — the same
  // reasoning `unbumpReviewLog` applies to the daily counts, for the same reason:
  // this app's whole argument is that its numbers are honest.
  dropLastReview(id);
  persistCards();
  emit();
}

// ---- pools & sessions ----------------------------------------------------
function poolFor(target: Target): Word[] {
  let pool: Word[];
  if (target.kind === 'custom') {
    // Explicit id list (briefing / mining). Preserve given order; honour levels —
    // **except for a word the learner chose.** The level filter is the app's guess
    // at what to offer; a bookmark, or a word from a text the learner pasted, is an
    // instruction, and it used to be dropped here without a word (LESSONS,
    // 2026-11-14). A list nobody chose is still filtered.
    pool = target.ids.map((id) => BY_ID.get(id)).filter((w): w is Word => !!w);
    // A course unit is chosen too: the learner pressed *Learn the words* on it.
    const own = target.unlockText !== undefined || target.course !== undefined;
    const saved = new Set(savedWords());
    return pool.filter((w) => inLevels(w) || own || saved.has(w.id));
  }
  if (target.kind === 'sector') pool = WORDS_BY_SECTOR.get(target.name) ?? [];
  else if (target.kind === 'group') pool = WORDS.filter((w) => SECTOR_GROUP.get(w.field) === target.name);
  else pool = WORDS;
  return pool.filter(inLevels);
}

/** Due reviews in the order they are served: the longest overdue day first, and within
 *  one day an order that changes from day to day.
 *
 *  Sorted by the minute, words met one after another came back one after another at every
 *  review, and the card before becomes a cue for the next: the learner recalls the list
 *  and FSRS records the word *(2026-12-26)*. Fixed for the length of a day, so every
 *  surface that builds the queue agrees on it. */
function dueInOrder<T extends { due: number }>(rows: T[], idOf: (r: T) => string): void {
  const today = todayKey();
  const key = new Map(rows.map((r) => {
    let h = 0x811c9dc5;
    for (const ch of today + idOf(r)) h = Math.imul(h ^ ch.codePointAt(0)!, 0x01000193);
    // FNV's high bits barely move for ids that differ only at the end, so finish the mix.
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    return [r, { day: localDayKey(0, new Date(r.due)), mix: (h ^ (h >>> 13)) >>> 0 }] as const;
  }));
  rows.sort((a, b) => {
    const x = key.get(a)!, y = key.get(b)!;
    return x.day === y.day ? x.mix - y.mix : x.day < y.day ? -1 : 1;
  });
}

/** Build a study queue: due reviews first (oldest due), then fresh cards. */
export function buildSession(target: Target, maxNew = dayCaps().fresh): Word[] {
  const pool = poolFor(target);
  const now = Date.now();
  const dueReview: { w: Word; due: number }[] = [];
  const fresh: Word[] = [];
  for (const w of pool) {
    const c = live.get(w.id);
    if (!c || c.state === State.New) { fresh.push(w); continue; }
    if (isDue(c, now)) dueReview.push({ w, due: new Date(c.due).getTime() });
  }
  dueInOrder(dueReview, (d) => d.w.id);
  // Custom sessions are pre-curated — play them whole, in order.
  if (target.kind === 'custom') return pool;
  const cap = target.kind === 'all' ? maxNew : maxNew * 2;
  return [...dueReview.map((d) => d.w), ...fresh.slice(0, cap)];
}

// ---- daily briefing ------------------------------------------------------
export interface Briefing {
  ids: string[];        // the assembled queue (saved words, due, then other fresh)
  due: number;          // count of due reviews included (≤ DAILY_DUE_CAP)
  dueTotal: number;     // all due reviews in scope — the honest backlog number
  fresh: number;        // count of new cards included (saved ones too)
  /** Where the fresh cards came from, in the order the loops ran.
   *
   *  **No UI reads this, and that is now deliberate rather than an oversight.** It
   *  used to be the app's only record of *why this unseen word* — and it was
   *  briefing-level, so it could say "some of today's words are ones you saved"
   *  and never which ones. `SessionReason.via` answers the same question per card
   *  and is rendered (`WhyThisCard`), which is where an answer about one word
   *  belongs. This stays as the diagnostic the store tests read. */
  weakSectors: string[];
}

/**
 * Sectors with the most room to grow: lowest coverage first, then most due.
 * This is the source of fresh *vocabulary* for the daily briefing. It is
 * deliberately kept distinct from blind spots: weakest-sectors chooses which new
 * words enter the day; blind spots (session.ts) choose which *drills* ride along.
 * The two don't overlap, so both stay.
 */
export function weakestSectors(n = 4): SectorStat[] {
  const ranked = sectorStats()
    .filter((s) => s.newCount > 0 || s.due > 0)
    .sort((a, b) => (a.coverage - b.coverage) || (b.due - a.due));
  // Personalization: if the learner picked interest topics at onboarding, float
  // sectors in those fine groups to the front. The sort is stable, so coverage
  // order is preserved within each band, and non-interest sectors still follow —
  // the queue never starves once a topic runs dry. No-op when nothing is picked.
  const picks = interests();
  if (picks.size) {
    const wanted = (s: SectorStat) => picks.has(SECTOR_FINEGROUP.get(s.name) ?? '');
    ranked.sort((a, b) => Number(wanted(b)) - Number(wanted(a)));
  }
  return ranked.slice(0, n);
}

/** Saved words that may still be introduced on a day the backlog has closed the
 *  budget to everything else. Small on purpose: it keeps the bookmark meaningful
 *  on the worst day, and it cannot grow a backlog day into a new-word day. */
export const SAVED_BYPASS = 5;

/** How much of a backlog closes the day to new words. Two days of the pace's own
 *  due serving: past that, every new word is a card that will be due again inside
 *  the week, on top of a mountain the learner is already climbing. */
const BACKLOG_CLOSES_FRESH = 2;

/** Which level's words are introduced first: the learner's own, then any above it in the
 *  filter, then back down from it.
 *
 *  **Placement narrowed the filter and changed nothing else** *(2026-12-26)*. The day still
 *  counted up from A1, so a learner placed at B1, told that Lexi "skips the words you
 *  already know", was taught *das Wasser*. The lower words are not lost: they follow, and
 *  the feed shows them. Unplaced, `firstLevel` is the lowest level in the filter, and the
 *  order is what it was.
 *
 *  Counted from where the learner began and not from `studyLevel`, which moves up when all
 *  but a few of a level's words are met: those few would have gone to the back of the
 *  corpus, behind C2. */
function teachingOrder(level: CEFR): number {
  const d = ALL_LEVELS.indexOf(level) - ALL_LEVELS.indexOf(firstLevel());
  return d >= 0 ? d : ALL_LEVELS.length - d;
}

/** The day's new-word budget, after what today has already introduced.
 *
 *  **Per day, not per build.** *2026-09-25, from the panel review.* This was
 *  `min(pace.fresh, MIN_DAILY − due)`, recomputed every time Üben was opened — and
 *  it was wrong in both directions at once:
 *
 *    - **It reset on every tap.** Nothing counted the words already introduced
 *      today, so a learner who finished a session and tapped Üben again was served
 *      up to twenty *more* new words, and again after that. The pace said 24 a day
 *      and meant 24 a visit; the "new-card budget spent" empty state could never be
 *      reached. Three eager sessions are ~60 new words, which is the week-two
 *      review load that turns the next lapse into a mountain.
 *    - **It stalled at twenty due.** New words only *topped up* to a floor of
 *      twenty items, so from twenty due reviews upward the day served none — not
 *      even the words the learner had saved — the panel's Germanist simulated a
 *      perfect daily learner with ts-fsrs and found growth capped far below the
 *      pace the Settings label promised.
 *
 *  So the budget is the pace's `fresh` for the *day*, minus the first sights
 *  already graded today (`reviewLog().fresh`, which an undo gives back), and it is
 *  closed to everything but saved words only when the backlog passes
 *  `BACKLOG_CLOSES_FRESH` days of the pace's due serving. */
export function freshBudget(dueTotal: number): { saved: number; other: number; introduced: number; closed: boolean } {
  const p = dayCaps();
  const introduced = introducedToday();
  const left = Math.max(0, p.fresh - introduced);
  const closed = dueTotal > BACKLOG_CLOSES_FRESH * p.due;
  return {
    // Saved words ride the day's budget; on a closed day they keep a small lane.
    saved: closed ? Math.min(left, Math.max(0, SAVED_BYPASS - introduced)) : left,
    other: closed ? 0 : left,
    introduced,
    closed,
  };
}

/**
 * Assemble the day's session: the saved words the learner asked for, the due
 * reviews oldest first, then fresh words from the weakest sectors — the new words
 * bounded by a budget for the *day* (`freshBudget`), not for this build.
 */
export function buildBriefing(): Briefing {
  const now = Date.now();
  const inScope = WORDS.filter(inLevels);
  // A saved word is in scope whatever its level: the filter is a guess, the
  // bookmark is an instruction (see `poolFor`). Its reviews follow it for as long
  // as it stays saved.
  const saved = new Set(savedWords());
  const chosen = saved.size ? WORDS.filter((w) => saved.has(w.id) && !inLevels(w)) : [];
  const dueReview: { id: string; due: number }[] = [];
  for (const w of [...inScope, ...chosen]) {
    const c = live.get(w.id);
    if (!c || c.state === State.New) continue;
    if (isDue(c, now)) dueReview.push({ id: w.id, due: new Date(c.due).getTime() });
  }
  dueInOrder(dueReview, (d) => d.id);
  // Oldest-first slice of the backlog; the rest waits for tomorrow's briefing.
  const served = dueReview.slice(0, dayCaps().due);

  const budget = freshBudget(dueReview.length);
  const savedIds: string[] = [];
  const freshIds: string[] = [];
  const weak: string[] = [];
  const want = () => budget.other - freshIds.length;

  // Saved words first. This is the whole point of the bookmark in the feed: the
  // learner scrolled past four hundred words, stopped on six, and said *these*.
  // A scheduler that then taught them something else would be telling them their
  // attention does not count. Still bounded by the day's budget — saving twenty
  // words does not buy a twenty-word session, it buys the front of the queue for
  // as long as the budget lasts.
  //
  // **At the front of the whole queue, not behind the reviews.** VISION says the
  // next session *starts* with them, and `SESSION_CEILING` cuts a session from the
  // back: behind sixty due reviews they were sliced off every day, which was the
  // other half of the stall.
  if (saved.size) {
    for (const w of [...chosen, ...inScope]) {
      if (savedIds.length >= budget.saved) break;
      if (!saved.has(w.id) || statusOf(w.id) !== 'new') continue;
      savedIds.push(w.id);
    }
    if (savedIds.length) weak.push('your saved words');
  }
  // What the saved words spent comes off everything else's share.
  budget.other = Math.max(0, budget.other - savedIds.length);
  // **With a plan, *Heute* is reviews and saved words, and the course teaches the new
  // ones** *(2026-12-25)*. The plan's day is one lesson after another in the course's
  // order, each with its film and chapter; words drawn here from the weakest sector
  // would spend that budget on words from units the learner has not opened.
  if (planGoal()) budget.other = 0;

  // Then the words you kept stopping on.
  //
  // Between a bookmark and nothing at all there is a real signal: the learner
  // dwelt on this word, more than once, and did not press anything. That is not
  // evidence they *know* it — it is evidence they were interested, which is
  // exactly the question "what should I teach next" is asking. So it ranks the
  // fresh picks; it never grades one. (See the exposure block below: no FSRS
  // card is written by any of this.)
  //
  // Twice, not once — see `REPEAT_DWELL`.
  const repeats = Object.entries(exposures())
    .filter(([, e]) => e?.n >= REPEAT_DWELL)
    .sort((a, b) => b[1].n - a[1].n || b[1].at - a[1].at)
    .map(([id]) => id);
  if (repeats.length) {
    const before = freshIds.length;
    for (const id of repeats) {
      if (want() <= 0) break;
      const w = BY_ID.get(id);
      if (!w || !inLevels(w) || statusOf(id) !== 'new' || freshIds.includes(id) || savedIds.includes(id)) continue;
      freshIds.push(id);
    }
    if (freshIds.length > before) weak.push('words you kept stopping on');
  }

  const sectors = weakestSectors(6);
  const run = climbing();
  // Asked once: `teachingOrder` reads localStorage, and the sort below compares thousands of times.
  const order = new Map(ALL_LEVELS.map((l) => [l, teachingOrder(l)]));
  for (const pass of [true, false]) for (const s of sectors) {
    if (want() <= 0) break;
    const newCards = (WORDS_BY_SECTOR.get(s.name) ?? [])
      .filter((w) => inLevels(w) && run.has(w.level) === pass && statusOf(w.id) === 'new' && !freshIds.includes(w.id) && !savedIds.includes(w.id))
      // Within a sector, teach the commonest words first. Same reasoning as
      // firstRunIds: the sector and the level are both coarse, and this is the one
      // ordering signal that says which of two equally-eligible A2 nouns the
      // learner is more likely to meet tomorrow. Stable, so unranked cards keep
      // corpus order behind the ranked ones.
      // From the level the learner was placed at, not from A1: see `teachingOrder`.
      .sort((a, b) => (order.get(a.level)! - order.get(b.level)!) || byFrequency(a, b));
    if (newCards.length === 0) continue;
    weak.push(s.name);
    for (const w of newCards) {
      if (want() <= 0) break;
      freshIds.push(w.id);
    }
  }
  // The burn-down bar on Fortschritt reads the peak this ratchets. Its only
  // caller went with Today.tsx, so the peak stayed 0 and the bar never drew
  // (2026-11-20). Only once hydrated: an empty map would read as a cleared backlog.
  if (hydrated) noteBacklog(dueReview.length);
  return {
    ids: [...savedIds, ...served.map((d) => d.id), ...freshIds],
    due: served.length,
    dueTotal: dueReview.length,
    fresh: savedIds.length + freshIds.length,
    weakSectors: weak,
  };
}

/** Words in a target's scope (level-filtered). */
export function wordsFor(target: Target): Word[] { return poolFor(target); }

/** Ids of due word-drill cards (gym:<mode>:<wordId>). */
/** Drill modes the learner has ever actually attempted.
 *
 *  Not "has a card scheduled" but "has answered one": a drill mode is met the first
 *  time it is graded, and until then the learner has never been told what it tests.
 *  The session builder uses this to teach before it tests — see `teach` in
 *  session.ts. One pass over the card map, called once per session build. */
export function practisedModes(): Set<string> {
  const out = new Set<string>();
  live.forEach((_c, id) => {
    if (!id.startsWith('gym:')) return;
    const mode = id.split(':')[1];
    if (mode) out.add(mode);
  });
  return out;
}

export function dueGymIds(): string[] {
  const now = Date.now();
  const out: string[] = [];
  live.forEach((c, id) => {
    if (id.startsWith('gym:') && c.state !== State.New && isDue(c, now)) out.push(id);
  });
  return out;
}

/** Due drill cards across the Gym's own SRS tracks (gym:* word drills, gex:* grammar exercises). */
export function gymDue(): number {
  const now = Date.now();
  let n = 0;
  live.forEach((c, id) => {
    if ((id.startsWith('gym:') || id.startsWith('gex:')) && c.state !== State.New && isDue(c, now)) n++;
  });
  return n;
}

// ---- daily snapshots (market deltas) --------------------------------------
// ---- what the learner last *saw* ------------------------------------------
// Distinct from the daily snapshot above, which is a once-per-day historical
// record. This is "the state of the map the last time you looked at it", so a
// return visit can animate from there to now — the data-change rule in
// DESIGN.md §7. Studying is the only thing that moves these numbers, so the
// movement is always earned.
//
// Deliberately *not* in SETTING_KEYS: it is ephemeral view state, and restoring
// a months-old "last seen" from a backup would animate a wild, meaningless jump.
const SEEN_KEY = 'lexi.mapseen.v1';
export interface SeenState {
  known: number;
  groups: Record<string, number>;
  /** What **Today** last showed, tracked apart from the map's `known`.
   *
   *  They cannot share one number. `markSeen` fires when the treemap paints, so
   *  a learner who finished a session and opened Progress first would consume
   *  the change there — and Today would then show a headline that had silently
   *  already moved, which is precisely the thing the data-change rule exists to
   *  prevent. Each surface reports the change once, on its own terms. */
  today?: number;
}
export function lastSeen(): SeenState | null {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null');
    if (v && typeof v.known === 'number' && v.groups && typeof v.groups === 'object') return v as SeenState;
  } catch { /* corrupt — treat as first visit */ }
  return null;
}
/** Record the map as it stands now. Call *after* a paint that used the old
 *  values, or the animation has nothing to travel from. */
export function markSeen(known: number, groups: Record<string, number>) {
  const prev = lastSeen();
  try { localStorage.setItem(SEEN_KEY, JSON.stringify({ known, groups, today: prev?.today })); } catch { /* quota */ }
}

/** The same, for Today's headline. Same file, same rule, separate number. */
export function markTodaySeen(known: number) {
  const prev = lastSeen();
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify({
      known: prev?.known ?? known, groups: prev?.groups ?? {}, today: known,
    }));
  } catch { /* quota */ }
}

const SNAP_KEY = 'lexi.snap.v1';
interface Snapshot { date: string; groups: Record<string, number>; known?: number; }
/** Snapshots, validated on the way in.
 *
 *  `Array.isArray` was the whole check, so a row missing `groups` reached
 *  `groupDeltas`, which does `Object.keys(base.groups)` — and `Object.keys(undefined)`
 *  throws. The exception propagates out of `<Markt>` and **the entire Progress
 *  surface renders its error boundary instead of the heatmap**, permanently, with no
 *  way for the learner to recover it from the UI. In a local-first app that holds the
 *  only copy of a year's history, one malformed row is not a cosmetic problem.
 *
 *  Hit for real while seeding a test store by hand, which is the only reason it was
 *  found — and `lastSeen()` twenty lines below has validated its own shape since it
 *  was written. Same standard here: a row that is not the shape we store is dropped,
 *  not trusted. `known` stays optional because it genuinely is (rows written before
 *  the goal line existed have no `known`). */
function loadSnaps(): Snapshot[] {
  try {
    const a = JSON.parse(localStorage.getItem(SNAP_KEY) || '[]');
    if (!Array.isArray(a)) return [];
    return a.filter((s): s is Snapshot =>
      !!s && typeof s === 'object'
      && typeof s.date === 'string'
      && !!s.groups && typeof s.groups === 'object' && !Array.isArray(s.groups));
  } catch { return []; }
}
/** Record today's learned count per theme group (unfiltered), once per day. */
export function recordSnapshot() {
  // Before hydrate the card map is empty, and the day's snapshot is taken once:
  // a slow boot (main.tsx paints after 4 s without it) locked today at zero
  // known words, which the goal's pace line then read (2026-11-20).
  if (!hydrated) { pendingBoot.snapshot = true; return; }
  const snaps = loadSnaps();
  const t = todayKey();
  if (snaps.some((s) => s.date === t)) return;
  const groups: Record<string, number> = {};
  let known = 0; // daily Known total — the goal line's pace source
  for (const w of WORDS) {
    const st = statusOf(w.id);
    if (st === 'known') known++;
    if (st === 'new') continue;
    const g = SECTOR_GROUP.get(w.field);
    if (g) groups[g] = (groups[g] ?? 0) + 1;
  }
  snaps.push({ date: t, groups, known });
  while (snaps.length > 60) snaps.shift();
  try { localStorage.setItem(SNAP_KEY, JSON.stringify(snaps)); } catch { /* quota */ }
}
/** Words learned per group since the snapshot closest to `days` ago. null = no history yet. */
export function groupDeltas(days = 7): Map<string, number> | null {
  const snaps = loadSnaps();
  const t = todayKey();
  const past = snaps.filter((s) => s.date < t);
  if (past.length === 0) return null;
  const cutoff = todayKey(new Date(Date.now() - days * 86_400_000));
  const base = past.find((s) => s.date >= cutoff) ?? past[past.length - 1];
  const cur: Record<string, number> = {};
  for (const w of WORDS) {
    if (statusOf(w.id) === 'new') continue;
    const g = SECTOR_GROUP.get(w.field);
    if (g) cur[g] = (cur[g] ?? 0) + 1;
  }
  const out = new Map<string, number>();
  for (const g of new Set([...Object.keys(cur), ...Object.keys(base.groups)])) {
    out.set(g, (cur[g] ?? 0) - (base.groups[g] ?? 0));
  }
  return out;
}

// ---- stats: review log, due forecast, Known history ------------------------
// The terminal earns its terminal screen. All three are cheap reads over data
// the store already owns; the review log is the one new write (per grade).
const REVIEWLOG_KEY = 'lexi.reviewlog.v1';
export type ReviewLog = Record<string, { n: number; again: number }>; // date → counts
export function reviewLog(): ReviewLog {
  try {
    const v = JSON.parse(localStorage.getItem(REVIEWLOG_KEY) || '{}');
    return v && typeof v === 'object' ? (v as ReviewLog) : {};
  } catch { return {}; }
}
function bumpReviewLog(grade: Grade) {
  const log = reviewLog();
  const t = todayKey();
  const d = log[t] ?? { n: 0, again: 0 };
  d.n++;
  if (grade === Rating.Again) d.again++;
  log[t] = d;
  const keys = Object.keys(log).sort();
  while (keys.length > 60) delete log[keys.shift()!]; // keep ~2 months
  try { localStorage.setItem(REVIEWLOG_KEY, JSON.stringify(log)); } catch { /* quota */ }
}

/** Reverse one logged review (see `restoreCard`). Never drops below zero, and
 *  removes the day's entry entirely when it empties, so an undone-to-nothing day
 *  reads as unstudied rather than as a studied day with no reviews. */
function unbumpReviewLog(wasAgain: boolean) {
  const log = reviewLog();
  const t = todayKey();
  const d = log[t];
  if (!d) return;
  d.n = Math.max(0, d.n - 1);
  if (wasAgain) d.again = Math.max(0, d.again - 1);
  if (d.n === 0) delete log[t]; else log[t] = d;
  try { localStorage.setItem(REVIEWLOG_KEY, JSON.stringify(log)); } catch { /* quota */ }
}

// ---- words introduced today (the new-word budget's meter) -----------------
// Which words had their first sight today. A list of ids rather than a count, so an
// undo takes back exactly the word it rewound and nothing else — the count is the
// list's length.
//
// **Deliberately not in the backup**, like the session-resume slot: it is a fact
// about today's budget, not about what anybody knows. A restore mid-day at worst
// hands back one day's budget.
const INTRODUCED_KEY = 'lexi.introduced.v1';
interface Introduced { day: string; ids: string[] }

function readIntroduced(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(INTRODUCED_KEY) || 'null') as Introduced | null;
    return v && v.day === todayKey() && Array.isArray(v.ids) ? v.ids : [];
  } catch { return []; }
}
function writeIntroduced(ids: string[]) {
  try { localStorage.setItem(INTRODUCED_KEY, JSON.stringify({ day: todayKey(), ids })); } catch { /* quota */ }
}

/** New words introduced today — first sights of a word card, graded anything but
 *  Easy. Local midnight, like every daily boundary in this file. */
export function introducedToday(): number { return readIntroduced().length; }

/** Does grading this card now introduce a new *word*?
 *
 *  A first sight of a word card — not a drill (`gym:*`), whose word was taught by
 *  its flip — and not an **Easy** first sight. Easy on a card you have never been
 *  shown is a claim that you knew it already: that is what placement sends for
 *  every word it seeds, and it is what an "I already know this" grade means. A word
 *  you arrived knowing was not taught today, and it must not spend today's budget. */
function introduces(id: string, before: Card | undefined, grade: Grade): boolean {
  return (!before || before.state === State.New) && BY_ID.has(id) && grade !== Rating.Easy;
}

/** Would a session ever serve this card, as things stand?
 *
 *  A word card in the level filter, or a drill (`gym:<mode>:<word>`) whose word is
 *  in the filter and whose mode is switched on. Everything else in the card map is
 *  real and kept — and never served: the `gex:*` / `gram:*` schedules of the retired
 *  syllabus (kept on purpose, see the comment above `hydrate`), words outside the
 *  levels the learner is studying, drills they muted. */
function servable(id: string): boolean {
  if (id.startsWith('gym:')) {
    const parts = id.split(':');
    const w = BY_ID.get(parts.slice(2).join(':'));   // user words contain ':' (usr:…)
    return !!w && inLevels(w) && modeEnabled(parts[1]);
  }
  const w = BY_ID.get(id);
  return !!w && inLevels(w);
}

/** Scheduled cards due per day for the next `days` days; index 0 = overdue + today.
 *
 *  **Only cards a session could serve.** *2026-09-25, from the panel review.* This
 *  walked the whole card map, so the recap's "N waiting tomorrow" and the Stats
 *  forecast counted the retired grammar schedules — which nothing will ever serve,
 *  so for a learner who used the old syllabus the number could never reach zero —
 *  and every word outside the level filter. A forecast is a promise about what the
 *  app will put in front of you, so it counts what `buildBriefing` and the session
 *  builder can reach (`servable`). */
export function dueForecast(days = 7): number[] {
  const out = new Array<number>(days).fill(0);
  // Local midnight: this bucket boundary is compared against real `due`
  // timestamps, so it has to be the learner's midnight or every card lands in
  // the wrong column by up to a day.
  // Each column's edge is a real local midnight, not "start + n × 24 h": across a
  // DST change the day is 23 or 25 hours long, and a card due late on the long
  // day was counted in the next one's column (2026-11-20).
  const edges = Array.from({ length: days + 1 }, (_, i) => dayStart(localDayKey(-i)));
  live.forEach((c, id) => {
    if (c.state === State.New || !servable(id)) return;
    const t = new Date(c.due).getTime();
    if (t < edges[1]) { out[0]++; return; }
    for (let k = 1; k < days; k++) if (t < edges[k + 1]) { out[k]++; return; }
  });
  return out;
}

/** Daily Known totals from the snapshots (sparse until history accrues),
 *  with today's live value appended so the curve always ends at now. */
export function knownHistory(): { date: string; known: number }[] {
  const hist = loadSnaps()
    .filter((s): s is Snapshot & { known: number } => typeof s.known === 'number' && s.date < todayKey())
    .map((s) => ({ date: s.date, known: s.known }));
  let today = 0;
  for (const w of WORDS) if (statusOf(w.id) === 'known') today++;
  return [...hist, { date: todayKey(), known: today }];
}

// ---- goal line ------------------------------------------------------------
// One clear target (level + date). Today renders it as a single pace sentence:
// "B1 by Oct 4 — 61% known · on pace for ~87%". The projection is arithmetic
// on data the store already has: the daily Known snapshots above provide the
// rate; no new tracking, no gamification, just the honest trajectory.
const GOAL_KEY = 'lexi.goal.v1';
export interface Goal { level: CEFR; date: string; } // date = YYYY-MM-DD
export function goal(): Goal | null {
  try {
    const g = JSON.parse(localStorage.getItem(GOAL_KEY) || 'null');
    if (g && (ALL_LEVELS as string[]).includes(g.level) && /^\d{4}-\d{2}-\d{2}$/.test(g.date)) return g as Goal;
  } catch { /* */ }
  return null;
}
export function setGoal(g: Goal | null) {
  try {
    if (g) localStorage.setItem(GOAL_KEY, JSON.stringify(g)); else localStorage.removeItem(GOAL_KEY);
  } catch { /* quota */ }
  emit();
}

export interface GoalProgress {
  goal: Goal;
  known: number; count: number; pct: number; // scope = every card A1..target level
  daysLeft: number;
  projectedPct: number | null; // null until ≥1 day of snapshot history exists
}
export function goalProgress(): GoalProgress | null {
  const g = goal();
  if (!g) return null;
  const upto = new Set(ALL_LEVELS.slice(0, ALL_LEVELS.indexOf(g.level) + 1));
  let known = 0, count = 0;
  for (const w of WORDS) {
    if (!upto.has(w.level)) continue;
    count++;
    if (statusOf(w.id) === 'known') known++;
  }
  const pct = count ? Math.round((known / count) * 100) : 0;
  const day = 86_400_000;
  const daysLeft = Math.max(0, Math.round((new Date(g.date + 'T00:00:00Z').getTime() - new Date(todayKey() + 'T00:00:00Z').getTime()) / day));
  // Pace: Known growth per day since the oldest snapshot in the last 14 days
  // that recorded a Known total (older history is a stale predictor).
  let projectedPct: number | null = null;
  const cutoff = todayKey(new Date(Date.now() - 14 * day));
  const base = loadSnaps().find((s) => typeof s.known === 'number' && s.date >= cutoff && s.date < todayKey());
  if (base && count) {
    const span = Math.round((new Date(todayKey() + 'T00:00:00Z').getTime() - new Date(base.date + 'T00:00:00Z').getTime()) / day);
    if (span > 0) {
      const rate = (known - (base.known as number)) / span; // may be negative — honest
      projectedPct = Math.max(0, Math.min(100, Math.round(((known + rate * daysLeft) / count) * 100)));
    }
  }
  return { goal: g, known, count, pct, daysLeft, projectedPct };
}

// ---- user words (mined / enriched) ---------------------------------------
function persistUserWords() {
  const mine = WORDS.filter((w) => w.id.startsWith('usr:'));
  try { localStorage.setItem(USER_WORDS_KEY, JSON.stringify(mine)); } catch { /* quota */ }
}

/** Add learner-supplied words to the lexicon, persist them, and notify. */
export function addUserWords(words: Word[]): Word[] {
  const added = registerWords(words);
  if (added.length) { persistUserWords(); emit(); }
  return added;
}

// ---- blind spots (structural error log) ----------------------------------
// The `misses` array + its persistence live in the persistence section above
// (hydrated from IndexedDB); MISS_KEY sits with the other storage keys up top.
export interface MissEvent {
  tag: string;
  at: number;
  /** The word this miss happened on, where the drill had one. Optional because
   *  grammar-point misses are about a system, not a word — and because it was
   *  added later, so older logs simply don't carry it. */
  term?: string;
  /** What the item asked for, in the item's own terms — "Dativ", "die", "Perfekt". */
  asked?: string;
  /** What the learner picked instead. Only ever set together with `asked`. */
  chose?: string;
}
/** A graded item under a tag. See `logAttempt`. */
interface AttemptEvent { tag: string; at: number }

/** The wrong answer itself, where the item knows it.
 *
 *  A tag says *which system* is weak. A term says *which word*. Neither says
 *  **which error**, and that is the one a teacher can act on: "you miss Kasus"
 *  is a fact about a category, while "asked for Dativ, you chose the Akkusativ
 *  form, nine times" is a diagnosis with a lesson attached.
 *
 *  Every multiple-choice drill has had this at the moment it grades — it knows
 *  the option it wanted and the option that was tapped — and threw both away the
 *  instant it called `onGrade(false)`. */
export interface MissDetail { asked: string; chose: string }

/** Record a wrong answer under a structural tag (grammar point, drill type…),
 *  optionally naming the word it happened on and the specific confusion.
 *
 *  The tag alone answers "which system do I keep getting wrong"; it cannot answer
 *  "which words". A learner who misses `nehmen` eight times and every other verb
 *  once saw one row reading "Verb conjugation 15×", which is true and unactionable
 *  — the fix is to drill `nehmen`, and the log knew that all along and dropped it. */
export function logMiss(tag: string, term?: string, detail?: MissDetail) {
  misses.push({
    tag, at: Date.now(),
    ...(term ? { term } : {}),
    // Guarded together: a `chose` with no `asked` is not a confusion, it is half
    // a row, and `missStats` would have to invent the other half to display it.
    ...(detail && detail.asked && detail.chose ? { asked: detail.asked, chose: detail.chose } : {}),
  });
  if (misses.length > MISS_CAP) misses = misses.slice(-MISS_CAP);
  unwritten[MISS_KEY].push(misses[misses.length - 1]);
  persistMisses();
  emit();
}
/** One graded item under a structural tag — right or wrong. The counterpart to
 *  `logMiss`, and the reason `missStats` can report a *rate*.
 *
 *  BACKLOG #10: blind spots ranked by raw miss count, which measures exposure as
 *  much as weakness. Drill a mode ten times and miss three, and it outranks a mode
 *  you attempted twice and failed both — so **drilling something makes it look
 *  worse and avoiding it makes it look fine**, which is exactly backwards for a
 *  list whose whole job is to tell you what to work on next.
 *
 *  Deliberately does not `emit()`. Every caller logs an attempt immediately before
 *  or after grading, and grading already emits; a second notification per item
 *  would double every subscriber's work through a session for no new information. */
export function logAttempt(tag: string) {
  attempts.push({ tag, at: Date.now() });
  if (attempts.length > ATTEMPT_CAP) attempts = attempts.slice(-ATTEMPT_CAP);
  unwritten[ATTEMPT_KEY].push(attempts[attempts.length - 1]);
  persistAttempts();
}

/** Attempts required under a tag before its miss *rate* is trusted for ranking.
 *  Below this a single unlucky pair of items would out-rank a real weakness. */
const MIN_ATTEMPTS = 6;

export interface MissStat {
  tag: string;
  count: number;
  last: number;
  /** Graded items seen under this tag in the window — 0 for a tag whose misses
   *  predate `logAttempt`. */
  attempts: number;
  /** `count / attempts`, or `null` when there is not yet enough evidence to
   *  divide by (see `MIN_ATTEMPTS`). Null is not zero and must not be rendered
   *  as one: it means "not measured yet". */
  rate: number | null;
  /** The words this weakness actually happened on, worst first. Empty for
   *  grammar points and for logs recorded before misses carried a word. */
  terms: { term: string; count: number }[];
  /** The specific substitutions made, worst first — "wanted Dativ, chose den".
   *  Empty for typed drills, for grammar points, and for every miss logged
   *  before this existed, which is why it is additive rather than replacing
   *  `terms`: an old log stays readable at the resolution it was recorded at. */
  confusions: { asked: string; chose: string; count: number }[];
}
/** Top recurring weaknesses within the last `days`, most frequent first. */
export function missStats(days = 30): MissStat[] {
  const since = Date.now() - days * 86_400_000;
  const seen = new Map<string, number>();
  for (const a of attempts) if (a.at >= since) seen.set(a.tag, (seen.get(a.tag) ?? 0) + 1);
  const m = new Map<string, { count: number; last: number; terms: Map<string, number>; conf: Map<string, number> }>();
  for (const e of misses) {
    if (e.at < since) continue;
    const cur = m.get(e.tag) ?? { count: 0, last: 0, terms: new Map<string, number>(), conf: new Map<string, number>() };
    cur.count++; cur.last = Math.max(cur.last, e.at);
    if (e.term) cur.terms.set(e.term, (cur.terms.get(e.term) ?? 0) + 1);
    // `\0` rather than a printable separator: these are learner-facing German
    // strings and an option genuinely containing "→" would split into a third
    // field and corrupt the row.
    if (e.asked && e.chose) {
      const k = `${e.asked}\0${e.chose}`;
      cur.conf.set(k, (cur.conf.get(k) ?? 0) + 1);
    }
    m.set(e.tag, cur);
  }
  return [...m.entries()]
    .map(([tag, v]) => ({
      tag, count: v.count, last: v.last,
      attempts: seen.get(tag) ?? 0,
      rate: (seen.get(tag) ?? 0) >= MIN_ATTEMPTS ? v.count / (seen.get(tag) as number) : null,
      terms: [...v.terms.entries()].map(([term, count]) => ({ term, count }))
        .sort((a, b) => b.count - a.count || a.term.localeCompare(b.term)),
      confusions: [...v.conf.entries()]
        .map(([k, count]) => { const [asked, chose] = k.split('\0'); return { asked, chose, count }; })
        .sort((a, b) => b.count - a.count || a.asked.localeCompare(b.asked)),
    }))
    // Rate first, but only where it has been earned. A tag with three attempts
    // and two misses is not evidence of a weakness, and a tag whose misses predate
    // the attempt log has no denominator at all — both fall back to raw count,
    // which is what this list did for everyone until now, so no learner's ordering
    // changes until real evidence accumulates.
    .sort((a, b) => {
      if (a.rate !== null && b.rate !== null) return b.rate - a.rate || b.count - a.count;
      if (a.rate !== null) return -1;
      if (b.rate !== null) return 1;
      return b.count - a.count;
    });
}
export function missTotal(days = 30): number { return missStats(days).reduce((a, s) => a + s.count, 0); }

// ---- flagged cards (learner feedback loop) --------------------------------
// A solo-maintained corpus lives or dies by error reports. Flagging is local,
// deduped, capped, and rides the backup export (FLAGS_KEY is in SETTING_KEYS),
// so a friend's flags reach the maintainer with their backup file.
const FLAGS_KEY = 'lexi.flags.v1';
export interface FlagEvent { id: string; term: string; at: number; }
export function flags(): FlagEvent[] {
  try { const a = JSON.parse(localStorage.getItem(FLAGS_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; }
}
export function isFlagged(id: string): boolean { return flags().some((f) => f.id === id); }
/** Flag a card as suspect (wrong gloss/gender/plural/example…). Idempotent. */
export function flagCard(id: string, term: string) {
  const cur = flags();
  if (cur.some((f) => f.id === id)) return;
  cur.push({ id, term, at: Date.now() });
  try { localStorage.setItem(FLAGS_KEY, JSON.stringify(cur.slice(-200))); } catch { /* quota */ }
  emit();
}
/** The flags alone, as a file small enough to send.
 *
 *  Flags have always ridden the full backup, which closes the loop for a solo
 *  maintainer and not for a class (persona C2 #53): reporting one bad card meant
 *  sending your entire progress history to your teacher. This carries the reports
 *  and nothing else — no schedule, no streak, no visit log. `corpus:flags` reads
 *  it alongside backups. */
export function exportFlags(): string {
  return JSON.stringify({ app: 'lexi-flags', v: 1, exportedAt: new Date().toISOString(), flags: flags() }, null, 2);
}

/** Withdraw a flag. Flagging is one tap and so is mistyping it — without this the
 *  list is a place things only ever accumulate, which is why nobody opens it. */
export function unflagCard(id: string) {
  const next = flags().filter((f) => f.id !== id);
  try { localStorage.setItem(FLAGS_KEY, JSON.stringify(next)); } catch { /* quota */ }
  emit();
}


// ---- the two lists the feed writes to --------------------------------------
// Scrolling a feed produces no evidence about what a learner knows, so the feed
// deliberately does not touch FSRS: no grade, no interval, no `learned`. What it
// *can* honestly produce is what the learner deliberately did — they stopped on a
// word and pressed something.
//
// Two things, kept apart because they mean different things:
//
//   **Saved** is an instruction to the scheduler: *teach me this one next.*
//     `buildBriefing` serves saved words ahead of the ones it would have picked
//     from your weakest topics, so bookmarking is how you steer the session.
//   **Favourite** is a keepsake: a word you liked. It changes nothing about what
//     you are taught, and it should not — a list you curate for pleasure stops
//     being pleasant the moment it starts assigning you homework.
//
// Both are plain id lists in localStorage and both ride the backup.
const SAVED_KEY = 'lexi.saved.v1';
const FAVES_KEY = 'lexi.faves.v1';

/** How many saves make a day. Small on purpose: the number exists to be reachable
 *  on a bus, and a goal you miss on an ordinary day is a goal that teaches you to
 *  ignore it. */
export const DAILY_SAVE_GOAL = 5;

interface SaveEvent { id: string; at: number }

function readList(key: string): SaveEvent[] {
  try {
    const a = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(a) ? a.filter((r) => r && typeof r.id === 'string') : [];
  } catch { return []; }
}
function writeList(key: string, rows: SaveEvent[]) {
  try { localStorage.setItem(key, JSON.stringify(rows.slice(-2000))); } catch { /* quota */ }
  emit();
}

/** Ids the learner asked to be taught, newest first. */
export function savedWords(): string[] { return readList(SAVED_KEY).map((r) => r.id).reverse(); }
export function isSaved(id: string): boolean { return readList(SAVED_KEY).some((r) => r.id === id); }
/** Returns the state it moved to, so a caller can say "Saved" or "Removed". */
export function toggleSaved(id: string): boolean {
  const cur = readList(SAVED_KEY);
  const at = cur.findIndex((r) => r.id === id);
  if (at >= 0) {
    cur.splice(at, 1);
    writeList(SAVED_KEY, cur);
    // After the write, because it reads the saved list; then a second emit so the
    // bar re-renders with the day re-judged. An unsave that leaves nothing
    // deliberate in today takes today back out of the streak.
    recheckStudyDay();
    emit();
    return false;
  }
  cur.push({ id, at: Date.now() });
  noteStudyDay();
  writeList(SAVED_KEY, cur);
  return true;
}

export function favourites(): string[] { return readList(FAVES_KEY).map((r) => r.id).reverse(); }
export function isFavourite(id: string): boolean { return readList(FAVES_KEY).some((r) => r.id === id); }
export function toggleFavourite(id: string): boolean {
  const cur = readList(FAVES_KEY);
  const at = cur.findIndex((r) => r.id === id);
  if (at >= 0) { cur.splice(at, 1); writeList(FAVES_KEY, cur); return false; }
  cur.push({ id, at: Date.now() });
  writeList(FAVES_KEY, cur);
  return true;
}

// ---- exposures: what the feed *can* honestly record -------------------------
//
// The rule above stands and is not being bent: **the feed never writes an FSRS
// card.** Scrolling is the weakest event in the app and "the learner has met
// this" is the strongest signal the scheduler takes, and inferring one from the
// other corrupts every interval — invisibly, and for weeks.
//
// But the feed recording *nothing* made its own promise hollow. Its whole premise
// is that meeting a hundred German words on a bus is worth something, and until
// now the app's answer to a thousand words met was a blank page.
//
// So: an exposure is a count, not a grade. It is stored apart from the card map,
// it never reaches `review()`, and it cannot move a due date. What it earns is
// two honest things — a number on Fortschritt that grows while you browse, and a
// tiebreaker in `buildBriefing` for which unseen word to introduce next. A word
// you have paused on four times is a better next card than one you have never
// stopped for. That is the same *kind* of claim as a bookmark: an instruction
// about what to teach, never a verdict about what you know.
//
// ## Dwell-gated, because a flick is not a reading
//
// The count is written only after the word has held the viewport for
// `DWELL_MS`. Without that gate, one flick down a long feed would "meet" forty
// words, and the number would measure thumb speed. See `Feed.tsx` for the
// observer that enforces it.
const EXPOSED_KEY = 'lexi.exposures.v1';

/** How long a word must hold the screen before it counts as met. Chosen to be
 *  longer than a flick and shorter than a read: at a fast scroll a slot passes in
 *  ~300ms, and the shortest useful look at a word — headword, gloss, done — is
 *  about a second. */
export const DWELL_MS = 1200;

interface Exposure { n: number; at: number }

function readExposures(): Record<string, Exposure> {
  try {
    const o = JSON.parse(localStorage.getItem(EXPOSED_KEY) || '{}');
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  } catch { return {}; }
}

/** Every word met, and how often. */
export function exposures(): Record<string, Exposure> { return readExposures(); }

/** How many times this word has been dwelt on. 0 for never. */
export function exposureOf(id: string): number { return readExposures()[id]?.n ?? 0; }

/** Twice, not once. A single dwell is one bus stop and half the feed would qualify;
 *  the second one is what turns a log into a preference. Named here because two
 *  places depend on the same number meaning the same thing — `buildBriefing` ranks
 *  fresh picks by it, and `session.ts` tells the learner it did. */
export const REPEAT_DWELL = 2;

/** Has this word been dwelt on often enough to count as interest? */
export function dweltRepeatedly(id: string): boolean { return exposureOf(id) >= REPEAT_DWELL; }

/** How many distinct words have ever been met in the feed. The number
 *  Fortschritt shows: it counts *words*, not scrolls, so re-meeting the same
 *  word twenty times does not inflate it. */
export function metCount(): number { return Object.keys(readExposures()).length; }

/** Record one dwell. Returns the new count.
 *
 *  Deliberately does not call `review()`, `checkMilestones()` or anything else
 *  that touches scheduling — if this function ever grows a second responsibility,
 *  the separation it exists to protect is gone. */
export function noteExposure(id: string): number {
  const all = readExposures();
  const prev = all[id];
  const next: Exposure = { n: (prev?.n ?? 0) + 1, at: Date.now() };
  all[id] = next;
  try { localStorage.setItem(EXPOSED_KEY, JSON.stringify(all)); } catch { /* quota */ }
  emit();
  return next.n;
}

/** Words met today, for the copy that says the browsing counted. */
export function metToday(): number {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const from = start.getTime();
  return Object.values(readExposures()).filter((e) => e?.at >= from).length;
}


/** Saves made today, for the goal pill. Local midnight, like every other daily
 *  boundary in this file — a learner's day ends when their day ends. */
export function savedToday(): number {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const from = start.getTime();
  return readList(SAVED_KEY).filter((r) => r.at >= from).length;
}


// ---- words the corpus does not have ----------------------------------------
// The search box answers "what does this word mean?" — and the interesting case
// is the one where it cannot. A learner who looks up *Gepflogenheit* and gets
// nothing has just told us something no analytics package could: that word was
// worth reaching for a phone over, and it is not in the corpus.
//
// So the miss is recorded rather than shrugged at. Locally, like everything
// else; exportable on its own like `exportFlags`, so it can be handed to
// `authoring:new` — which is machine-gated and will refuse anything it cannot
// verify, so a wanted word is a *candidate*, never a card.
//
// Deliberately not a promise. The UI says the word was noted, never that it will
// be added: commitment 3 forbids claims the evidence does not support, and
// whether a word becomes a card is decided by a de.wiktionary lookup on a
// maintainer's machine, not by wanting it.
const WANTED_KEY = 'lexi.wanted.v1';

export interface WantedWord {
  /** Exactly what the learner typed, trimmed. Not normalised — the spelling they
   *  reached for is itself evidence, and "Gepflogenheit" vs "gepflogenheit" tells
   *  a maintainer whether they met it as a noun. */
  term: string;
  at: number;
  /** How many times it has been asked for. The whole point of a log. */
  n: number;
  /** The sentence it was met in, when it was met in a text — the reader passes it.
   *  A maintainer authoring the card gets a real, attested context for free. */
  ex?: string;
  /** Where that sentence came from (an article's headline). */
  src?: string;
}

export function wantedWords(): WantedWord[] {
  try {
    const a = JSON.parse(localStorage.getItem(WANTED_KEY) || '[]');
    return Array.isArray(a)
      ? (a as WantedWord[]).filter((r) => r && typeof r.term === 'string')
        // A row from a hand-edited or older backup without a count would make
        // the next repeat `undefined + 1`: NaN, which sorts nowhere and exports as null.
        .map((r) => (Number.isFinite(r.n) && Number.isFinite(r.at) ? r : { ...r, n: Number.isFinite(r.n) ? r.n : 1, at: Number.isFinite(r.at) ? r.at : 0 }))
      : [];
  } catch { return []; }
}

/** What a note may hold: a word or a short phrase, in any letters, with the
 *  hyphens, apostrophes and abbreviation dots German writes (`Fußball-WM`,
 *  `geht’s`, `z. B.`). Returns the term as it should be stored (trimmed,
 *  NFC, so a macOS-pasted `ü` and a typed one are one note), or null for what
 *  a maintainer could never author: `(*[\`, `100%`, an emoji, a pasted paragraph.
 *  The search box offered "Note this word" for all of those. */
export function noteable(term: string): string | null {
  const t = term.normalize('NFC').trim().replace(/\s+/g, ' ');
  if (t.length < 2 || t.length > 60 || t.split(' ').length > 5) return null;
  // Ends on a letter or an abbreviation's dot: `Vor-` (half of *Vor- und
  // Nachteile*) is not a word to note.
  return /^\p{L}(?:[\p{L}\p{M}'’.\- ]*[\p{L}\p{M}.])?$/u.test(t) ? t : null;
}

const sameWord = (a: string, b: string) => a.normalize('NFC').trim().toLowerCase() === b.normalize('NFC').trim().toLowerCase();

export function isWanted(term: string): boolean {
  return wantedWords().some((w) => sameWord(w.term, term));
}

/** Note a word the corpus does not carry. Idempotent on the term, counting
 *  repeats: asking twice is a stronger signal than asking once, and the count is
 *  the only ranking a maintainer needs. */
export function noteWanted(term: string, met?: { ex: string; src: string }): void {
  const t = noteable(term);
  if (!t) return;
  const cur = wantedWords();
  const at = cur.findIndex((w) => sameWord(w.term, t));
  // The first sentence a word was met in is kept: it is the evidence, and a
  // repeat from a search (no sentence) or another text must not replace it.
  if (at >= 0) cur[at] = { ...cur[at], n: cur[at].n + 1, at: Date.now(), ...(met && !cur[at].ex ? met : {}) };
  else cur.push({ term: t, at: Date.now(), n: 1, ...(met ?? {}) });
  try { localStorage.setItem(WANTED_KEY, JSON.stringify(cur.slice(-WANTED_CAP))); } catch { /* quota */ }
  emit();
}

const WANTED_CAP = 500;
/** How many more words the list can take. */
export function wantedRoom(): number { return Math.max(0, WANTED_CAP - wantedWords().length); }

/** Note every missing word of a text at once (the scanner's "Note the N").
 *
 *  **Never evicts** (2026-11-20). One 200 KB text has over a thousand missing
 *  words, and noting them one by one through `noteWanted` pushed every earlier
 *  note off the 500-row cap, then evicted its own batch on every further press,
 *  with the button still offering more. A bulk note takes the room there is and
 *  says how much it took. Returns the number of new words noted. */
export function noteWantedMany(rows: { term: string; met?: { ex: string; src: string } }[]): number {
  const cur = wantedWords();
  let added = 0;
  for (const r of rows) {
    const t = noteable(r.term);
    if (!t || cur.some((w) => sameWord(w.term, t))) continue;
    if (cur.length >= WANTED_CAP) break;
    cur.push({ term: t, at: Date.now(), n: 1, ...(r.met ?? {}) });
    added++;
  }
  if (added) {
    try { localStorage.setItem(WANTED_KEY, JSON.stringify(cur)); } catch { return 0; }
    emit();
  }
  return added;
}

export function unwantWord(term: string): void {
  const next = wantedWords().filter((w) => !sameWord(w.term, term));
  try { localStorage.setItem(WANTED_KEY, JSON.stringify(next)); } catch { /* quota */ }
  emit();
}

/** The wanted list alone, as a file small enough to send — same reasoning as
 *  `exportFlags`: reporting a gap should not mean sending your whole history. */
export function exportWanted(): string {
  const rows = [...wantedWords()].sort((a, b) => b.n - a.n || b.at - a.at);
  return JSON.stringify({ app: 'lexi-wanted', v: 1, exportedAt: new Date().toISOString(), words: rows }, null, 2);
}

// ---- text size -------------------------------------------------------------
// The whole type ramp is rem-based, so scaling the root scales everything.
// Default (1) leaves <html> untouched so the browser/OS preference (incl. iOS
// Dynamic Type via -apple-system-body) governs; an explicit choice overrides.
const TEXTSCALE_KEY = 'lexi.textscale.v1';
export function textScale(): number {
  const v = parseFloat(localStorage.getItem(TEXTSCALE_KEY) || '1');
  return v >= 0.85 && v <= 1.3 ? v : 1;
}
export function applyTextScale(scale = textScale()) {
  document.documentElement.style.fontSize = scale === 1 ? '' : `${scale * 100}%`;
}
export function setTextScale(scale: number) {
  try {
    if (scale === 1) localStorage.removeItem(TEXTSCALE_KEY);
    else localStorage.setItem(TEXTSCALE_KEY, String(scale));
  } catch { /* quota */ }
  applyTextScale(scale);
  emit();
}

// ---- regional German *(2026-11-30)* ----------------------------------------
// Where the learner hears German, if they say. Jetzt adds what is said there
// (*viertel drei*, *Moin*, *Jänner*) beside the standard, never instead of it.
// Null, the default, is the standard alone.
const REGION_KEY = 'lexi.region.v1';
const REGION_IDS: readonly string[] = ['nord', 'sued', 'ost', 'at', 'ch'];
export function region(): Region | null {
  try {
    const v = localStorage.getItem(REGION_KEY);
    return v && REGION_IDS.includes(v) ? v as Region : null;
  } catch { return null; }
}
export function setRegion(r: Region | null) {
  try { if (r) localStorage.setItem(REGION_KEY, r); else localStorage.removeItem(REGION_KEY); } catch { /* quota */ }
  emit();
}

// ---- feedback tones *(2026-11-30)* -------------------------------------------
// Two short synthesized tones when an answer is checked (`lib/sound.ts`): not a
// voice, so not `lexi.sound.v1`, which stays reserved for an open one. On by
// default, off with one switch in Settings.
const CHIME_KEY = 'lexi.chime.v1';
export function chimeOn(): boolean {
  try { return localStorage.getItem(CHIME_KEY) !== '0'; } catch { return true; }
}
export function setChimeOn(on: boolean) {
  try { if (on) localStorage.removeItem(CHIME_KEY); else localStorage.setItem(CHIME_KEY, '0'); } catch { /* quota */ }
  emit();
}

// ---- single-key shortcuts *(2026-12-26)* --------------------------------------
// J, K, B and 1 to 9 act without a modifier. Someone who dictates to their computer
// says letters all day, so WCAG 2.1.4 asks for a way to switch such keys off. Arrows,
// Enter and Space are not characters and always work.
const KEYS_KEY = 'lexi.keys.v1';
export function singleKeysOn(): boolean {
  try { return localStorage.getItem(KEYS_KEY) !== '0'; } catch { return true; }
}
export function setSingleKeysOn(on: boolean) {
  try { if (on) localStorage.removeItem(KEYS_KEY); else localStorage.setItem(KEYS_KEY, '0'); } catch { /* quota */ }
  emit();
}

// ---- sound: retired 2026-11-26 ---------------------------------------------
// `lexi.sound.v1` switched the closed voices (VISION, *A closed voice*), so nothing
// reads it any more and its getter and setter went. The key stays in SETTING_KEYS: a
// learner's choice still round-trips through a backup, ready for the day an open voice
// exists. A person's recording plays only on a press (lib/voice.ts) and needs no switch.

// ---- daily reminder (the habit anchor) -----------------------------------
// A time of day, not a notification schedule. Local-first means there is no
// server to push from, so this drives three things that don't need one: the
// streak-risk banner on Home, a local notification while the app is open or
// installed, and a downloadable .ics the learner's real calendar owns — the
// only one of the three that reaches them on iOS with the app closed.
const REMINDER_KEY = 'lexi.reminder.v1';
/** "HH:MM" (24h, local) or null when the learner hasn't set one. */
export function reminderTime(): string | null {
  const v = localStorage.getItem(REMINDER_KEY);
  return v && /^\d{2}:\d{2}$/.test(v) ? v : null;
}
export function setReminderTime(t: string | null) {
  if (t) localStorage.setItem(REMINDER_KEY, t); else localStorage.removeItem(REMINDER_KEY);
  emit();
}

// ---- HD voice (Piper Thorsten, in-browser) -------------------------------
const HDVOICE_KEY = 'lexi.hdvoice.v1';
// Whether the in-context offer has already been made. Once, ever: a learner who
// said no meant it, and an app that keeps asking is the reason people stop reading
// its banners at all.
const HDOFFER_KEY = 'lexi.hdoffer.v1';
export function hdOffered(): boolean { return localStorage.getItem(HDOFFER_KEY) === '1'; }
export function markHdOffered() {
  try { localStorage.setItem(HDOFFER_KEY, '1'); } catch { /* quota */ }
  emit();
}

export function hdVoice(): boolean { return localStorage.getItem(HDVOICE_KEY) === '1'; }
export function setHdVoice(on: boolean) {
  if (on) localStorage.setItem(HDVOICE_KEY, '1'); else localStorage.removeItem(HDVOICE_KEY);
  emit();
}

// ---- FSRS desired retention ----------------------------------------------
// The target probability of recall FSRS schedules for. Higher = shorter
// intervals, more reviews, higher recall; lower = fewer reviews. 0.90 is the
// accepted sweet spot. Persisted here; applied to the scheduler engine.
const RETENTION_KEY = 'lexi.retention.v1';
export const DEFAULT_RETENTION = 0.9;
export function retention(): number {
  // Hidden under focus, like pace: the recommended target applies, the stored
  // one is kept.
  if (!FOCUS.tuning) return DEFAULT_RETENTION;
  const v = parseFloat(localStorage.getItem(RETENTION_KEY) || '');
  return v >= 0.7 && v <= 0.97 ? v : DEFAULT_RETENTION;
}
export function setRetentionTarget(r: number) {
  localStorage.setItem(RETENTION_KEY, String(r));
  setRetention(r);
  emit();
}
// Apply the stored target to the engine at startup.
setRetention(retention());

// ---- stats ---------------------------------------------------------------
interface Counts { count: number; learned: number; known: number; recalled: number; due: number; newCount: number; }

/** The two numbers, and why they are two.
 *
 *  `known` counts cards in FSRS Review — and the card it counts is the *flip*,
 *  whose front is always the German. So it has only ever measured **recognition**:
 *  shown the German, could you retrieve the meaning. That is a real measurement of
 *  a real thing, and it is not the same thing as knowing a word.
 *
 *  `recalled` counts the same word's **recall** drill reaching Review — English in,
 *  German out, article included. It is the productive half, it is strictly harder,
 *  and it stays a separate number rather than being averaged in. Reporting one
 *  blended figure is the trick `readiness.ts` already refuses for preparation and
 *  performance; this is that rule applied to the app's headline currency.
 *
 *  Expect `recalled` ≤ `known` in normal use — a word only becomes eligible for a
 *  recall drill in a session once its flip has reached Review — but it is counted
 *  independently rather than assumed, because the Fundamentals drill deliberately
 *  bypasses that gate and a learner may produce a word the flip has not yet
 *  consolidated. An invariant that is merely *usually* true should not be encoded
 *  as arithmetic. */
function countsFor(words: Word[], recalledIds = recalledWords()): Counts {
  const now = Date.now();
  let learned = 0, known = 0, recalled = 0, due = 0, newCount = 0;
  for (const w of words) {
    if (recalledIds.has(w.id)) recalled++;
    const c = live.get(w.id);
    if (!c || c.state === State.New) { newCount++; continue; }
    learned++;
    if (c.state === State.Review) known++;
    if (isDue(c, now)) due++;
  }
  return { count: words.length, learned, known, recalled, due, newCount };
}

/** The words whose recall drill has reached Review. Read off the learner's own cards:
 *  asking `live` for a `gym:recall:` key per word built 14,000 strings a count, and one
 *  screen counts the lexicon several times. A caller that counts in a loop reads it once. */
const RECALL = 'gym:recall:';
function recalledWords(): Set<string> {
  const out = new Set<string>();
  for (const [id, c] of live) if (c.state === State.Review && id.startsWith(RECALL)) out.add(id.slice(RECALL.length));
  return out;
}

export function groupStats(): GroupStat[] {
  const recalled = recalledWords();
  const out: GroupStat[] = [];
  for (const group of GROUP_SECTORS.keys()) {
    const words = WORDS.filter((w) => SECTOR_GROUP.get(w.field) === group && inLevels(w));
    if (words.length === 0) continue;
    const c = countsFor(words, recalled);
    const sectors = new Set(words.map((w) => w.field)).size;
    out.push({ name: group, ...c, coverage: c.count ? c.learned / c.count : 0, sectors });
  }
  return out.sort((a, b) => b.count - a.count);
}

export function sectorStats(group?: string): SectorStat[] {
  const recalled = recalledWords();
  return SECTORS
    .filter((s) => !group || s.group === group)
    .map((s) => {
      const words = (WORDS_BY_SECTOR.get(s.name) ?? []).filter(inLevels);
      const c = countsFor(words, recalled);
      // The levels of the cards counted, not of the whole sector: "171 cards ·
      // A1–C1" under an A1–B1 filter read as 171 cards running up to C1.
      const levels = s.levels.filter((l) => words.some((w) => w.level === l));
      return { name: s.name, group: s.group, levels, ...c,
        coverage: c.count ? c.learned / c.count : 0 };
    })
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count);
}

export function totals(): Counts & { coverage: number } {
  const c = countsFor(WORDS.filter(inLevels));
  return { ...c, coverage: c.count ? c.learned / c.count : 0 };
}

/** Cards the learner has learned that their level filter currently excludes.
 *
 *  **The number that stops Fortschritt contradicting itself.** Narrowing the
 *  filter is one tap in Settings, and it silently re-bases every figure on the
 *  surface: the C1 persona, studying B2–C1 with a 120-day streak, reads
 *  *"Words you know **0** of 1,659 · **0 seen**"* while the level strip beneath
 *  it shows A1 at 39%. Both are true and together they read as data loss.
 *
 *  So the headline can say where the rest went. Deliberately counts `learned`
 *  rather than `known`, matching the "seen" figure it sits next to. */
export function knownOutOfScope(): number {
  return countsFor(WORDS.filter((w) => !inLevels(w))).learned;
}

/** Per-CEFR-level progress across the WHOLE lexicon (ignores the active filter). */
export interface LevelStat extends Counts { level: CEFR; coverage: number; }
export function levelStats(): LevelStat[] {
  const recalled = recalledWords();
  return ALL_LEVELS.map((level) => {
    const c = countsFor(WORDS.filter((w) => w.level === level), recalled);
    return { level, ...c, coverage: c.count ? c.learned / c.count : 0 };
  });
}

// ---- placement -----------------------------------------------------------
const PLACEMENT_KEY = 'lexi.placement.v1';
export function placementLevel(): CEFR | null {
  const v = localStorage.getItem(PLACEMENT_KEY);
  return (v && (ALL_LEVELS as string[]).includes(v)) ? (v as CEFR) : null;
}
/** The level to teach at when nobody has been placed yet.
 *
 *  `PathCard` used to fall back to
 *  `[...ALL_LEVELS].reverse().find((l) => filter.has(l))` — the *highest* level in
 *  the filter. The filter defaults to all six, so an unplaced learner was offered
 *  **C2** grammar and a C2 syllabus. It was masked because the first-run chain put
 *  placement before anything else and `PathCard` is hidden in week one; moving the
 *  session first makes "unplaced" the ordinary state and would have made C2 the
 *  ordinary answer.
 *
 *  Lowest in-filter level rather than highest: a learner who has told us nothing is
 *  far likelier to be a beginner than a near-native, and being offered A1 when you
 *  are C1 costs a tap, while the reverse costs the whole first impression. */
const firstLevel = (): CEFR => placementLevel() ?? ALL_LEVELS.find((l) => levelFilter.has(l)) ?? 'A1';

/** How much of a level has to be met before the next one is the learner's level. Not
 *  all of it: a handful of words skipped in passing should not hold a level open. */
export const LEVEL_DONE = 0.95;

let levelMemo: { version: number; done: Set<CEFR> } | null = null;
/** The levels whose words the learner has met, all but a few of them. */
function doneLevels(): Set<CEFR> {
  if (levelMemo?.version === version) return levelMemo.done;
  const all = new Map<CEFR, number>(), met = new Map<CEFR, number>();
  for (const w of WORDS) {
    all.set(w.level, (all.get(w.level) ?? 0) + 1);
    if (statusOf(w.id) !== 'new') met.set(w.level, (met.get(w.level) ?? 0) + 1);
  }
  const done = new Set(ALL_LEVELS.filter((l) => (all.get(l) ?? 0) > 0 && (met.get(l) ?? 0) / (all.get(l) ?? 1) >= LEVEL_DONE));
  levelMemo = { version, done };
  return done;
}

/** The level the learner is working at: where they were placed, or began, and then up
 *  one each time a level's words are met.
 *
 *  **It used to be the placement for good** *(until 2026-12-25)*. Nothing moved it but
 *  sitting the test again, so a learner who finished A1 found the course, the recap's
 *  *next in your course* and the exam room still opening at A1. */
export function studyLevel(): CEFR {
  const done = doneLevels();
  const from = ALL_LEVELS.indexOf(firstLevel());
  return ALL_LEVELS.slice(from).find((l) => !done.has(l)) ?? 'C2';
}

/** A level just finished: open the next one to *Heute* and say which, once.
 *
 *  Without it a learner placed at A1 who had met every A1 word reached *All clear* and
 *  stayed there, because the filter the placement set never grew. */
export function levelUp(): { finished: CEFR; next: CEFR } | null {
  const done = doneLevels();
  const top = [...ALL_LEVELS].reverse().find((l) => levelFilter.has(l));
  if (!top || !done.has(top)) return null;
  const next = ALL_LEVELS[ALL_LEVELS.indexOf(top) + 1];
  if (!next) return null;
  setLevels(new Set([...levelFilter, next]));
  return { finished: top, next };
}
export function setPlacementLevel(l: CEFR | null) {
  if (l) localStorage.setItem(PLACEMENT_KEY, l); else localStorage.removeItem(PLACEMENT_KEY);
  emit();
}

// ---- profile -------------------------------------------------------------
// A light local profile: an editable display name (the CEFR level + streak come
// from placement/visits). Built implicitly at onboarding; editable in Profile.
const PROFILE_NAME_KEY = 'lexi.profile.name.v1';
export function profileName(): string { return localStorage.getItem(PROFILE_NAME_KEY) || ''; }
export function setProfileName(name: string) {
  const v = name.trim();
  if (v) localStorage.setItem(PROFILE_NAME_KEY, v); else localStorage.removeItem(PROFILE_NAME_KEY);
  emit();
}

// ---- onboarding ----------------------------------------------------------
const ONBOARDED_KEY = 'lexi.onboarded.v1';
export function onboarded(): boolean { return localStorage.getItem(ONBOARDED_KEY) === '1'; }
/** Has this learner done anything here on purpose: a session, a graded card, a saved
 *  word? The welcome asks this and not `onboarded()` alone, because only its own button
 *  sets that flag: somebody who scrolled past, saved words and studied them was greeted
 *  as a stranger again the next day (2026-12-26). */
export function hasBegun(): boolean { return onboarded() || hasLearnerWork(); }
export function setOnboarded(v = true) {
  if (v) localStorage.setItem(ONBOARDED_KEY, '1'); else localStorage.removeItem(ONBOARDED_KEY);
  emit();
}

/** How much of the first session is reserved for cards the app can actually drill.
 *
 *  A third, which is three cards of ten. Enough that gender and plural both fire on
 *  day one; small enough that the opening is still the frequency list rather than a
 *  noun list. */
const FIRST_RUN_NOUN_SHARE = 0.3;

/** A gentle first session: the n lowest-level unseen words in the current scope,
 *  commonest first, **with room kept for the questions this app asks.**
 *
 *  ## Ordered, not composed — and the reservation is not a syllabus
 *
 *  VISION open decision 5. Ordering by frequency inside a band is right and it is
 *  not sufficient, because *frequency rank and drillability are different
 *  properties*. Measured on 2026-09-09, straight rank gave a first twenty of
 *  `sie · auf · sein · aus · auch · stehen · so · sollen · sagen · er …` — correct
 *  German, correctly ordered, **and not one noun until position 22**. Two of the
 *  scheduler's three drills are properties of nouns, so `eligibleModes` was empty
 *  for every card in the opening session and the app could ask exactly one kind of
 *  question on the day it most needs to show what it is.
 *
 *  The refusal that governs this is a real one — the authored syllabus was deleted
 *  on 2026-09-05 and a hand-picked first ten would bring it back through the side
 *  door. So nothing here picks a card. It states a property the *session* must have
 *  ("it must be able to ask every question this app asks") and fills it by the same
 *  rank as everything else: `das Jahr` (43), `die Arbeit` (69), `das Land` (78) are
 *  chosen by the frequency list, not by a teacher.
 *
 *  Only the first run. From the second session on, `weakestSectors` spreads fresh
 *  picks across sectors and nouns arrive on their own; a standing quota there would
 *  be a thumb on the scale for no measured reason.
 */
export function firstRunIds(n = 10): string[] {
  const rank = (a: Word, b: Word) =>
    (ALL_LEVELS.indexOf(a.level) - ALL_LEVELS.indexOf(b.level)) || byFrequency(a, b);
  const pool = WORDS
    .filter((w) => w.kind === 'word' && inLevels(w) && statusOf(w.id) === 'new')
    // Band first, then commonest-within-band. Band alone put whatever the corpus
    // happened to list first in front of a learner's very first ten cards; "A1"
    // spans several thousand frequency ranks, so that was close to arbitrary.
    // Unranked words keep their relative order and follow — see lib/freq.ts.
    .sort(rank);

  const head = pool.slice(0, n);
  // A gender is the whole test: it is what makes a card a noun to this app, and it
  // is what both noun drills need. Plural is not required — `das Geld` has none and
  // is still a card the gender drill can teach.
  const want = Math.max(1, Math.round(n * FIRST_RUN_NOUN_SHARE));
  const have = head.filter((w) => w.gender).length;
  if (have >= want || head.length < n) return head.map((w) => w.id);

  const inHead = new Set(head.map((w) => w.id));
  // Rank order, but a gender the session does not have yet wins a tie against one it
  // does. Straight rank gave `das Ende` (25), `das Jahr` (43), `das Geld` (55) — three
  // nouns, one gender, and a first gender drill whose answer is always *das*. A drill
  // with a constant answer teaches the constant. This is the same kind of rule as the
  // reservation itself: a property the session must have, filled by the frequency
  // list, with no card named. `die Arbeit` (69) is the one it reaches for, and it is
  // reached for because it is 69th.
  const seen = new Set(head.filter((w) => w.gender).map((w) => w.gender));
  const candidates = pool.filter((w) => w.gender && !inHead.has(w.id));
  const promote: Word[] = [];
  while (promote.length < want - have) {
    const next = candidates.find((w) => !promote.includes(w) && !seen.has(w.gender))
      ?? candidates.find((w) => !promote.includes(w));
    if (!next) break;
    promote.push(next);
    seen.add(next.gender);
  }
  if (promote.length === 0) return head.map((w) => w.id);
  // Drop from the *back* of the head, so the commonest words of all are never the
  // ones displaced — and re-sort, so the session still runs in frequency order and
  // the promoted nouns are not a block bolted onto the end.
  //
  // `promote.length`, never `want`: a corpus with no noun left to promote must give
  // back a session of n, not a short one. The first version displaced the quota
  // rather than the arrivals and handed back two cards when asked for three.
  const keep = head.filter((w) => w.gender).concat(
    head.filter((w) => !w.gender).slice(0, n - have - promote.length),
  );
  return [...keep, ...promote].sort(rank).map((w) => w.id);
}
// ---- saved texts ---------------------------------------------------------
// BACKLOG Now #2 Phase 2: the app's first return mechanism that is not about the
// app. Everything else brings a learner back to see their own numbers move; a
// saved text brings them back because they want to read *it*, and the meter
// beside it moves on its own as they study.
//
// The **body** is stored, not a list of ids, and that is the whole point: the
// coverage figure has to be recomputed against today's FSRS state, so a snapshot
// of which words were unknown last week would defeat the feature.
//
// ⚠️ Learner-supplied text only. BACKLOG is explicit that a bundled feed of
// someone else's journalism is a licensing question nobody has answered — DW's
// *Langsam gesprochene Nachrichten* is the obvious fit and is **not**
// automatically redistributable. Nothing here ships content; it stores what the
// learner pasted, on their own device.
const TEXTS_KEY = 'lexi.texts.v1';
/** Enough to come back to, small enough not to threaten the 5MB localStorage
 *  budget the rest of the store shares. A text past the cap is stored truncated
 *  rather than rejected, because a coverage figure over the first 40k characters
 *  is still the honest answer for the part that was kept. */
const MAX_TEXTS = 24;
const MAX_TEXT_CHARS = 40_000;

export interface SavedText { id: string; title: string; body: string; at: number }

export function savedTexts(): SavedText[] {
  try {
    const raw = localStorage.getItem(TEXTS_KEY);
    if (!raw) return [];
    const p = JSON.parse(raw) as SavedText[];
    return Array.isArray(p) ? p.filter((t) => t && typeof t.body === 'string' && t.body.trim()) : [];
  } catch { return []; }
}

function writeTexts(list: SavedText[]) {
  try { localStorage.setItem(TEXTS_KEY, JSON.stringify(list.slice(0, MAX_TEXTS))); }
  catch { /* quota — the newest save is dropped rather than corrupting the list */ }
  emit();
}

/** Saves, newest first. Re-saving the same body updates its title and timestamp
 *  instead of filling the list with copies of one article. */
export function saveText(title: string, body: string): SavedText | null {
  const trimmed = body.trim();
  if (!trimmed) return null;
  const list = savedTexts();
  const existing = list.find((t) => t.body === trimmed.slice(0, MAX_TEXT_CHARS));
  const entry: SavedText = existing
    ? { ...existing, title: title.trim() || existing.title, at: Date.now() }
    : { id: `txt:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        title: title.trim() || 'Untitled', body: trimmed.slice(0, MAX_TEXT_CHARS), at: Date.now() };
  writeTexts([entry, ...list.filter((t) => t.id !== entry.id)]);
  return entry;
}

export function removeText(id: string): void {
  writeTexts(savedTexts().filter((t) => t.id !== id));
}

// ---- this week's focus ---------------------------------------------------
// Perfekt is most of what an A2 course spends a month on, and the app served it as
// one of four random transform targets — so a learner working on it got it roughly
// a quarter of the time, and could not say so. Randomness is right for *coverage*
// and wrong for a syllabus: a course moves through one thing at a time.
//
// A focus doesn't narrow the queue or hide anything. It weights which grammatical
// target the tense drills choose, so the thing the learner is studying this week
// comes up more often than chance. Set it, and it stays until changed.
const FOCUS_KEY = 'lexi.focus.v1';

export function focusTense(): string | null {
  const v = localStorage.getItem(FOCUS_KEY);
  return v && v !== 'none' ? v : null;
}
export function setFocusTense(key: string | null) {
  try {
    if (key) localStorage.setItem(FOCUS_KEY, key); else localStorage.removeItem(FOCUS_KEY);
  } catch { /* quota */ }
  emit();
}

const INTERESTS_KEY = 'lexi.interests.v1';
export function interests(): Set<string> {
  try {
    const a = JSON.parse(localStorage.getItem(INTERESTS_KEY) || '[]');
    return new Set(Array.isArray(a) ? (a as string[]) : []);
  } catch { return new Set(); }
}
export function setInterests(next: Set<string>) {
  try { localStorage.setItem(INTERESTS_KEY, JSON.stringify([...next])); } catch { /* quota */ }
  emit();
}
export function toggleInterest(name: string) {
  const next = interests();
  if (next.has(name)) next.delete(name); else next.add(name);
  setInterests(next);
}
/** Selectable interest topics — the 16 fine corpus groups with live card counts,
 *  largest first. User-mined sectors carry no fine group, so they're excluded. */
export function topicOptions(): { name: string; cards: number }[] {
  const counts = new Map<string, number>();
  for (const w of WORDS) {
    const fg = SECTOR_FINEGROUP.get(w.field);
    if (!fg) continue;
    counts.set(fg, (counts.get(fg) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, cards]) => ({ name, cards }))
    .sort((a, b) => b.cards - a.cards);
}

// ---- level milestones ----------------------------------------------------
const MILESTONE_KEY = 'lexi.milestones.v1';
const THRESHOLDS = [25, 50, 75, 100];
type MilestoneMap = Partial<Record<CEFR, number>>;

/**
 * At most one level-milestone line per recap. Per-band high-water marks ratchet
 * up: seeded silently on first sight (so returning users aren't dumped 25/50/75
 * at once) and never re-fired when an FSRS lapse drops a band back below a
 * threshold. Mutates the stored map — call exactly once per recap.
 */
export function checkMilestones(): string | undefined {
  let map: MilestoneMap = {};
  try { map = JSON.parse(localStorage.getItem(MILESTONE_KEY) || '{}') || {}; } catch { map = {}; }
  let bestLevel: CEFR | null = null;
  let bestThr = 0;
  let changed = false;
  for (const s of levelStats()) {
    if (s.count === 0) continue;
    const pct = Math.round((s.known / s.count) * 100);
    const thr = THRESHOLDS.filter((t) => t <= pct).pop() ?? 0;
    const prev = map[s.level];
    if (prev === undefined) { map[s.level] = thr; changed = true; continue; } // seed silently
    if (thr > prev) {
      map[s.level] = thr; changed = true;
      if (thr > bestThr) { bestThr = thr; bestLevel = s.level; }
    }
  }
  if (changed) { try { localStorage.setItem(MILESTONE_KEY, JSON.stringify(map)); } catch { /* quota */ } }
  return bestLevel && bestThr > 0 ? `${bestLevel} is ${bestThr}% Known` : undefined;
}

// ---- completion ------------------------------------------------------------
// FSRS never finishes. Coverage climbs asymptotically, `statusOf` has three
// states and none of them is *done*, and the only closure in the app is
// "session complete" — which recurs daily and therefore means nothing over a
// month. Spaced repetition's honest promise ("this never ends, that's the
// point") is pedagogically right and motivationally brutal.
//
// A sector every card of which has reached FSRS Review is a real, finite thing
// to have finished. It is **ratcheted**, exactly like the level milestones
// above: a later lapse can take a card back out of Review, but it cannot take
// back something you earned. Unlike `checkMilestones` this does *not* seed
// silently — a completion is a durable collection, not a notification, so a
// learner who has genuinely finished a sector should see it the first time we
// look, not never.
//
// Sectors are measured across every level, not the active CEFR filter, so
// narrowing the filter can't manufacture a completion.
const COMPLETIONS_KEY = 'lexi.completions.v1';
export interface Completion { id: string; name: string; at: number }

export function completions(): Completion[] {
  try {
    const a = JSON.parse(localStorage.getItem(COMPLETIONS_KEY) || '[]');
    return Array.isArray(a) ? (a as Completion[]).filter((c) => typeof c?.id === 'string') : [];
  } catch { return []; }
}

/** Record any sector that is now fully known. Returns only what was newly
 *  earned by this call, so the recap can name it once. */
export function checkCompletions(): Completion[] {
  const existing = completions();
  const have = new Set(existing.map((c) => c.id));
  const added: Completion[] = [];

  for (const s of SECTORS) {
    if (have.has(s.name)) continue;
    const words = WORDS_BY_SECTOR.get(s.name) ?? [];
    if (words.length === 0) continue;
    if (words.every((w) => statusOf(w.id) === 'known')) {
      added.push({ id: s.name, name: s.name, at: Date.now() });
    }
  }

  if (added.length) {
    try { localStorage.setItem(COMPLETIONS_KEY, JSON.stringify([...existing, ...added])); } catch { /* quota */ }
    emit();
  }
  return added;
}

/** Has this sector been earned? Cheap enough to call per deck card. */
export function isComplete(sector: string): boolean {
  return completions().some((c) => c.id === sector);
}

// ---- visits / streak -----------------------------------------------------
// The `visits` array + its persistence live in the persistence section above
// (hydrated from IndexedDB).
// The day boundary for everything the learner experiences as "a day": visits and
// therefore `streak()`, the review log, the daily snapshots, the goal's days-left.
//
// It must be the LEARNER'S midnight, not UTC's. `toISOString().slice(0,10)` — what
// this was — is the UTC calendar date, and for anyone west of Greenwich an evening
// session already belongs to tomorrow. Studying at 16:00 Tuesday and 18:00
// Wednesday in Los Angeles produced the keys 08-04 and 08-06: a one-day hole, so
// the streak reset to 1 after two genuinely consecutive days. East of Greenwich it
// fails the other way — 01:00 and 23:00 on one Berlin day produced two keys and
// inflated the streak.
//
// Every fake-timer test pinned the clock to 12:00Z, which is the one hour of the
// day where the UTC date agrees with every plausible local date, so the suite
// could not see it. See the timezone cases in store-session.test.ts.
function todayKey(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** The learner's local day `daysAgo` days back (negative: ahead), as YYYY-MM-DD.
 *  Exported because five places outside this file built day keys with
 *  `toISOString()`, the UTC date: Singapore's mornings resumed nothing, Toronto's
 *  evenings labelled tomorrow, and the reminder fired twice (2026-11-20). Steps
 *  by calendar day, not by 24 h, so a DST change lands on the right day. */
export function localDayKey(daysAgo = 0, from = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() - daysAgo);
  return todayKey(d);
}

/** Local midnight of a YYYY-MM-DD key, as ms. Use this — not `Date.parse(key)`,
 *  which reads a bare date as UTC — whenever a day key is compared against a real
 *  timestamp (a card's `due`, `Date.now()`). Key-to-key *differences* elsewhere in
 *  this file deliberately keep parsing as UTC midnight: both sides get the same
 *  treatment, so the day count is right and immune to DST-length days. */
function dayStart(key: string) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
}

export function recordVisit() {
  // Before hydrate, `visits` is about to be replaced by what is stored, and the
  // write is refused anyway; remember the visit and record it after.
  if (!hydrated) { pendingBoot.visit = true; return; }
  const t = todayKey();
  if (!visits.includes(t)) { visits.push(t); unwritten[VISITS_KEY].push(t); persistVisits(); }
}

/** Whether any card was actually graded today. Distinct from a visit: opening
 *  the app records a visit, so streak() alone can't tell "studied" from "looked
 *  at the home screen" — and a reminder that fires after you've already done
 *  your reviews is the fastest way to get notifications switched off. */
export function reviewedToday(): boolean {
  return (reviewLog()[todayKey()]?.n ?? 0) > 0;
}

/** Distinct days this learner has opened Lexi. The honest measure of "how new am
 *  I" — a streak resets, and a card count says nothing about elapsed time. */
export function visitCount(): number { return new Set(visits).size; }

// ---- study days: what the streak counts ------------------------------------
// **A day counts when the learner did something deliberate** — graded a card or
// saved a word. *2026-09-25, from the panel review.*
//
// The streak used to count *visits*, and a visit is recorded the moment the app
// mounts. So a stranger's very first screen already carried a flame, and — worse —
// a learner could keep a thirty-day streak by opening the feed and scrolling while
// the reviews that actually do the teaching piled up unseen. The one habit signal
// in the app was rewarding the one surface that never grades. That is the same
// line the feed draws everywhere else: a thumb moving is not evidence, a press is.
// Visits stay (`visitCount`, `lastGapDays`): "how new am I" and "how long was I
// away" are questions about opening the app, and they keep answering them.
//
// **Nothing anybody earned is taken away.** Days before the switch cannot be told
// apart after the fact, so on the first boot that has this key missing every
// *earlier* visit is carried over as a study day (`migrateStudyDays`). Only today,
// and every day after, has to be earned by a press.
const STUDY_KEY = 'lexi.studydays.v1';

function readStudyDays(): string[] {
  try {
    const a = JSON.parse(localStorage.getItem(STUDY_KEY) || '[]');
    return Array.isArray(a) ? a.filter((d): d is string => typeof d === 'string') : [];
  } catch { return []; }
}
function writeStudyDays(days: string[]) {
  try { localStorage.setItem(STUDY_KEY, JSON.stringify(days)); } catch { /* quota */ }
}

/** Seed the study days from the visit log, once. Called from `hydrate()`, which is
 *  the first moment the visits are in memory. Today is left out on purpose: the
 *  switch happened today, so today is judged by the new rule. */
function migrateStudyDays() {
  try { if (localStorage.getItem(STUDY_KEY) !== null) return; } catch { return; }
  const t = todayKey();
  writeStudyDays([...new Set(visits)].filter((d) => d < t).sort());
}

/** Record today as a study day. Called by a grade and by a save — nothing else. */
function noteStudyDay() {
  const t = todayKey();
  const days = readStudyDays();
  if (!days.includes(t)) { days.push(t); writeStudyDays(days); }
}

/** Take today back out when an undo or an unsave leaves nothing deliberate in it.
 *  A day you studied and then undid to nothing reads as unstudied, the same rule
 *  `unbumpReviewLog` applies to the daily counts. */
function recheckStudyDay() {
  if (reviewedToday() || savedToday() > 0) return;
  const t = todayKey();
  const days = readStudyDays();
  if (days.includes(t)) writeStudyDays(days.filter((d) => d !== t));
}

/** Did the learner do something deliberate today? */
export function studiedToday(): boolean { return readStudyDays().includes(todayKey()); }

export function streak(): number {
  const set = new Set(readStudyDays());
  let n = 0;
  const d = new Date();
  if (!set.has(todayKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(todayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---- comeback (streaks are memories, not debts) ---------------------------
/** Longest run of consecutive study days, ever. A zeroed current streak after a
 *  life event shouldn't erase the record — this is what "your 41-day streak is
 *  safe" reads from. */
export function longestStreak(): number {
  const days = [...new Set(readStudyDays())].sort();
  let best = 0, run = 0;
  let prev = 0;
  for (const d of days) {
    const t = new Date(d + 'T00:00:00Z').getTime();
    run = prev && t - prev === 86_400_000 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}

/** Days since the most recent visit before today (null = first day ever). */
export function lastGapDays(): number | null {
  const t = todayKey();
  const prior = [...new Set(visits)].filter((d) => d < t).sort();
  if (prior.length === 0) return null;
  const last = new Date(prior[prior.length - 1] + 'T00:00:00Z').getTime();
  const today = new Date(t + 'T00:00:00Z').getTime();
  return Math.round((today - last) / 86_400_000);
}

// ---- backlog burn-down ----------------------------------------------------
// Track the peak of the due backlog so a week of clearing reads as progress
// through something finite ("190 of 312 cleared"), not an endless grind.
// The peak resets once the backlog is fully cleared.
const BACKLOG_PEAK_KEY = 'lexi.backlogpeak.v1';
export function backlogPeak(): number {
  const v = parseInt(localStorage.getItem(BACKLOG_PEAK_KEY) || '0', 10);
  return Number.isFinite(v) && v > 0 ? v : 0;
}
/** Record today's observed backlog; ratchets the peak up, clears it at zero. */
export function noteBacklog(dueTotal: number) {
  try {
    if (dueTotal <= 0) { localStorage.removeItem(BACKLOG_PEAK_KEY); return; }
    if (dueTotal > backlogPeak()) localStorage.setItem(BACKLOG_PEAK_KEY, String(dueTotal));
  } catch { /* quota */ }
}

// ---- backup: export / import ---------------------------------------------
// A portable snapshot the learner controls, so a cleared cache (or a new device)
// isn't fatal. Carries progress (cards / misses / visits) plus non-secret
// settings; the API key is deliberately excluded.
const SETTING_KEYS = [
  'lexi.placement.v1', 'lexi.levels.v1', 'lexi.milestones.v1', 'lexi.snap.v1',
  'lexi.onboarded.v1', 'lexi.retention.v1', 'lexi.hdvoice.v1', 'lexi.theme.v1',
  'lexi.profile.name.v1', 'lexi.interests.v1', 'lexi.flags.v1', 'lexi.goal.v1',
  'lexi.focus.v1', 'lexi.pace.v1',
  // Single-key shortcuts, off for a learner who dictates (2026-12-26).
  'lexi.keys.v1',
  // The course: films watched (2026-11-19), chapters read (2026-11-28).
  'lexi.films.v1', 'lexi.kurs.v1',
  // The plan and the reading, listening and speaking log; the library's bookmarks (both
  // 2026-12-25).
  'lexi.plan.v1', 'lexi.library.v1',
  // The exam room's sittings and short-test bests (restored 2026-11-26). A sitting
  // is an afternoon of the learner's own work — the letter they wrote is in it.
  // Literal keys, not imports: lib/exam-store.ts is a lazy chunk.
  'lexi.exam.v1', 'lexi.quiz.v1',
  // Four keys that were never in the backup, all found on 2026-09-05 by auditing
  // this array against the key declarations above it rather than by anything
  // failing. Commitment 2 is the rule: **the backup is the only copy, so anything
  // the learner authored belongs in it.**
  //
  //   saved / faves   the feed's two lists — the words they *chose*
  //   drillmodes      which drills they switched off
  //   texts           the passages they pasted into the text scanner, which is
  //                   the most obviously *theirs* thing in the whole app and the
  //                   one nobody would think to look for
  //
  // A learner restoring on a new phone got their entire FSRS history back and
  // none of these.
  'lexi.saved.v1', 'lexi.faves.v1', 'lexi.drillmodes.v1', 'lexi.texts.v1',
  // Rides the backup like every other list the learner built. It is not
  // scheduling state, but it *is* theirs, and a restore that silently resets
  // "words met" to zero is a restore that lost something.
  'lexi.exposures.v1',
  // Words looked up and not found. Authored by the learner in the strongest
  // sense — they went looking.
  'lexi.wanted.v1',
  'lexi.reviewlog.v1', 'lexi.textscale.v1', 'lexi.sound.v1', 'lexi.reminder.v1',
  // Where they hear German, and whether answers chime (both 2026-11-30).
  'lexi.region.v1', 'lexi.chime.v1',
  'lexi.completions.v1',
  // The days the streak counts (a grade or a save) — see `STUDY_KEY`. Without it a
  // restore would re-seed them from visits, which is the rule it replaced.
  'lexi.studydays.v1',
  // Added 2026-09-24, and the first one was missing since it existed: every
  // class-pack word lives here, so a restore brought back those cards' FSRS state
  // and dropped the cards (LESSONS, Class 11).
  'lexi.userwords.v1',
  // The reader's own state (lib/reader/library.ts). Literal keys, not imports:
  // library.ts imports this file. 'lexi.news.topics.v1' is the topics a learner
  // chose while Lexi carried news stories (until 2026-12-12): inert now, and still
  // carried, because a backup round trip must not lose a learner's setting.
  'lexi.news.topics.v1', 'lexi.reading.v1', 'lexi.savedfrom.v1', 'lexi.journal.v1',
  // Whether the world brief is in the feed (lib/brief/brief.ts, 2026-12-12).
  'lexi.brief.v1',
  // Deliberately NOT 'lexi.tutor.code.v1' (the removed tutor's access code, which
  // an older install may still hold) or the old 'lexi.ai.key.v1'. A backup file is
  // meant to be carried around and handed over; a credential in it would be a
  // secret in plain text.
];

/** Whether stored progress has loaded. Before it has, an export is refused. */
export function isHydrated(): boolean { return hydrated; }

/** Whether this device holds anything the learner made: a schedule, a saved or
 *  noted word, a pasted text. The Mac app writes no automatic backup of nothing, so
 *  an app opened on empty storage can never rotate a real backup away (lib/shell.ts). */
export function hasLearnerWork(): boolean {
  return live.size > 0 || savedWords().length > 0 || wantedWords().length > 0 || savedTexts().length > 0;
}

/** Serialize all progress + non-secret settings to a JSON backup string. */
// Local-first means a cleared cache is unrecoverable, and the export has always
// been passive — nothing ever suggested it (UX-PATHS S3). Recording when one was
// last taken is what lets Today ask once, after there is something worth losing.
const BACKUP_KEY = 'lexi.backup.v1';
/** Day the last backup was exported, or null if never. */
export function lastBackup(): string | null { return localStorage.getItem(BACKUP_KEY); }
export function noteBackup() {
  try { localStorage.setItem(BACKUP_KEY, todayKey()); } catch { /* quota */ }
  emit();
}

// **Two things the backup did not carry until 2026-09-25** (panel review): the
// attempt log, which `missStats` ranks blind spots by, and the review ledger
// (`lib/ledger.ts`) — the one record that can rebuild a card and the thing
// docs/BACKEND.md says a merge between devices would need. A restore on a new phone
// brought the schedule back and started both from nothing. The ledger is read from
// IndexedDB, so it rides `exportBackup`, the async door the UI uses; `exportData`
// stays synchronous for the callers that only need the snapshot.
export function exportData(extra: { ledger?: ReviewEvent[] } = {}): string {
  // A backup taken before progress has loaded is an empty file that *looks*
  // like a backup, and it was recorded as taken, so the nudge never asked again.
  // Restored on a new phone, it erases everything (2026-11-20). An IndexedDB
  // that timed out at boot reads as empty too.
  if (!hydrated || (localOnly && live.size === 0)) {
    throw new Error('Your progress hasn’t finished loading, so there’s nothing safe to save yet. Reload Lexi and try again.');
  }
  const settings: Record<string, string> = {};
  for (const k of SETTING_KEYS) { const v = localStorage.getItem(k); if (v != null) settings[k] = v; }
  noteBackup();
  return JSON.stringify({
    app: 'lexi', v: 1, exportedAt: new Date().toISOString(),
    cards: cardsObject(), misses, attempts, visits, settings,
    ...(extra.ledger ? { ledger: extra.ledger } : {}),
  });
}

/** **The history is on this device and not on this screen** *(2026-12-26)*. IndexedDB
 *  would not open at launch and does now, so this page holds only what was done since.
 *  A backup taken here would be that and nothing more, and recorded as taken; a restore
 *  would go to localStorage, under a history the next launch reads first. A reload is
 *  all either needs. */
async function refuseHalfLoaded(why: string): Promise<void> {
  if (localOnly && await idbReady()) throw new Error(`Your progress hasn’t finished loading, so ${why}. Reload Lexi and try again.`);
}

/** The backup a learner saves: everything `exportData` carries, plus the ledger. */
export async function exportBackup(): Promise<string> {
  await refuseHalfLoaded('there’s nothing safe to save yet');
  return exportData({ ledger: await loadLedger() });
}

/** Restore a backup produced by exportData. Writes straight to storage; the
 *  caller should reload the app so it re-hydrates cleanly. Throws on a bad file. */
const NOT_A_BACKUP = 'That doesn’t look like a Lexi backup file. Nothing was changed.';

/** A backup's outside is checked; what each part holds is checked where it is read. */
interface Backup {
  cards: Record<string, unknown>;
  misses?: unknown; visits?: unknown; attempts?: unknown; ledger?: unknown;
  settings?: Record<string, unknown>;
}

/** Parse and check a backup before anything is written. Every backup Lexi has
 *  ever exported carries `app: 'lexi'` and `v: 1`; a Trello export, a photo or
 *  an empty `{"cards":{}}` used to be accepted and wiped the learner's history,
 *  and a broken file showed the parser's own message (2026-11-20). */
function parseBackup(json: string): Backup {
  let d: Backup & { app?: unknown; v?: unknown };
  try { d = JSON.parse(json); } catch { throw new Error(NOT_A_BACKUP); }
  const plain = (x: unknown) => !!x && typeof x === 'object' && !Array.isArray(x);
  if (!plain(d) || d.app !== 'lexi' || !plain(d.cards)) throw new Error(NOT_A_BACKUP);
  if (typeof d.v === 'number' && d.v > 1) {
    throw new Error('This backup was made by a newer version of Lexi. Reload Lexi to update it, then restore again. Nothing was changed.');
  }
  return d;
}

export async function importData(json: string): Promise<void> {
  const d = parseBackup(json);
  await refuseHalfLoaded('nothing was changed');
  // Drop any debounced write still in flight. It would fire after these writes
  // land and overwrite the restored cards with the in-memory ones we are
  // replacing — the caller reloads the app, so `live` is about to be discarded.
  if (persistTimer !== null) { clearTimeout(persistTimer); persistTimer = null; }
  changed.clear();
  early = [];
  // …and stop every later write too: the reload's own `pagehide` would otherwise
  // flush the map being replaced straight over the restore.
  const wasWritable = writable;
  writable = false;

  // **All or nothing** (2026-11-20). The settings went last with no guard, so a
  // backup over the storage quota threw after the cards were already replaced,
  // and this tab, no longer writable, silently dropped every grade after that.
  // Now the settings go first (they are the part that can hit the quota) and are
  // rolled back if anything fails; the progress lands in one transaction that
  // either commits whole or not at all.
  const extraKeys = ['lexi.studydays.v1'];
  const before = new Map<string, string | null>();
  for (const k of [...SETTING_KEYS, ...extraKeys]) before.set(k, localStorage.getItem(k));
  const kv: [string, unknown][] = [
    [CARDS_KEY, d.cards],
    [MISS_KEY, Array.isArray(d.misses) ? d.misses : []],
    [VISITS_KEY, Array.isArray(d.visits) ? d.visits : []],
    // Only when the file carries them: a backup from before 2026-09-25 has neither,
    // and restoring it must not erase what this device has in their place.
    ...(Array.isArray(d.attempts) ? [[ATTEMPT_KEY, d.attempts] as [string, unknown]] : []),
  ];
  try {
    if (d.settings && typeof d.settings === 'object') {
      for (const k of SETTING_KEYS) {
        const val = d.settings[k];
        if (typeof val === 'string') localStorage.setItem(k, val);
      }
    }
    // A backup from before study days existed carries only visits. Clearing the key
    // lets the next boot seed it from *those* visits (`migrateStudyDays`) instead of
    // keeping this device's streak beside somebody else's history.
    if (typeof d.settings?.['lexi.studydays.v1'] !== 'string') localStorage.removeItem('lexi.studydays.v1');
    if (localOnly) for (const [k, v] of kv) localStorage.setItem(k, JSON.stringify(v));
    else {
      await idbSetMany(kv);
      // A copy an older boot left in localStorage belongs to the history just replaced.
      for (const [k] of kv) localStorage.removeItem(k);
    }
  } catch (err) {
    for (const [k, v] of before) {
      try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ }
    }
    writable = wasWritable;
    const full = err instanceof DOMException && /quota/i.test(err.name + err.message);
    throw new Error(full
      ? 'This device is out of storage space for that backup. Nothing was changed.'
      : 'The backup couldn’t be written on this device. Nothing was changed.');
  }
  // The ledger is its own store, so it is not in that transaction. Its failure
  // leaves the restored schedule intact, which is what a learner needs first.
  if (Array.isArray(d.ledger)) { try { await replaceLedger(d.ledger as ReviewEvent[]); } catch { /* the schedule landed */ } }
  // Two settings are cached in module-level variables that were initialised the
  // moment this file was first imported — long before a restore writes over the
  // keys they came from. Without this the restored **CEFR filter** and **muted
  // drills** are on disk and not in memory, so the app keeps scoping to whatever
  // the previous state was.
  //
  // Masked in the product until now because `Settings` reloads the page straight
  // after restoring, and its comment says so. That made the function correct
  // *only if the caller reloads*, which is a rule that holds until the next
  // caller — and the next caller turned out to be the persona seeder, which
  // restored a B2–C1 learner and got a feed full of A1 words.
  levelFilter = loadLevels();
  offModes = loadOffModes();
  emit();
}

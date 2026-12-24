// Persona seeding — **development only, and structurally unable to ship.**
//
// Every call site is inside `if (import.meta.env.DEV)`, which Vite replaces with
// `false` in a production build, so the whole module is dropped by tree-shaking.
// Check that before trusting this sentence: `npm run build && grep -c devseed
// dist/assets/*.js` must be 0.
//
// ## Why this exists
//
// The app's interesting states are *earned* — a B1 learner with a 400-card
// backlog and a gender blind spot is 2,000 grades and thirty days away. Testing
// the surfaces that only appear in those states (the backlog burn-down, blind
// spots, the recall drill, "All clear", a finished sector) by driving the UI is
// not slow, it is impossible. So the states are constructed.
//
// It writes through `store.importData`, which is the app's own restore path,
// rather than reaching into storage keys directly: a seeder that knows the key
// layout is a second source of truth that goes stale the first time a key moves.
// The one thing it writes directly is the pair of feed lists, because those are
// settings rather than cards.
import { WORDS } from '../data/index.ts';
import { byFrequency } from './freq.ts';
import { State } from '../srs.ts';
import { localDayKey } from '../store.ts';
import type { Word, CEFR } from '../types.ts';

const DAY = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString();

/** One FSRS card, in a state the scheduler will believe.
 *
 *  `dueIn` is days from now — negative is overdue. `state` decides what the app
 *  calls it: Review is "known", Learning is "learning", New never gets a card at
 *  all (the absence *is* the state). */
function card(dueIn: number, state: State, reps = 4, lapses = 0) {
  const now = Date.now();
  return {
    due: iso(now + dueIn * DAY),
    stability: Math.max(1, dueIn + 8),
    difficulty: 5.2,
    elapsed_days: Math.max(0, -dueIn),
    scheduled_days: Math.max(1, Math.abs(dueIn) + 3),
    reps,
    lapses,
    state,
    last_review: iso(now - Math.max(1, Math.abs(dueIn)) * DAY),
  };
}

/** Card counts are kept deliberately small — a few hundred, not a few thousand.
 *
 *  Every surface these personas exist to exercise (the heatmap, blind spots, the
 *  recall drill, coverage, "All clear") is driven by *ratios and states*, not by
 *  volume: 400 known words shows all of it. Seeding 2,000 only made each
 *  `importData` a large IndexedDB write, and on the iOS Simulator repeated large
 *  writes wedged Safari's storage and left the app on its boot splash. The
 *  fidelity that cost was zero. */
const MAX_CARDS = 460;

/** Words a learner of this level would plausibly have met.
 *
 *  **Weighted toward the top of their range, not the bottom.** The first version
 *  returned everything at or below the level *in corpus order*, which is
 *  band-ordered — so the first 450 words of a "C1 learner" were all A1, and the
 *  persona modelled somebody who has studied for four months and knows no word
 *  above A1. Filter that learner to B2–C1 and Progress correctly reports **0
 *  known, 0 seen** beside a 120-day streak, which reads as a bug in the app and
 *  is a bug in the seed.
 *
 *  Interleaving from the top band down models the real thing: a C1 learner knows
 *  most of C1 and B2 and essentially all of A1, so the *interesting* cards — the
 *  ones their level filter will actually include — come first.
 *
 *  *(2026-11-26)* It did not interleave: it concatenated the bands top-down, so
 *  under the 460-card cap every known word of the B1 learner was a B1 word, and
 *  their Fortschritt sky was dark at the centre, the hundred commonest words of the
 *  language unlearned after six weeks. Now it takes one word a band per round, the
 *  top band first, commonest first within a band (when `freq.json` is primed). */
function pool(upTo: CEFR): Word[] {
  const bands: CEFR[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const cap = bands.indexOf(upTo);
  const byBand = bands.slice(0, cap + 1).reverse()
    .map((b) => WORDS.filter((w) => w.level === b).sort(byFrequency));
  const out: Word[] = [];
  for (let i = 0; ; i++) {
    const before = out.length;
    for (const band of byBand) if (i < band.length) out.push(band[i]);
    if (out.length === before) return out;
  }
}

interface Persona {
  name: string;
  /** What a tester should be looking at on this run. */
  looksAt: string;
  build: () => { cards: Record<string, unknown>; settings: Record<string, string>; visits: string[]; misses: unknown[] };
  /** Keys a backup does not carry, written as the app writes them. Today's new-word
   *  budget resets at midnight, so `importData` rightly leaves it out. */
  local?: () => Record<string, string>;
}

/** Days of visits ending today, for the streak. */
const streakDays = (n: number): string[] => {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(new Date(Date.now() - i * DAY).toISOString().slice(0, 10));
  return out;
};

/** A miss log the blind-spot list will rank.
 *
 *  Carries `detail` — what was asked for and what was picked — because that is
 *  what powers the one line in the whole app a teacher would call a diagnosis:
 *  *"reaches for **der** when it should be **die**"*. Without it the `b1`
 *  persona, whose entire purpose is the blind-spot list, could not exercise it. */
const missesFor = (tag: string, n: number, terms: string[], confusion?: [string, string]) =>
  Array.from({ length: n }, (_, i) => ({
    tag, term: terms[i % terms.length], at: Date.now() - (i % 20) * DAY,
    ...(confusion ? { detail: { asked: confusion[0], chose: confusion[1] } } : {}),
  }));

const LEVELS = (...l: CEFR[]) => JSON.stringify(l);

function make(opts: {
  level?: CEFR;
  filter?: CEFR[];
  /** [knownCount, learningCount, overdueCount] drawn from the level's pool. */
  counts: [number, number, number];
  streak?: number;
  name?: string;
  saved?: number;
  faves?: number;
  misses?: { tag: string; n: number; terms: string[]; confusion?: [string, string] };
  goal?: { level: CEFR; inDays: number };
  /** Also schedule the recall drill for the first N known words, so the
   *  production track is live rather than theoretical. */
  recall?: number;
  onboarded?: boolean;
}): Persona['build'] {
  return () => {
    const p = pool(opts.level ?? 'A1');
    const scale = Math.min(1, MAX_CARDS / Math.max(1, opts.counts[0] + opts.counts[1] + opts.counts[2]));
    const [known, learning, overdue] = opts.counts.map((n) => Math.round(n * scale)) as [number, number, number];
    const cards: Record<string, unknown> = {};
    let i = 0;
    for (let n = 0; n < known && i < p.length; n++, i++) cards[p[i].id] = card(3 + (n % 40), State.Review, 6);
    for (let n = 0; n < learning && i < p.length; n++, i++) cards[p[i].id] = card(0, State.Learning, 1);
    for (let n = 0; n < overdue && i < p.length; n++, i++) cards[p[i].id] = card(-(2 + (n % 25)), State.Review, 5, 1);
    // Production is scheduled apart from recognition — that split is the reason
    // the recall drill can exist at all, so a persona that has it must have it
    // on its own track.
    for (let n = 0; n < (opts.recall ?? 0) && n < p.length; n++) {
      cards[`gym:recall:${p[n].id}`] = card(-1, State.Review, 3);
    }

    const settings: Record<string, string> = {
      'lexi.onboarded.v1': opts.onboarded === false ? '' : '1',
      'lexi.levels.v1': LEVELS(...(opts.filter ?? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])),
    };
    if (opts.onboarded === false) delete settings['lexi.onboarded.v1'];
    if (opts.level) settings['lexi.placement.v1'] = opts.level;
    if (opts.name) settings['lexi.profile.name.v1'] = opts.name;
    if (opts.goal) {
      settings['lexi.goal.v1'] = JSON.stringify({
        level: opts.goal.level,
        date: new Date(Date.now() + opts.goal.inDays * DAY).toISOString().slice(0, 10),
      });
    }
    if (opts.saved) {
      const rows = p.slice(known + learning + overdue, known + learning + overdue + opts.saved)
        .map((w) => ({ id: w.id, at: Date.now() - Math.floor(Math.random() * 2) * DAY }));
      settings['lexi.saved.v1'] = JSON.stringify(rows);
    }
    if (opts.faves) {
      settings['lexi.faves.v1'] = JSON.stringify(p.slice(0, opts.faves).map((w) => ({ id: w.id, at: Date.now() })));
    }

    return {
      cards,
      settings,
      visits: streakDays(opts.streak ?? 1),
      misses: opts.misses
        ? missesFor(opts.misses.tag, opts.misses.n, opts.misses.terms, opts.misses.confusion)
        : [],
    };
  };
}

const GENDER_TAG = 'Gender (der/die/das)';
const PLURAL_TAG = 'Noun plurals';

export const PERSONAS: Record<string, Persona> = {
  cold: {
    name: '1 · Cold visitor',
    looksAt: 'the welcome slot, and whether a stranger can tell what this is',
    build: make({ counts: [0, 0, 0], streak: 1, onboarded: false }),
  },
  day2: {
    name: '2 · Day two, unplaced',
    looksAt: 'the placement nudge, and 10 words in Learning showing 0 “known”',
    build: make({ counts: [0, 10, 0], streak: 2, name: 'Mira' }),
  },
  a1: {
    name: '3 · A1, three weeks in',
    looksAt: 'the first real numbers; A1 descriptors; a small heatmap',
    build: make({ level: 'A1', filter: ['A1'], counts: [90, 14, 8], streak: 14, name: 'Tom',
      misses: { tag: GENDER_TAG, n: 9, terms: ['die Tür', 'das Fenster', 'der Löffel'] } }),
  },
  saver: {
    name: '4 · A2 who bookmarks everything',
    looksAt: 'the goal pill at 5/5, and whether Üben opens with the saved words',
    build: make({ level: 'A2', filter: ['A1', 'A2'], counts: [140, 10, 0], streak: 6, name: 'Ines',
      saved: 18, faves: 6 }),
  },
  b1: {
    name: '5 · B1 with a gender blind spot',
    looksAt: 'blind spots ranked by rate, and the one-tap drill',
    build: make({ level: 'B1', filter: ['A1', 'A2', 'B1'], counts: [880, 30, 40], streak: 41, name: 'Yusuf',
      misses: { tag: GENDER_TAG, n: 22, terms: ['die Regierung', 'das Verhältnis', 'der Anspruch'],
        confusion: ['die', 'der'] },
      goal: { level: 'B1', inDays: 60 } }),
  },
  backlog: {
    name: '6 · B1 back after a month away',
    looksAt: 'the return notice, the backlog burn-down, and whether the day is bounded',
    build: () => {
      const base = make({ level: 'B1', filter: ['A1', 'A2', 'B1'], counts: [600, 0, 420], name: 'Katia',
        goal: { level: 'B2', inDays: 120 } })();
      // Visited a lot, then vanished for 34 days. The streak is zero and the
      // record is not — that distinction is the whole point of the copy.
      base.visits = Array.from({ length: 30 }, (_, i) =>
        new Date(Date.now() - (34 + 30 - i) * DAY).toISOString().slice(0, 10));
      return base;
    },
  },
  b2: {
    name: '7 · B2 producing, not just recognising',
    looksAt: 'the recall drill in a session, and “Auf Deutsch” in the word sheet',
    build: make({ level: 'B2', filter: ['A2', 'B1', 'B2'], counts: [1600, 20, 25], streak: 88, name: 'Deniz',
      recall: 40, saved: 4,
      misses: { tag: PLURAL_TAG, n: 12, terms: ['das Verhältnis', 'der Anspruch'] } }),
  },
  c1: {
    name: '8 · C1, narrow filter',
    looksAt: 'a feed scoped to two bands, and whether the level strip agrees',
    build: make({ level: 'C1', filter: ['B2', 'C1'], counts: [2400, 12, 16], streak: 120, name: 'Rowan',
      recall: 60 }),
  },
  c2: {
    name: '9 · C2, near the end of the corpus',
    looksAt: 'the feed’s end-of-list slot, and high coverage without a fake 100%',
    build: () => {
      const base = make({ level: 'C2', filter: ['C1', 'C2'], counts: [700, 4, 3], streak: 200, name: 'Alex',
        recall: 80 })();
      base.settings['lexi.completions.v1'] = JSON.stringify([{ id: 'Adverbs', name: 'Adverbs', at: Date.now() }]);
      return base;
    },
  },
  clear: {
    name: '10 · Nothing due today',
    looksAt: 'the caught-up state — nothing due, fresh words offered rather than forced',
    build: make({ level: 'A2', filter: ['A1', 'A2'], counts: [400, 0, 0], streak: 9, name: 'Sam' }),
  },
  plan: {
    name: '12 · C2 in a year, three weeks in',
    looksAt: 'the Stundenplan: today, the week, the ruler; the library with a book in hand',
    build: () => {
      const base = make({ level: 'A2', filter: ['A1', 'A2'], counts: [1250, 60, 90], streak: 21, name: 'Noor' })();
      base.settings['lexi.goal.v1'] = JSON.stringify({ level: 'C2', date: localDayKey(-344) });
      base.settings['lexi.plan.v1'] = JSON.stringify({
        on: { since: localDayKey(21), met: 0, week: 6, hoeren: 30, sprechen: 15 },
        log: Object.fromEntries([0, 1, 2, 3, 5].map((d) => [localDayKey(d), { lesen: d ? 340 : 120, ...(d % 2 ? { hoeren: 30 } : {}), ...(d > 1 ? { sprechen: 15 } : {}) }])),
      });
      base.settings['lexi.library.v1'] = JSON.stringify({ maerchen: { at: 4, done: [0, 1, 2, 3], t: Date.now() } });
      return base;
    },
  },
  // *clear* still offers the day's new words, so no persona reached Heute's empty
  // state, and its Kurs band went undriven on two passes (2026-12-01).
  empty: {
    name: '11 · The day done',
    looksAt: 'Heute with nothing left — nothing due, the day’s new words spent: “All clear” and its Kurs band',
    build: make({ level: 'A2', filter: ['A1', 'A2'], counts: [400, 0, 0], streak: 9, name: 'Sam' }),
    // Fifty: the most any pace introduces in a day (`PACE.intense`).
    local: () => ({ 'lexi.introduced.v1': JSON.stringify({ day: localDayKey(), ids: Array.from({ length: 50 }, (_, i) => `seed:${i}`) }) }),
  },
};

/** Apply `?seed=<name>` if there is one.
 *
 *  **Deliberately does not reload.** The first version stripped the query and
 *  called `location.reload()`, which on Safari reloaded the *document's* URL
 *  rather than the one `replaceState` had just written — so the seed ran again,
 *  and again, and the app sat on its boot splash in a loop that looked exactly
 *  like a slow load. `main.tsx` calls this *before* `hydrate()`, so falling
 *  through is both simpler and correct: the store is written, then read. */
export async function applySeedFromUrl(
  importData: (json: string) => Promise<void>,
): Promise<void> {
  const name = new URLSearchParams(location.search).get('seed');
  if (!name) return;
  const persona = PERSONAS[name];
  if (!persona) {
    // eslint-disable-next-line no-console
    console.warn(`[devseed] unknown persona "${name}". Try: ${Object.keys(PERSONAS).join(', ')}`);
    return;
  }
  localStorage.clear();
  const { cards, settings, visits, misses } = persona.build();
  await importData(JSON.stringify({ app: 'lexi', v: 1, cards, misses, visits, settings }));
  // The first-visit tours belong to a brand-new learner. Every other persona has
  // had them, and a bubble over the screen under test hides what is being tested.
  for (const [k, v] of Object.entries(persona.local?.() ?? {})) localStorage.setItem(k, v);
  if (name !== 'cold' && name !== 'day2') {
    localStorage.setItem('lexi.hints.v1', JSON.stringify(['feed', 'session', 'themen', 'progress']));
  }
  // eslint-disable-next-line no-console
  console.info(`[devseed] ${persona.name} — ${persona.looksAt}`);
  // Strip **`seed` only** so a manual reload does not re-seed, and leave any other
  // parameter alone. Dropping the whole query string took `?game=1` with it — a
  // seeded persona could not also be dropped into the thing being tested, which is
  // the exact combination a persona pass needs.
  const params = new URLSearchParams(location.search);
  params.delete('seed');
  const rest = params.toString();
  history.replaceState(null, '', location.pathname + (rest ? `?${rest}` : '') + location.hash);
}

// Lexi — a vocabulary trainer for English speakers learning German.
//
// ## There is no home screen. Opening the app is a German word.
//
// *Changed 2026-09-05.* Lexi had a daily briefing called **Heute** — a greeting,
// a streak, a placement nudge, a level strip, a goal line, a backlog burn-down,
// three short-session budgets and a Start button. Every one of those was true,
// and together they were a page whose entire job was **to get you to a card**.
// A page whose job is to get you somewhere is a page you delete by going there.
//
// What it went to is not the card, though. It is a **feed** (`views/Feed.tsx`):
// one word per screen, scrolled, with the meaning present rather than hidden.
// The flip card demanded a verdict from someone who had not yet decided to
// study; a feed asks nothing, and meeting a hundred German words on a bus is the
// thing a person will actually do on the days they will not sit a session.
//
// The briefing's contents went where they were answers: the numbers to
// Fortschritt, the nudges to the end-of-session recap.
//
// ## The four doors
//
//   Wörter       the feed. The default, and where the app opens.
//   Themen       what words are there / what does this one mean?
//   Üben         test me — the FSRS session and its four word-fact drills.
//   Fortschritt  how far have I come, and what do I keep missing?
//
// **Wörter and Üben are two halves of one loop**, and deliberately not one tab:
// browsing asks nothing and testing asks everything, and a single door onto both
// would have to guess which mood you are in. Bookmarking a word in the feed is
// what connects them — it is the learner telling the scheduler what to teach
// next, and `buildBriefing` serves saved words first.
//
// The session used to be a separate full-bleed room with no navigation ("the
// desk"). That argument was right about *density* and wrong about *navigation*:
// a room you can be dropped into cannot be a room you have to know how to leave.
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
// No `motion` import here: the route entrance is a CSS keyframe without a
// fill-mode, so a stalled animation cannot hide a room.
import TopBar from './components/TopBar.tsx';
import BottomNav from './components/BottomNav.tsx';
import SavedWords from './components/SavedWords.tsx';
import { AnimatePresence, MotionConfig } from 'motion/react';
import Review from './views/Review.tsx';
import Feed, { forgetFeedPosition } from './views/Feed.tsx';
import Words from './views/Words.tsx';
import Progress from './views/Progress.tsx';
import Placement from './views/Placement.tsx';
import Interests from './views/Interests.tsx';
import Profile from './views/Profile.tsx';
// Its own page as of 2026-09-05. It used to render inline inside Profile, which
// put 14 headings and 3.7 screens behind one tab.
const Settings = lazy(() => import('./views/Settings.tsx'));
import { Drill, type Mode } from './views/drills.tsx';
// Opened by a tap or a word link, never before first paint, so it is its own chunk:
// the entry had 0.9 KB to spare (2026-11-21). App prefetches it after first paint,
// so the worker has it cached and search still opens offline.
const loadSearch = () => import('./components/SearchSheet.tsx');
const SearchSheet = lazy(loadSearch);
// The text scanner. Opened deliberately and rarely, and it pulls the whole
// matcher — no business on the boot path.
const TextGaps = lazy(() => import('./views/TextGaps.tsx'));
// The exam room (2026-11-26): its papers are a lazy chunk of their own, so a learner
// who never sits one never downloads one.
const Exam = lazy(() => import('./views/Exam.tsx'));
// The course and its films (2026-11-27: Üben's second half, `#/kurs`). Its own chunk:
// nothing on the boot path needs a film, and the recap's band prefetches it.
const Kurs = lazy(() => import('./views/Kurs.tsx'));
// The plan and the library (2026-12-25), each its own chunk for the same reason.
const Plan = lazy(() => import('./views/Plan.tsx'));
const Library = lazy(() => import('./views/Library.tsx'));
import ErrorBoundary from './components/ErrorBoundary.tsx';
import { clearSession, interruptedFirstSession, FIRST_SESSION } from './session.ts';
import { recordVisit, recordSnapshot, setOnboarded, hasBegun, firstRunIds, buildBriefing, profileName, placementLevel, streak, studyLevel, includeLevels } from './store.ts';
import { useStore } from './useStore.ts';
import { startReminderWatch } from './lib/reminder.ts';
import { parseGateHash } from './lib/tuer.ts';
import { inMacApp } from './lib/platform.ts';
import { keepFocus } from './lib/keepFocus.ts';
import { parseHash, parseWordHash, toHash, hashWrite, knownRoute, type Route, type WordsRoute } from './route.ts';
import { GROUPS, SECTORS, BY_ID } from './data/index.ts';
import { ID_MAP } from './data/idmap.ts';
import type { CEFR, Target, Word } from './types.ts';

export type View = 'feed' | 'session' | 'kurs' | 'plan' | 'bibliothek' | 'words' | 'exam' | 'progress' | 'placement' | 'interests' | 'profile' | 'settings' | 'text';
const ALL: Target = { kind: 'all', name: 'All sectors' };
/** What a scoped session's Back arrow names, by the surface that opened it. */
const BACK_TO: Partial<Record<View, string>> = {
  feed: 'Wörter', words: 'Themen', kurs: 'Kurs', progress: 'Fortschritt', text: 'your text', profile: 'your profile', plan: 'Plan',
};
/** Each page's name in the tab, the history and a screen reader's window list
 *  *(2026-12-26)*. The feed keeps the title `index.html` gives it. */
const TITLE: Partial<Record<View, string>> = {
  session: 'Üben', kurs: 'Kurs', words: 'Themen', exam: 'Prüfung', progress: 'Fortschritt',
  placement: 'Placement test', interests: 'Topics', profile: 'Profile', settings: 'Settings', text: 'Words from a text',
  plan: 'Plan', bibliothek: 'Bibliothek',
};
const FEED_TITLE = typeof document === 'undefined' ? '' : document.title;
/** The day's queue, rebuilt from the scheduler each time it is asked for. */
const TODAY = (): Target => ({ kind: 'custom', name: 'Today’s session', ids: buildBriefing().ids });

/** The tab bar's bottom clearance. The `- 14px` is the same subtraction BottomNav
 *  seats its capsule with; `dynamic-type.test.ts` holds the two together. */
const BAR_B = 'calc(58px + max(8px, env(safe-area-inset-bottom) - 14px) + 8px)';

/** The hash, minus any deck name the corpus does not carry (see `knownRoute`).
 *  The corpus is loaded before first paint (`main.tsx`), so the names are real. */
function routeFromHash(): Route {
  return knownRoute(parseHash(), { groups: new Set(GROUPS), sectors: new Set(SECTORS.map((s) => s.name)) });
}

/** A word link (`#/w/<id>`), resolved. A renamed card follows `ID_MAP`, as a stored
 *  schedule does; a card that is gone lands on a search for its spelling. */
function readLink(): { word?: Word; seed?: string } | null {
  const id = parseWordHash();
  if (!id) return null;
  let cur = id;
  for (let i = 0; i < 8 && !BY_ID.has(cur) && ID_MAP[cur]; i++) cur = ID_MAP[cur];
  const word = BY_ID.get(cur);
  return word ? { word } : { seed: id.split(':').slice(2).join(':').replace(/^(der|die|das)\s+/, '') || id };
}

export default function App() {
  useStore(); // keep the top bar's profile (name / level / streak) live
  const boot = routeFromHash();
  const [view, setView] = useState<View>(boot.view);
  // A first session the phone cut short is still the first session (session.ts).
  const [cutShort] = useState(() => (boot.view === 'session' && !boot.target ? interruptedFirstSession() : null));
  const [target, setTarget] = useState<Target>(() => boot.target ?? cutShort ?? TODAY());
  const [words, setWords] = useState<WordsRoute>(boot.words);
  // The course level on view. Undefined is the learner's own (`studyLevel`), so a
  // bare `#/kurs` follows them as they move up.
  const [course, setCourse] = useState<CEFR | undefined>(boot.course);
  // The unit open in the course, if any (`#/kurs/<level>/<unit>`).
  const [unit, setUnit] = useState<string | undefined>(boot.unit);
  // A standalone run of one word-fact drill, opened by name from Blind spots.
  // Local state rather than a route: it is a scoped exercise set, which is not a
  // linkable thing, and it is always entered from the surface that motivated it.
  const [drill, setDrill] = useState<Mode | null>(null);
  // Bumped by every `go()`. It is part of the route container's key, so tapping
  // the tab you are already on remounts that destination — which is how a tab bar
  // is expected to behave, and on *Lernen* it is also how you rebuild the day's
  // queue after finishing one.
  const [navTick, setNavTick] = useState(0);
  const [guided, setGuided] = useState(!!cutShort);   // first run: hero → session → recap → placement
  // Not a route. "What does this word mean?" is asked from wherever you already
  // are, and closing the answer has to put you back there — mid-scroll in the
  // feed, mid-card in a session. See components/SearchSheet.
  const [searching, setSearching] = useState(false);
  // A word link opens the same sheet with that word's entry already showing.
  const [link, setLink] = useState(readLink);
  useEffect(() => {
    const t = setTimeout(() => { void loadSearch(); }, 4000);
    return () => clearTimeout(t);
  }, []);
  // What the Mac app's doors open (lib/shell.ts): a lookup sent from another app,
  // ⌘F, or a text to scan. Not routes, like `searching`: each is asked from
  // wherever the learner already is.
  const [searchSeed, setSearchSeed] = useState<string | undefined>();
  const [scan, setScan] = useState<{ text: string; n: number } | null>(null);
  const [showSaved, setShowSaved] = useState(false);
  // **Where a scoped session was opened from**, so its Back arrow can go there.
  // It always went to Themen — labelled "Back to Wortschatz", a surface renamed
  // weeks ago — even when the session had been started from Fortschritt's
  // *Relight the fading words*, the saved-words sheet, or the feed's ready slot.
  // A Back that goes somewhere you never were is a second way to get lost.
  // Cleared by every tab press: a tab is a fresh place, not a return.
  const [origin, setOrigin] = useState<View | null>(null);

  useEffect(() => { recordVisit(); recordSnapshot(); }, []);
  useEffect(() => keepFocus(), []);
  const inside = view === 'words' ? words.sector ?? words.group : undefined;
  useEffect(() => {
    const t = TITLE[view];
    document.title = t ? `${inside ? `${inside} · ` : ''}${t} · Lexi` : FEED_TITLE;
  }, [view, inside]);

  // ---- the bars materialise -------------------------------------------------
  // `data-scrolled` on <html>, read by `.glass-bar` in index.css.
  //
  // Glass over a *flat* ground is not glass: `backdrop-filter` on an unmoving
  // colour returns that same colour, which is why the material was not landing on
  // the warm paper theme — the bars were opaque panels wearing a blur with nothing
  // to blur. So they now do what every iOS bar does: nearly invisible at the top of
  // the content, and materialising as it slides underneath. The material stops
  // being decoration and starts meaning "there is more above this".
  //
  // Capture phase, on `window`: `scroll` does not bubble, and the app has two
  // scrollers — the route column and the feed's own snap container — neither of
  // which the bars own. Capturing catches both without either having to know the
  // bars exist.
  //
  // The 8px threshold is hysteresis, not a magic number: snap scrolling settles
  // with sub-pixel residue and a 0 test flickers the bars at rest.
  useEffect(() => {
    const root = document.documentElement;
    const apply = (top: number) => {
      const next = top > 8 ? 'true' : 'false';
      if (root.dataset.scrolled !== next) root.dataset.scrolled = next;
    };
    const onScroll = (e: Event) => {
      const t = e.target;
      apply(t === document || t === window ? window.scrollY : (t as HTMLElement).scrollTop ?? 0);
    };
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    apply(0);
    return () => window.removeEventListener('scroll', onScroll, { capture: true });
  }, []);
  // ---- where a page opens ---------------------------------------------------
  // **`<main>` is the scroller, and nothing remounts it.** The keyed container
  // inside it does remount, and a comment here used to conclude from that that "a
  // route change puts a fresh scroller at the top". Measured on 2026-11-14:
  // Fortschritt at 1500px, tap *Themen* → Themen opens at its own maximum, the
  // bottom; and a theme opened from there showed its sixth deck first.
  //
  // So the offset is kept per place. A tab press bumps `navTick`, which makes a
  // new place and opens it at the top; going *deeper* inside Themen is a new place
  // too; coming *back* to the index finds the offset it was left at, because a
  // list you return to should still be where you were reading it.
  const mainRef = useRef<HTMLElement>(null);
  const place = `${view}:${navTick}:${drill ?? ''}:${words.level}:${words.group ?? ''}:${words.sector ?? ''}:${course ?? ''}:${unit ?? ''}`;
  const livePlace = useRef(place);
  const offsets = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    livePlace.current = place;
    if (mainRef.current) mainRef.current.scrollTop = offsets.current.get(place) ?? 0;
  }, [place]);
  // The bars materialise over scrolled content, so they follow the same reading.
  useEffect(() => {
    document.documentElement.dataset.scrolled = (mainRef.current?.scrollTop ?? 0) > 8 ? 'true' : 'false';
  }, [place]);

  // ---- how big is the type, really -------------------------------------------
  // `index.css` sets `html { font: -apple-system-body }`, so on Apple platforms the
  // root font size *is* the learner's Dynamic Type setting — and `applyTextScale`
  // writes an explicit size on the same element for the in-app control. One reading
  // covers both, which is the whole reason to measure rather than to sniff.
  //
  // Published as `data-type` because CSS cannot ask this question: `@media` width
  // queries in `em` resolve against the *initial* 16px, not the root, and there is no
  // media feature for text size at all.
  //
  // Measured at 402×714, sweeping the root from 16px to 40px: the chrome and the
  // spacing scale with it (the top bar goes 56 → 137px, the feed's action row 196 →
  // 490px against a 402px viewport) while the viewport does not. Everything holds to
  // ~28px and comes apart between 28 and 34 — the headword slides under the header at
  // 34 and off the screen at 40. So `lg` is where it gets tight and `ax` is where
  // chrome has to stop pretending it can scale.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const px = parseFloat(getComputedStyle(root).fontSize) || 16;
      const next = px >= 30 ? 'ax' : px >= 22 ? 'lg' : 'base';
      if (root.dataset.type !== next) root.dataset.type = next;
    };
    sync();
    // iOS fires `resize` when you come back from Settings with a new size; `pageshow`
    // covers a restore from the back/forward cache, where nothing else fires at all.
    window.addEventListener('resize', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('resize', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, []);

  // Examples and definitions used to be fetched here, all 857 KB gzipped of them,
  // on every first visit. They are six files now — one per CEFR level — and the
  // surfaces that need them ask for the ones they are about to show: the feed for
  // the page it is rendering, Üben for the levels its queue can draw from, the word
  // sheet for the word it opens. An A1 learner's first visit fetches 172 KB instead
  // of 857, and never sees the other five levels until they reach them.
  //
  // Nothing is kicked off here on purpose. A blanket prefetch from the shell would
  // put all six back on the wire and quietly undo the split.
  // Only does anything once a study time is set and permission granted; the
  // watch itself is three localStorage reads a minute.
  useEffect(() => startReminderWatch(), []);

  // ---- URL <-> state -------------------------------------------------------
  // `fromHash` guards the loop: a hashchange we caused ourselves must not be
  // re-applied as if the user had pressed Back.
  const fromHash = useRef(false);
  // …and `selfWrote` guards the *other* direction, which was missing and cost
  // three features.
  //
  // A `custom` target — an explicit id list — is deliberately not encoded in the
  // hash (see route.ts: a stale id list restored tomorrow would be a lie). So
  // `toHash` renders every custom session as the bare `#/session`. The write
  // effect below then assigned it, the browser fired `hashchange`, and the reader
  // above parsed `#/session`, found no target, and replaced the list the caller
  // had just built with `TODAY()`.
  //
  // Every custom session was destroyed by its own URL, one tick after it started:
  //   · "Learn ten words now"  →  First session, 10 ids  →  Today's session, 20
  //   · "Practise these 3"     →  the three saved words  →  Today's session, 20
  //   · a text's unlock list   →  the words in the text  →  Today's session, 20
  // Scoped sessions were unaffected and hid it, because `sector` and `group`
  // *are* encodable and survive the round trip.
  const selfWrote = useRef(false);
  useEffect(() => {
    const onHash = () => {
      // Our own write, echoing back. The state is already correct — re-deriving
      // it from a hash that cannot carry an id list is how the list got lost.
      if (selfWrote.current) { selfWrote.current = false; return; }
      // An in-page fragment (`#main`, or one a pasted link carries) is not a
      // route. Only `#/…` and an empty hash are.
      if (location.hash.length > 1 && !location.hash.startsWith('#/')) return;
      // The Türsteher renders instead of the app (main.tsx), so reaching it from
      // inside means booting again.
      if (parseGateHash(location.hash)) { location.reload(); return; }
      // An address is a place, as a tab is: whatever was open over the last one
      // closes. A word opened from a link used to stay on top of the page the next
      // address named, a reminder's session included (2026-12-25).
      setLink(readLink());
      setSearching(false); setShowSaved(false); setDrill(null);
      fromHash.current = true;
      const r = routeFromHash();
      setView(r.view);
      setWords(r.words);
      setCourse(r.course);
      setUnit(r.unit);
      setTarget(r.target ?? (r.view === 'session' ? TODAY() : ALL));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (fromHash.current) { fromHash.current = false; return; }
    // Which entries replace and which push, and why a word link keeps its hash
    // while its entry is open: `hashWrite` in route.ts, where they are tested.
    const w = hashWrite(location.hash, toHash(view, target, words, course, unit), { view, linkOpen: !!link });
    // `replaceState` fires no `hashchange`, so it needs no `selfWrote`.
    if (w.settle) history.replaceState(history.state, '', location.pathname + location.search + w.settle);
    if (!w.hash) return;
    selfWrote.current = true;
    if (w.replace) location.replace(w.hash);
    else location.hash = w.hash;
  }, [view, target, words, course, unit, link]);

  /** Study a specific scope — a deck, a sector, a list of ids from a text. */
  const study = (t: Target) => {
    // A lesson above the level filter opens its level, or its reviews never come back.
    if (t.kind === 'custom' && t.course) includeLevels(t.ids);
    setOrigin(view === 'session' ? null : view);
    setGuided(false); setDrill(null); setTarget(t); setView('session'); setNavTick((n) => n + 1);
  };
  /** Back to where a scoped session came from — *without* `go()`'s resets, so
   *  Themen reopens on the deck you were in and the feed on the word you were
   *  reading, rather than on their index and their first word. */
  const returnTo = (v: View) => {
    setOrigin(null); setGuided(false); setDrill(null); setShowSaved(false); setSearching(false); setLink(null);
    setView(v); setNavTick((t) => t + 1);
  };
  /** The feed is a fixed, full-bleed surface: it owns the viewport and paints its
   *  own floating chrome, so the shell's bounded content column would only get in
   *  its way. Everything else renders inside the column. */
  const bare = view === 'feed';
  const go = (v: View) => {
    // *Lernen* always means the day's queue, never whatever deck you were last
    // inside. A destination in a tab bar is a place, not a resume.
    // The one exception is a first session left part-way: its words are due back in it.
    const first = v === 'session' ? interruptedFirstSession() : null;
    if (v === 'session') setTarget(first ?? TODAY());
    if (v === 'words') setWords({ level: 'index' });
    // The course opens at the learner's own level, as the tab opens Themen at its index.
    if (v === 'kurs') setCourse(undefined);
    if (v === 'kurs' || v === 'bibliothek') setUnit(undefined);
    // The tab you are already on, pressed again, goes to the top — the feed
    // otherwise resumes where you were (see `Feed`'s `kept`).
    if (v === 'feed' && view === 'feed') forgetFeedPosition();
    setOrigin(null);
    // Leaving the guided chain by the navigation is still leaving it. Without
    // this the first-run hero came back on the next visit, as though placement
    // and the first session had never happened.
    if (guided) setOnboarded();
    setDrill(null);
    // **Every overlay, not just the drill.** A layer renders at `z-40` under the bars
    // at `z-50` precisely so the chrome stays reachable — which means a tab is
    // tappable *through* an open sheet, and `go()` cleared only one of the three
    // things that can be open. Tapping *Themen* over the saved-words sheet moved the
    // selected tab, left the sheet on top of the new surface, and left its back
    // button pointing at a word the learner was no longer on.
    // A word link's entry is the same sheet as search, so it goes too.
    setShowSaved(false); setSearching(false); setLink(null);
    setGuided(!!first); setView(v); setNavTick((t) => t + 1);
  };

  // First run: a hero, then an auto-built ten-card session, then the recap,
  // which offers placement and topics.
  //
  // The hero is the one screen that stands between a cold visitor and a card,
  // and it earns that: somebody arriving from a shared link has been told
  // nothing about what this is, and a flashcard with no frame around it is not
  // self-explanatory. It renders *inside* the session view (see Review), so it
  // is the same room rather than a stop on the way to one.
  const startFirstRun = () => {
    setOnboarded();
    setGuided(true);
    // It was opened from the feed, so its Back arrow returns there and not to Themen.
    setOrigin('feed');
    clearSession();
    setTarget({ kind: 'custom', name: FIRST_SESSION, ids: firstRunIds(10) });
    // **`setView` was missing here, and only here.** `study()` sets it, `go()`
    // sets it; this one prepared the target, flipped `onboarded` — which is what
    // hides the hero — and left the learner on the feed. So the app's primary
    // onboarding call to action, *Learn ten words now*, did exactly one thing:
    // it deleted the onboarding. There is no ten, no session, no way back to the
    // hero, and the only remaining route to a first session is guessing that the
    // graduation cap in the tab bar is it.
    //
    // Found by tapping it on a freshly erased simulator against the deployed
    // build. It is invisible from inside the code because every neighbour is
    // correct, and invisible in a warm profile because the hero never renders.
    setView('session');
    setNavTick((n) => n + 1);
  };
  // **The guided chain ends on the feed**, not on a second session. The first run
  // is hero → ten words → recap → placement → topics, and it used to finish by
  // dropping the learner into *another* session — so the front door of an app
  // with no home screen was, for a new learner, somewhere they had not yet been.
  const endGuided = () => { setOnboarded(); setGuided(false); go('feed'); };

  // **The Mac app's doors** (lib/shell.ts, 2026-12-11). A menu command, the look-up
  // hotkey, or a word sent from another app arrives here and does what a tap does:
  // `go()` for a place, the search sheet for a word, the scanner for a text. Nothing
  // it opens grades. A ref, because the shell connects once and `go` is rebuilt
  // every render.
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    if (!inMacApp()) return;
    let off = () => {};
    let gone = false;
    void import('./lib/shell.ts').then(({ connectShell }) => {
      if (gone) return;
      off = connectShell({
        go: (v) => goRef.current(v),
        search: (text) => { setLink(null); setSearchSeed(text || undefined); setSearching(true); },
        scan: (text) => { goRef.current('text'); setScan({ text, n: Date.now() }); },
      });
    });
    return () => { gone = true; off(); };
  }, []);

  return (
    // **`reducedMotion="user"`** *(2026-09-25 panel)*: every `motion` transform and
    // layout animation follows the OS setting, including the files that never
    // asked `useReducedMotion` themselves (the recap, the typed-answer correction).
    <MotionConfig reducedMotion="user">
    {/* `relative`, and the bars are `absolute` children of it. That is what makes
        the glass real: the material has to have the page behind it to refract, and
        a bar that is a flex *sibling* of the content has nothing behind it but the
        window. See TopBar and BottomNav. */}
    <div className="relative flex flex-col h-[100dvh] w-full overflow-hidden">
      {/* Without this a keyboard user re-tabs the navigation's controls on every
          single view change before reaching any content. */}
      {/* Focus moves by hand. Following `#main` changed the hash, which this app
          routes on: `#main` parsed as the feed, so the one link that exists for
          keyboard and VoiceOver users threw them out of a course or a session
          (persona pass, 2026-11-20). */}
      <a href="#main"
        onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]
          focus:bg-accent focus:text-bg focus:font-bold focus:rounded-md focus:px-4 focus:py-2.5">
        Skip to content
      </a>

      <TopBar
        view={view} onGo={go}
        onSearch={() => setSearching(true)}
        onSaved={() => setShowSaved(true)}
        onProfile={() => go('profile')}
        name={profileName()} level={placementLevel()} streak={streak()}
      />

      {/* The content area is the *whole* viewport now, and the bars float over
          it. Everything that scrolls therefore pays for them itself, in padding
          rather than in layout — which is the difference between content that
          passes under glass and content that stops at a wall.

          `--bar-t` / `--bar-b` are the two numbers that keep the bars, the scroll
          padding and the feed's slot height agreeing with each other — so the
          `- 14px` here is not a tweak, it is the same subtraction BottomNav
          makes to seat the capsule, and the two have to stay equal or content
          scrolls to a stop in the wrong place. */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0"
        style={{
          // Both are px, and both are px *because the bars stopped growing*. They
          // used to grow: Tailwind's spacing scale is rem, so an accessibility text
          // size inflated the bars' own padding and the 44pt boxes around their
          // 15px icons, and the header went 56 → 137px while this constant did not.
          // The first fix followed that curve (`3.5rem`); the real one pinned the
          // touch targets in px, which took the header flat to 56px from a 16px root
          // to a 53px one. See `index.css`, where both numbers are declared — these
          // are the inline defaults the stylesheet overrides, and the two have to
          // stay together. The `- 14px` is the same subtraction BottomNav makes to
          // seat the capsule; if they disagree, content scrolls to a stop in the
          // wrong place.
          ['--bar-t' as string]: 'calc(56px + env(safe-area-inset-top))',
          ['--bar-b' as string]: BAR_B,
        }}>
        <main id="main" tabIndex={-1} ref={mainRef}
          onScroll={(e) => { offsets.current.set(livePlace.current, e.currentTarget.scrollTop); }}
          className={`flex-1 bg-bg min-h-0 ${bare ? 'overflow-hidden' : 'overflow-y-auto'}`}
          style={bare ? undefined : {
            paddingTop: 'var(--bar-t)',
            // Only below `md`: the tab bar is in the top bar from there up.
            scrollPaddingTop: 'var(--bar-t)',
            // And the floating tab bar at the bottom, so `scrollIntoView` lands a
            // control *above* the capsule rather than behind it (Review's stage-end).
            scrollPaddingBottom: 'var(--bar-b)',
          }}>
          {/* The route entrance is CSS, not Framer, and deliberately so.
              It used to be `initial={{ opacity: 0 }}` inside an AnimatePresence,
              which strands the whole destination at opacity 0 whenever the
              animation does not run — a hash change landing while the tab is
              backgrounded throttles rAF, and it was caught doing exactly that
              with 1,769px of Progress laid out and invisible.
              `.route-in` has no fill-mode, so the resting state is the correct
              one and a stalled, disabled or never-started animation simply shows
              the page. See docs/DESIGN.md §7. */}
          <div key={`${view}:${navTick}:${drill ?? ''}`}
            className={bare
              ? 'w-full h-full min-h-0'
              // `min-h-full` on the session only: the card stage inside it is
              // `flex-1 min-h-0` and cannot distribute space unless this column has a
              // height to distribute. Scoped rather than global because every other
              // route is a document that should size to its content — and on a short
              // viewport this still overflows once the card hits its 260px floor,
              // which is the right order to give up in.
              : `route-in max-w-[1280px] w-full mx-auto flex flex-col px-3 sm:px-5 py-4 pb-[var(--bar-b)] md:pb-6${
                  view === 'session' ? ' min-h-full' : ''}`}>
              {/* Keyed on where you are inside Themen too: Back from a broken course page
                  to the deck list kept showing the error (2026-11-20). */}
              <ErrorBoundary resetKey={`${view}:${words.level}:${words.group ?? ''}:${words.sector ?? ''}:${course ?? ''}:${unit ?? ''}:${drill ?? ''}`}>
                {drill
                  ? <Drill mode={drill} onExit={() => setDrill(null)} />
                  : <>
                    {view === 'feed' && <Feed onStartFirstRun={startFirstRun} onPlacement={() => go('placement')}
                      onStudy={study} />}
                    {view === 'session' && (
                      <Review
                        target={target} firstRun={guided}
                        onDone={endGuided}
                        // Recap → placement, written with `replace` so the finished
                        // session is not a Back target. Pressing Back off the
                        // placement test would otherwise land on a bare `#/session`,
                        // which rebuilds the queue and drops the learner at card 1 of
                        // a session they just finished.
                        onPlacement={() => { location.replace('#/placement'); setView('placement'); }}
                        onPick={() => go('words')}
                        // From a unit's lesson, back to that unit; from Heute, the course.
                        onKurs={(l, u) => {
                          if (!l && origin === 'kurs') { returnTo('kurs'); return; }
                          go('kurs');
                          if (l) { setCourse(l); setUnit(u); }
                        }}
                        onPlan={() => go('plan')}
                        onMore={() => go('session')}
                        onBack={origin && BACK_TO[origin] ? () => returnTo(origin) : undefined}
                        backTo={origin ? BACK_TO[origin] : undefined}
                        onProfile={() => go('profile')}
                      />
                    )}
                    {view === 'kurs' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <Kurs level={course ?? studyLevel()} unit={unit}
                          onLevel={(l) => { setCourse(l); setUnit(undefined); }}
                          onUnit={(u) => { setCourse((c) => c ?? studyLevel()); setUnit(u); }}
                          onStudy={study} onToday={() => go('session')} onPlan={() => go('plan')}
                          onLibrary={(b) => { go('bibliothek'); setUnit(b); }} />
                      </Suspense>
                    )}
                    {view === 'plan' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <Plan onToday={() => go('session')} onKurs={(l, u) => { go('kurs'); if (l) { setCourse(l); setUnit(u); } }}
                          onLibrary={(b) => { go('bibliothek'); setUnit(b); }} />
                      </Suspense>
                    )}
                    {view === 'bibliothek' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <Library book={unit} onBook={setUnit} onBack={() => go('kurs')} />
                      </Suspense>
                    )}
                    {view === 'words' && <Words route={words} onNavigate={setWords} onStudy={study} onText={() => go('text')} />}
                    {/* The heatmap is a map *of the corpus*, so its drill-down lands in
                        the corpus rather than one level further into a stats page. An
                        empty group name means "the index" — the browse-everything row
                        at the foot of Progress. */}
                    {view === 'progress' && (
                      <Progress onStudy={study} onDrill={setDrill} onPlacement={() => go('placement')}
                        onOpenGroup={(g) => { setWords(g ? { level: 'group', group: g } : { level: 'index' }); setView('words'); }}
                        onCourse={(l) => { setCourse(l); setUnit(undefined); setView('kurs'); }} />
                    )}
                    {view === 'exam' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <Exam onStudy={study} />
                      </Suspense>
                    )}
                    {view === 'text' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <TextGaps key={scan?.n ?? 0} seed={scan?.text} onStudy={study} onExit={() => go('words')} />
                      </Suspense>
                    )}
                    {view === 'placement' && <Placement onDone={() => {
                      if (guided) setView('interests');
                      // Skipped straight from the welcome: back to it, not into a session.
                      else go(placementLevel() || hasBegun() ? 'session' : 'feed');
                    }} />}
                    {view === 'interests' && <Interests onDone={endGuided} />}
                    {view === 'profile' && <Profile onSettings={() => go('settings')} />}
                    {view === 'settings' && (
                      <Suspense fallback={<div className="grid place-items-center min-h-[240px] text-dim">Loading…</div>}>
                        <Settings onExit={() => go('profile')} />
                      </Suspense>
                    )}
                  </>}
              </ErrorBoundary>
          </div>
        </main>

        {/* Where `components/Layer` mounts: inside the shell, so a word's entry
            or its drill slides in *under* the bars instead of covering them.
            Inert itself — `pointer-events-none` — so nothing here can swallow a
            tap meant for the tab bar when no layer is open. */}
        <div id="layer-root" className="absolute inset-0 z-40 pointer-events-none" />
        <BottomNav view={view} onGo={go} />
      </div>

      {(searching || link) && (
        <Suspense fallback={null}>
          <SearchSheet key={link?.word?.id ?? link?.seed ?? `search:${searchSeed ?? ''}`}
            onClose={() => { setSearching(false); setLink(null); setSearchSeed(undefined); }}
            linked={link?.word} seed={link?.seed ?? searchSeed} />
        </Suspense>
      )}
      <AnimatePresence>
        {showSaved && <SavedWords key="saved" onClose={() => setShowSaved(false)} onStudy={study} />}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

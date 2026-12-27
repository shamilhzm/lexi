// Wörter — the feed. One German word per screen, scrolled.
//
// ## What this replaced, and why
//
// The app's front door was a flip card: German on the front, meaning hidden
// behind a tap, four grade buttons underneath. That is the right shape for a
// *test* and the wrong shape for a *front door*, because it demands a verdict
// from someone who has not yet decided to study. You opened Lexi and it asked
// you a question.
//
// A feed asks nothing. The word, how to say it, what it means — all present, all
// at once — and the only thing to do is keep scrolling. Meeting a hundred German
// words on a bus is worth something on its own, and it is the thing a person
// will actually do on the days they will not sit a session.
//
// ## The feed does not grade, and that is the whole design
//
// Scrolling produces no evidence about what somebody knows. A feed that quietly
// marked words *seen* would corrupt the schedule with the strongest possible
// signal — "the learner has met this" — inferred from the weakest possible
// event, a thumb moving. So nothing here writes an FSRS card.
//
// What it *can* honestly record is what the learner deliberately did: they
// stopped on a word and pressed something. **Bookmark is the instruction** —
// *teach me this one* — and `buildBriefing` serves saved words at the front of
// the next session. That is the loop: browse freely, save what catches you, and
// Üben teaches you what you chose.
//
// ## The order is not random
//
// The reference app this is modelled on shuffles a word list. Lexi has a
// scheduler, so the feed is ordered by it: what is due first, then unseen words
// from the topics you are thinnest in, then the rest of the level-filtered
// lexicon. Scrolling with your eyes shut still meets the right words in roughly
// the right order — which is the one thing a feed can inherit from a scheduler
// and no amount of content budget can buy.
import { Fragment, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import ErrorBoundary from '../components/ErrorBoundary.tsx';
import { loadDetailFor, detailLoadedFor } from '../data/detail.ts';
import { AnimatePresence, motion, useMotionValue, useTransform, useReducedMotion, animate } from 'motion/react';
import { Info, Bookmark, GraduationCap, Play, ChevronDown } from 'lucide-react';
import { BY_ID, WORDS } from '../data/index.ts';
import {
  levels, statusOf, cardOf, buildBriefing, hasBegun,
  isSaved, toggleSaved, noteExposure, DWELL_MS,
  savedWords, savedToday, DAILY_SAVE_GOAL, placementLevel, totals,
  singleKeysOn,
} from '../store.ts';
import { SESSION_CEILING, estimateMinutes } from '../session.ts';
import { readyFrom, nextReadyAt, briefAskAllowed, READY_AT, type Ready } from '../lib/feedSlots.ts';
import { useStore } from '../useStore.ts';
import { sortedByFrequency } from '../lib/freq.ts';
import { haptic, fmt, LEVEL_INK } from '../lib/ui.ts';
import Tour, { useSwipeDemo, type TourStep } from '../components/Tour.tsx';
import { GenderTerm, InkedArticle } from '../components/Reveal.tsx';
import { cardForTerm } from '../data/byTerm.ts';
import { gruss, tageszeit } from '../data/gruss.ts';
import { flyToUeben } from '../lib/flight.ts';
import { throwSnips } from '../lib/lively.ts';
import { freqRankOf } from '../lib/freq.ts';
import Heft from '../components/Heft.tsx';
import Hear from '../components/Hear.tsx';
import Button from '../components/ui/Button.tsx';
import WordDetail from '../components/WordDetail.tsx';
import { topLayer } from '../components/Layer.tsx';
import WordDrill from '../components/WordDrill.tsx';
import { briefSetting } from '../lib/brief/brief.ts';
import { briefAvailable } from '../lib/platform.ts';
import type { Target, Word } from '../types.ts';

// The world brief's reader — the word sheet, the backgrounds, the English leads —
// is opened deliberately, so it loads on first use (2026-12-12).
const BriefLayer = lazy(() => import('../components/brief/BriefLayer.tsx'));

// Jetzt and Wortbau are a slot each, several screens down, with their own data (the
// named days, the regions, the compounds). They load after first paint rather than
// in the entry chunk *(2026-12-01, which won back its headroom)*. Until a chunk
// arrives its place holds as an empty page, so the snap points never move; if it
// cannot arrive (offline after a deploy) the slot is left out.
const JetztSlot = lazy(() => import('../components/JetztSlot.tsx'));
const WortbauSlot = lazy(() => import('../components/WortbauSlot.tsx'));
const BriefSlot = lazy(() => import('../components/brief/BriefSlot.tsx'));
function LazySlot({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ErrorBoundary resetKey={id} fallback={null}>
      <Suspense fallback={<section aria-hidden className="feed-slot snap-start snap-always h-full flex-shrink-0 w-full" />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

/** The spacing the ready slot keeps when it moves (lib/feedSlots.ts). It was the
 *  story interval while the feed carried stories, and kept its value when they
 *  went (2026-12-12). */
const READY_STEP = 5;
/** Wortbau *(2026-11-27)*: a compound to put together, after the ninth word and
 *  then after every twelfth. Rare enough to stay a surprise. */
const WORTBAU_FIRST = 8;
const WORTBAU_EVERY = 12;
/** Which Wortbau slot follows word `i`, if one does. */
export const wortbauAt = (i: number): number | null =>
  i >= WORTBAU_FIRST && (i - WORTBAU_FIRST) % WORTBAU_EVERY === 0 ? (i - WORTBAU_FIRST) / WORTBAU_EVERY : null;

/** Where the moment sits *(2026-11-27)*: one screen after wherever the feed opens,
 *  once per part of the day, so the second thing a learner sees is German about the
 *  minute they are in. Kept for the page's life: back on Wörter in the same evening,
 *  the slot is where it was rather than in front of them again. */
let jetztPlaced: { key: string; at: number } | null = null;
function jetztSlotAt(resumeAt: number): number {
  const d = new Date();
  const key = `${d.toDateString()} ${tageszeit(d.getHours())}`;
  if (!jetztPlaced || jetztPlaced.key !== key) jetztPlaced = { key, at: Math.max(0, resumeAt) };
  return jetztPlaced.at;
}

/** Where the world brief sits *(2026-12-12)*: two screens after Jetzt, once a
 *  day, placed for the page's life like Jetzt, so it never moves under a thumb. */
let briefPlaced: { key: string; at: number } | null = null;
function briefSlotAt(resumeAt: number): number {
  const key = new Date().toDateString();
  if (!briefPlaced || briefPlaced.key !== key) briefPlaced = { key, at: Math.max(0, resumeAt) + 2 };
  return briefPlaced.at;
}

/** How many slots exist at once. The feed is unbounded in feel and bounded in
 *  DOM: a hundred 100dvh sections is a hundred layout boxes for one visible
 *  word, and on a phone that is the difference between a feed that glides and
 *  one that stutters on the third flick. Extended as you approach the end, so it
 *  never runs out under you. */
const PAGE = 24;

/** How many words ahead of the learner to fetch examples for. Four is one flick
 *  at the speed the snap scroller allows, so the shard is in hand before the word
 *  is on screen — and small enough that reading the top of the feed never pulls a
 *  level the learner has not reached. */
const LOOKAHEAD = 4;

/** What the ready slot offers right now. A full briefing is a scan of the lexicon,
 *  so this runs when the feed opens and after a save — never on a dwell, which
 *  fires every 1.2 s of reading. */
function readyNow(): Ready {
  return readyFrom(buildBriefing(), new Set(savedWords()), (id) => statusOf(id) === 'new', SESSION_CEILING);
}

// ---- where the learner was ------------------------------------------------
// **The feed remembers its place for as long as the page lives.** It used to be
// rebuilt — and reshuffled — every time the tab was entered, so a learner who
// left for a session or a deck came back to a different first word and no way to
// find the one they were on. That made every door out of the feed a door that
// cost you your place, which is the opposite of what the ready slot promises
// ("you'll come back to this spot").
//
// Module state rather than storage on purpose: a new visit *should* open on a new
// word (see the shuffle note in `feedOrder`), and a remembered place across app
// launches would be a feed that never moves. The anchor is a word id, not a scroll
// offset, so a slot inserted or removed above it cannot shift where you land.
let kept: { lvKey: string; order: Word[]; anchor: string | null } | null = null;

/** Tapping *Wörter* (or the logo) while already on the feed goes back to the top,
 *  as every tab bar does — the one way to ask for a fresh start mid-visit. */
/** Set once a key has moved the feed: the key legend has done its job. */
const KEYS_USED = 'lexi.feedKeys.v1';

export function forgetFeedPosition(): void {
  if (kept) kept.anchor = null;
}

/** The feed's order for this scope: the kept one if the scope has not changed. */
function keptOrder(lvKey: string): Word[] {
  if (kept && kept.lvKey === lvKey) return kept.order;
  const order = feedOrder();
  kept = { lvKey, order, anchor: null };
  return order;
}

/** The slot index of the word the learner was last reading, or -1. */
function keptSlot(order: Word[]): number {
  const anchor = kept?.anchor;
  return anchor ? order.findIndex((w) => w.id === anchor) : -1;
}

function keepAnchor(id: string): void {
  if (kept) kept.anchor = id;
}

/** Order the whole in-scope lexicon the way the scheduler would.
 *
 *  Deliberately the *whole* lexicon rather than the day's queue: a queue ends,
 *  and a feed that ends after twenty words is a queue wearing a feed's clothes.
 *  The first slots are the day's briefing — due reviews and the fresh words it
 *  picked — and behind them is everything else, level-filtered, commonest first
 *  within each band. */
export function feedOrder(): Word[] {
  const briefing = buildBriefing();
  const seen = new Set<string>();
  const fresh: Word[] = [];
  const due: Word[] = [];
  // **Fresh words lead; due reviews follow.** *2026-09-05, from persona testing.*
  //
  // The briefing hands back due-first, which is exactly right for Üben and
  // exactly wrong here. Driven as a three-week A1 learner the feed opened on
  // *die Hose, das Hemd, krank* — three cards in a row marked **known**; the
  // learner returning after a month got *besuchen, traurig*, also both known.
  // A browse surface whose first impression is "you already know this" has
  // wasted the one screen that decides whether anyone scrolls.
  //
  // **Due words go last, not second.** Sorting within the briefing was the first
  // attempt and it fixed nothing for the case that needed it most: a learner
  // with a real backlog gets a briefing that is *entirely* due — `want` falls to
  // zero once the due slice already exceeds `MIN_DAILY` — so there were no fresh
  // words in it to promote, and the returning learner still opened on
  // *die Feuerwehr*, marked **known**. Caught on the phone, not in a test.
  //
  // So the order is: the fresh words the scheduler picked, then everything else
  // unseen in scope by frequency, then the due ones. Review belongs to Üben;
  // this surface is for meeting words. The scheduler still chooses *which* fresh
  // words lead, which is the feed's one real advantage over a shuffled list.
  for (const id of briefing.ids) {
    const w = BY_ID.get(id);
    if (!w || seen.has(id)) continue;
    seen.add(id);
    (statusOf(id) === 'new' ? fresh : due).push(w);
  }
  // **Unseen first, then the rest of what you have met.** *2026-09-25.* This was one
  // list, which was right only while every due word fitted inside the briefing.
  // Past the day's due serving — or once the day's new-word budget is spent — a
  // backlog learner's overflow reviews landed here among the unseen and the feed
  // opened on a word marked *known*, the exact first impression the ordering above
  // exists to prevent. Both halves keep frequency order.
  const pool = sortedByFrequency(WORDS.filter((w) => levels().has(w.level) && !seen.has(w.id)));
  const unseen = pool.filter((w) => statusOf(w.id) === 'new');
  const met = pool.filter((w) => statusOf(w.id) !== 'new');
  // **The opening word varies, and the ranking survives.**
  //
  // It opened on *so* every single time, which makes a surface whose whole
  // promise is "meet German you have not met" feel like a page. Shuffling the
  // briefing's fresh picks was the first attempt and it fixed nothing for most
  // learners: once the due slice reaches `MIN_DAILY` the briefing's `want` falls
  // to zero, `fresh` comes back **empty**, and the feed opens on `rest[0]` — the
  // single most frequent unseen word in scope, which is the same word forever.
  //
  // So both groups are shuffled, and `rest` is shuffled *within bands*. Twenty
  // words of near-identical corpus frequency are peers; which of them you meet
  // first carries no information, so scrambling inside a band costs nothing.
  // Across bands the ranking is untouched, which is where the recommendation
  // actually lives — you still meet common German before rare German.
  //
  // At build time, not per render: the list is rebuilt when the level filter
  // changes and never on a save, so it cannot reshuffle under a thumb.
  shuffle(fresh);
  // Each half banded on its own, so a band never straddles the seam between them.
  for (const part of [unseen, met]) {
    for (let i = 0; i < part.length; i += FREQ_BAND) shuffle(part, i, Math.min(i + FREQ_BAND, part.length));
  }
  return [...fresh, ...unseen, ...met, ...due];
}

/** How many words count as equally common. Small enough that the ranking still
 *  decides what you meet this week, large enough that the first screen is not
 *  the same word twice. */
const FREQ_BAND = 20;

/** Fisher–Yates over a slice, in place. `sort(() => Math.random() - 0.5)` is not
 *  a shuffle — it is a biased mess that happens to move things. */
function shuffle<T>(a: T[], from = 0, to = a.length): void {
  for (let i = to - 1; i > from; i--) {
    const j = from + Math.floor(Math.random() * (i - from + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

export default function Feed({ onStartFirstRun, onPlacement, onStudy }: {
  onStartFirstRun: () => void;
  /** The placement test, offered on the welcome to somebody who already knows some German. */
  onPlacement: () => void;
  /** Start a session — the ready slot's one action. */
  onStudy: (t: Target) => void;
}) {
  const v = useStore();
  const lvKey = [...levels()].sort().join('');
  // Rebuilt when the level filter changes, and never on a save: re-ordering the
  // list under a scrolling thumb is the one thing a feed must not do.
  //
  // Reused from `kept` when the level filter has not changed since the feed was
  // last on screen — see the note above `kept`.
  const order = useMemo(() => keptOrder(lvKey), [lvKey]);
  // Where to land on mount: the word the learner was last reading, if any.
  const [resumeAt] = useState(() => keptSlot(order));
  const [jetztAt] = useState(() => jetztSlotAt(resumeAt));
  const [count, setCount] = useState(() => Math.max(PAGE, resumeAt + LOOKAHEAD + 1));
  /** The furthest slot the dwell observer has seen. Declared up here because the
   *  observer effect below writes it; the effect that reads it is further down,
   *  beside the slots it applies to. */
  const [reached, setReached] = useState(() => Math.max(0, resumeAt));
  const reachedRef = useRef(reached);
  useEffect(() => { reachedRef.current = reached; }, [reached]);
  const [detail, setDetail] = useState<Word | null>(null);
  // Two sheets, two pieces of state, and never both at once — reading about a
  // word and being asked about it are opposite activities, and the second one is
  // ruined by the first being open behind it.
  const [drill, setDrill] = useState<Word | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // ---- the world brief *(2026-12-12)* ---------------------------------------
  // One slot a day. Offered unasked only to a learner the news is a fair offer for
  // (`briefAskAllowed`), carried daily once they have opened one, and gone when
  // they switch it off. Measured once per mount: `totals()` walks the in-scope
  // lexicon, and the feed re-renders on every dwell.
  const [briefAt] = useState(() => briefSlotAt(resumeAt));
  const [briefShown] = useState(() => {
    const s = briefSetting();
    if (!briefAvailable()) return false;
    return s === 'on' || (s === null && briefAskAllowed(placementLevel(), totals().known));
  });
  const [briefOpen, setBriefOpen] = useState(false);

  // ---- the ready slot -------------------------------------------------------
  // See `lib/feedSlots.ts` for why the feed carries one. Placed at `READY_AT` when
  // something is waiting as the feed opens; otherwise it arrives two slots ahead
  // of the learner once the day's save goal is met — the moment the pill turns
  // green is the moment "now go and learn them" is true.
  const [ready, setReady] = useState(readyNow);
  const [readyAt, setReadyAt] = useState<number | null>(() => (ready.ids.length ? READY_AT : null));
  const onSaved = useCallback(() => {
    const r = readyNow();
    setReady(r);
    if (r.ids.length && savedToday() >= DAILY_SAVE_GOAL) {
      setReadyAt((at) => nextReadyAt(at, reachedRef.current, READY_STEP));
    }
  }, []);

  // Grow the list before the learner reaches the end of it. An IntersectionObserver
  // on a sentinel rather than a scroll handler: a scroll listener on a snap
  // container fires on every frame of every flick.
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setCount((n) => Math.min(order.length, n + PAGE));
      }
    }, { root: scroller.current, rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, [order.length]);

  // Back to the top when the scope changes, or the learner is left mid-feed in a
  // list that no longer contains what they were looking at. *Changes* — not on
  // mount, where it used to run too and would now throw away the resumed place.
  const scopeKey = useRef(lvKey);
  useEffect(() => {
    if (scopeKey.current === lvKey) return;
    scopeKey.current = lvKey;
    scroller.current?.scrollTo({ top: 0 }); setCount(PAGE);
  }, [lvKey]);

  // Land where the learner left. Instant, not smooth: this is a place being
  // restored, not a movement the eye should follow. By slot index, which is
  // stable because `order` is the kept one.
  useEffect(() => {
    if (resumeAt < 0) return;
    scroller.current?.querySelector<HTMLElement>(`[data-slot="${resumeAt}"]`)?.scrollIntoView({ block: 'start' });
  }, [resumeAt]);

  // ---- the dwell gate ------------------------------------------------------
  //
  // **One observer for the whole feed, not one per slot.** Twenty-four
  // IntersectionObservers on a snap scroller is twenty-four callbacks per flick,
  // and the feed's entire performance story is that it stays cheap while a thumb
  // is moving.
  //
  // A word counts as *met* once it has held most of the viewport for `DWELL_MS`.
  // Leaving before then cancels the timer, so flicking through forty words
  // records none of them — which is the point. Without the gate the number would
  // measure thumb speed, and a number that measures the wrong thing is worse
  // than no number.
  //
  // This writes an exposure and nothing else. It does not, and must not, touch
  // `review()`: see the exposure block in `store.ts` for why the separation is
  // the whole design.
  const io = useRef<IntersectionObserver | null>(null);
  const shownSlot = useRef(-1);
  // The first word slot that reached the screen: where the tour points.
  const [tourSlot, setTourSlot] = useState<number | null>(null);
  const pending = useRef(new Set<HTMLElement>());
  useEffect(() => {
    const timers = new Map<Element, number>();
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const slot = Number((e.target as HTMLElement).dataset.slot);
        if (e.isIntersecting && Number.isFinite(slot) && slot !== shownSlot.current) {
          shownSlot.current = slot;
        }
        const id = (e.target as HTMLElement).dataset.word;
        if (!id) continue;
        // After the snap settles, so the tour measures the word where it stops.
        if (e.isIntersecting && Number.isFinite(slot)) window.setTimeout(() => setTourSlot((t) => t ?? slot), 500);
        if (e.isIntersecting) {
          // The place to come back to. Recorded at the same 0.6 threshold as the
          // dwell, so it is the word that is actually on screen.
          keepAnchor(id);
          // How far down the feed the learner has actually got, which is what
          // decides how much detail to fetch. See the `loadDetailFor` effect.
          const at = Number((e.target as HTMLElement).dataset.slot);
          if (Number.isFinite(at)) setReached((n) => Math.max(n, at));
          if (timers.has(e.target)) continue;
          timers.set(e.target, window.setTimeout(() => {
            timers.delete(e.target);
            noteExposure(id);
          }, DWELL_MS));
        } else {
          const t = timers.get(e.target);
          if (t !== undefined) { clearTimeout(t); timers.delete(e.target); }
        }
      }
      // `threshold: 0.6` rather than 1: a slot is exactly one viewport tall, so
      // demanding full intersection means a single pixel of over-scroll — or a
      // browser's own rounding — silently records nothing at all.
    }, { root: scroller.current, threshold: 0.6 });
    io.current = obs;
    // Slots that mounted before this effect ran. The observer cannot exist until
    // the scroller does, and the first page of slots is already on screen by
    // then, so they queue themselves and are picked up here.
    for (const el of pending.current) obs.observe(el);
    pending.current.clear();
    return () => {
      obs.disconnect();
      for (const t of timers.values()) clearTimeout(t);
      io.current = null;
    };
  }, []);

  const watch = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    if (io.current) io.current.observe(el);
    else pending.current.add(el);
  }, []);

  const slots = order.slice(0, count);
  // **The examples for where the learner has got to, plus a few.**
  //
  // Detail ships one file per CEFR level. The naive version of this asked for the
  // whole rendered page, and the whole rendered page is 24 slots — which, ordered
  // by frequency with no placement, spans A1, A2 *and* B1. Measured cold: three
  // shards, 636 KB, before the learner had scrolled past the first word.
  //
  // So it follows the thumb instead. `reached` is the furthest slot the exposure
  // observer has seen, and `LOOKAHEAD` is the margin that keeps an example from
  // popping in after the word it belongs to. A learner who reads five words pays
  // for the levels those five words are in and nothing else.
  useEffect(() => { void loadDetailFor(slots.slice(0, reached + LOOKAHEAD)); }, [slots, reached]);
  // Nobody has been here before. The welcome is the feed's *first slot* rather
  // than a page in front of it: a stranger arriving from a shared link needs the
  // two facts below, and they need them without a door between them and the app.
  // Scroll past it and it is gone.
  const [cold] = useState(() => !hasBegun());

  // **One live region for the surface, and the feed owns it.**
  //
  // It used to be one per slot: 24 of them on the live build, all empty, and a
  // feed of 6,700 words would have carried 6,700. A live region is a standing
  // instruction to interrupt whatever the learner is reading; the right number
  // for a surface is one, and an empty one is cost with no message.
  //
  // Keyed by a counter, not by the text — pressing bookmark twice on the same
  // word produces the same sentence twice, and a region whose content does not
  // change announces nothing. The counter forces a new node each time.
  const [said, setSaid] = useState<{ n: number; text: string }>({ n: 0, text: '' });
  const announce = useCallback((text: string) => {
    setSaid((prev) => ({ n: prev.n + 1, text }));
  }, []);

  // ---- keys: the gesture grammar, on a keyboard ----------------------------
  //
  // The first slice of the desktop layout (LEARNING-WEB §5, proposal 5). One axis,
  // the word at its centre, so the keys are the drags: ← opens the entry, which
  // sits to the word's left; → opens practice, to its right; the opposite key
  // returns (Layer's `arrowBack`). ↑ ↓ (or k, j) move word to word, B saves.
  // A key acts on the slot on screen, never a remembered one,
  // and only with no layer open and no field focused. A key press is as deliberate
  // as a tap, so saving with B is the bookmark, and moving with ↓ grades nothing,
  // exactly like a scroll.
  const reduce = useReducedMotion();
  const [keysUsed, setKeysUsed] = useState(() => { try { return localStorage.getItem(KEYS_USED) === '1'; } catch { return false; } });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      const el = scroller.current;
      if (!el || topLayer()) return;
      const onScreen = () => {
        const top = el.getBoundingClientRect().top;
        let best: HTMLElement | null = null, gap = Infinity;
        for (const s of el.querySelectorAll<HTMLElement>('section[data-word]')) {
          const d = Math.abs(s.getBoundingClientRect().top - top);
          if (d < gap) { gap = d; best = s; }
        }
        return gap < el.clientHeight / 2 ? best : null;
      };
      const move = (dir: 1 | -1) => el.scrollBy({ top: dir * el.clientHeight, behavior: reduce ? 'auto' : 'smooth' });
      if (e.key.length === 1 && !singleKeysOn()) return;
      let used = true;
      if (e.key === 'ArrowDown' || e.key === 'j') move(1);
      else if (e.key === 'ArrowUp' || e.key === 'k') move(-1);
      else if (!e.repeat && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'b' || e.key === 'B')) {
        const slot = onScreen();
        const w = slot?.dataset.word ? BY_ID.get(slot.dataset.word) : undefined;
        if (!slot || !w) used = false;
        else if (e.key === 'ArrowLeft') setDetail(w);
        else if (e.key === 'ArrowRight') setDrill(w);
        // The bookmark is the slot's one pressed-state button: the same path as a tap.
        else slot.querySelector<HTMLButtonElement>('button[aria-pressed]')?.click();
      } else used = false;
      if (!used) return;
      e.preventDefault();
      if (!keysUsed) { setKeysUsed(true); try { localStorage.setItem(KEYS_USED, '1'); } catch { /* private window */ } }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keysUsed, reduce]);

  return (
    // Fills the shell rather than covering it. The feed paints no chrome of its
    // own: the app's one bar is above and its one nav is below, and a second row
    // of controls floating over the word would be the density this surface exists
    // to refuse. The day's goal pill lives in `TopBar`, where it can be the only
    // thing in the bar that changes.
    // `h-full`, not `flex-1`: the shell hands the feed a plain block of the right
    // height, not a flex line, so `flex-1` would silently do nothing and every
    // slot would size to its content — which is snap-scrolling with no snap
    // points, i.e. two half-words on screen at once.
    <div ref={scroller}
      className="feed-scroller h-full overflow-y-auto snap-y snap-mandatory overscroll-contain no-scrollbar">
      {/* The surface's name, for the outline rather than for the eye. The feed
          paints no title — that is the design, and it left the app's front door
          with **no `h1` at all** for a returning learner, so a screen reader
          opening Lexi was told nothing about where it had arrived. Every word
          below is an `h2` under this. */}
      <h1 className="sr-only"><span lang="de" translate="no">Wörter</span>, the German word feed</h1>
      {/* The one live region. `sr-only`, because the visible confirmation lives
          under the word's own actions where the eye is already looking.
          The region itself is mounted from first render and never replaced — an
          `aria-live` element has to be in the tree *before* its content changes
          or the change is not a change — so the key is on the child, which is
          what makes a repeated sentence announce twice. */}
      <p role="status" aria-live="polite" className="sr-only">
        <span key={said.n}>{said.text}</span>
      </p>
      {/* The keys, said once, to a pointer that can use them: hidden on touch, and
          gone after the first key press. Decorative to a screen reader, which has
          its own way through (every word is a headed region). */}
      {!keysUsed && (
        <p aria-hidden className="hidden [@media(pointer:fine)]:flex fixed z-30 left-1/2 -translate-x-1/2 bottom-[calc(var(--bar-b)+12px)]
          glass rounded-full px-4 py-1.5 gap-4 text-2xs text-dim pointer-events-none whitespace-nowrap">
          <span><Kbd>↑</Kbd><Kbd>↓</Kbd> words</span>
          <span><Kbd>←</Kbd> entry</span>
          <span><Kbd>→</Kbd> practise</span>
          {singleKeysOn() && <span><Kbd>B</Kbd> save</span>}
        </p>
      )}
      {cold && <Welcome onStart={onStartFirstRun} onPlacement={onPlacement} onOpen={setDetail} />}
      <Tour id="feed" ready={tourSlot !== null} steps={feedTour(tourSlot ?? 0)} />
      {slots.map((w, i) => {
        return (
          <Fragment key={w.id}>
            <Slot word={w} at={i} version={v} watch={watch} onAnnounce={announce} onSaved={onSaved}
              onInfo={() => setDetail(w)} onDrill={() => setDrill(w)} />
            {i === jetztAt && <LazySlot id="jetzt"><JetztSlot onOpen={setDetail} onSaved={onSaved} onAnnounce={announce} /></LazySlot>}
            {i === briefAt && briefShown && <LazySlot id="brief"><BriefSlot onOpen={() => setBriefOpen(true)} /></LazySlot>}
            {wortbauAt(i) !== null && <LazySlot id={`wortbau-${i}`}><WortbauSlot k={wortbauAt(i)!} onOpen={setDetail} onSaved={onSaved} onAnnounce={announce} /></LazySlot>}
            {i === readyAt && (
              <ReadySlot ready={ready}
                onStart={() => onStudy({ kind: 'custom', name: 'Ready now', ids: ready.ids })} />
            )}
          </Fragment>
        );
      })}
      <div ref={sentinel} aria-hidden className="h-px" />
      {count >= order.length && (
        <section aria-labelledby="feed-end"
          className="feed-slot snap-start h-full flex-shrink-0 grid place-items-center px-8 text-center
          pt-[var(--bar-t)] pb-[var(--bar-b)]">
          <div>
            <h2 id="feed-end" className="text-lg font-semibold mb-1">That’s every word at these levels.</h2>
            <p className="text-dim text-sm max-w-[36ch] mx-auto">
              {order.length.toLocaleString()} of them. Widen the level filter on Fortschritt for more, or go and study the ones you saved.
            </p>
          </div>
        </section>
      )}
      {/* Without `AnimatePresence` React removes the node the moment the state
          clears and there is nothing left for the exit spring to animate — which
          is exactly why the panels used to vanish rather than slide away. */}
      <AnimatePresence>
        {detail && <WordDetail key="detail" word={detail} onClose={() => setDetail(null)} beside />}
      </AnimatePresence>
      <AnimatePresence>
        {drill && <WordDrill key="drill" word={drill} onClose={() => setDrill(null)} />}
      </AnimatePresence>
      <Suspense fallback={null}>
        <AnimatePresence>
          {briefOpen && <BriefLayer key="brief" onClose={() => setBriefOpen(false)} />}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}


/** The loop's third leg, as a slot: what is waiting in Üben, how long it takes,
 *  and one press to start it.
 *
 *  **It never leaves once placed.** A slot that unmounted when its count fell to
 *  zero would pull every slot below it up by a screen — re-ordering under the
 *  thumb, the one thing the feed must not do. So an emptied slot says so instead.
 *
 *  No `data-word`: like the brief it is invisible to the dwell observer, records no
 *  exposure and grades nothing. The session it starts is an ordinary scoped one,
 *  whose Back arrow returns here (App keeps the origin; the feed keeps its place). */
function ReadySlot({ ready, onStart }: { ready: Ready; onStart: () => void }) {
  const n = ready.ids.length;
  const parts = [
    ready.saved > 0 && `${ready.saved} you saved`,
    ready.due > 0 && `${ready.due} due back`,
  ].filter(Boolean).join(' · ');
  return (
    <section aria-labelledby="feed-ready"
      className="feed-slot snap-start snap-always h-full flex-shrink-0 w-full flex flex-col items-center justify-safe-center px-6
      pt-[var(--bar-t)] pb-[var(--bar-b)]">
      <div className="w-full max-w-[460px] text-center">
        <p className="font-semibold text-2xs uppercase tracking-widest text-accent">Waiting in <span lang="de" translate="no">Üben</span></p>
        {n > 0 ? (
          <>
            <h2 id="feed-ready" className="text-2xl font-bold mt-1">
              {n} {n === 1 ? 'word' : 'words'} ready
            </h2>
            <p className="text-sm text-dim mt-1 mb-6">
              {parts} · about {estimateMinutes(n)} min
            </p>
            <Button className="gleam" onClick={onStart}><Play size={14} /> Learn them now</Button>
            <p className="text-dim text-2xs mt-5">Back from the session brings you to this spot.</p>
          </>
        ) : (
          <>
            <h2 id="feed-ready" className="text-2xl font-bold mt-1">Nothing waiting</h2>
            <p className="text-sm text-dim mt-1 max-w-[36ch] mx-auto">
              Save a word with the bookmark and it lands here. Üben teaches it next.
            </p>
          </>
        )}
      </div>
    </section>
  );
}

/** The first thing anyone ever sees — and it is a slot in the feed, not a page in
 *  front of it.
 *
 *  *(2026-11-27)* It opens in German, by the clock: *Guten Abend* in the evening,
 *  *Noch wach?* after midnight. The greeting is the product shown rather than
 *  described — German on top, its English under it, and the card it is made of
 *  (*der Abend*) one tap away. It was a paragraph, three numbered doors and two
 *  buttons, and the paragraph was the part nobody needed: the screen below it
 *  makes the same point by being a word.
 *
 *  Still the two facts a stranger asks before anything else — what is this, and
 *  where does my data go — and still two ways on: scroll, which commits to
 *  nothing, or take the ten-card session.
 *
 *  *(2026-12-26)* And a line for somebody who is not a beginner. The ten words are the
 *  commonest there are, so a B1 learner's first session taught *sie* and *auf*, and the
 *  test that would have skipped them was offered only at its end. */
function Welcome({ onStart, onPlacement, onOpen }: { onStart: () => void; onPlacement: () => void; onOpen: (w: Word) => void }) {
  const [g] = useState(() => gruss(new Date().getHours()));
  const card = cardForTerm(g.term);
  return (
    // `.feed-slot` and safe centring, exactly like a word slot. Without the class this
    // kept `height: 100%` at an accessibility size while its own copy grew well past
    // it, so it overflowed its box and painted straight over the first word — which
    // read as a snap-scrolling bug and was a section that had simply been missed.
    <section aria-labelledby="feed-welcome"
      className="feed-slot snap-start snap-always h-full flex-shrink-0 w-full flex flex-col items-center justify-safe-center px-6
      pt-[var(--bar-t)] pb-[var(--bar-b)]">
      <div className="w-full max-w-[460px] text-center">
        {/* `h2`, not `h1`. The feed's `h1` names the surface; every slot below it
            is a sibling — this one, each word, and the end of the list. */}
        <h2 id="feed-welcome" lang="de" translate="no"
          className="greet-in greet-title display leading-[0.98] text-balance" style={{ '--rise': '18px' } as React.CSSProperties}>
          {g.de}
        </h2>
        <p className="greet-in text-dim text-lg mt-2" style={{ '--rise': '12px' } as React.CSSProperties}>{g.en}</p>
        {card && (
          <button type="button" onClick={() => onOpen(card)}
            aria-label={`${card.term}, ${card.en}. Open the entry`}
            className="greet-in tap-44 mt-4 inline-flex items-center rounded-full border border-line bg-card px-3.5 py-1.5 text-base
              active:bg-panel2 transition-colors" style={{ '--rise': '6px' } as React.CSSProperties}>
            <span className="inline-flex items-baseline gap-2">
              <span lang="de" translate="no" className="font-semibold"><InkedArticle term={card.term} gender={card.gender} /></span>
              <span className="text-dim text-sm">{card.en}</span>
            </span>
          </button>
        )}

        <p className="text-base leading-relaxed mt-9 mb-7 short:mt-6 short:mb-5 text-balance max-w-[34ch] mx-auto">
          German vocabulary for English speakers, A1&nbsp;to&nbsp;C2: {fmt(WORDS.length)} words, one a screen,
          the meaning right there. Save what catches you, and{' '}
          <b lang="de" translate="no" className="font-semibold">Üben</b> brings it back before you’d forget.
        </p>

        <Button className="gleam" onClick={onStart}><Play size={14} /> Learn ten words now</Button>
        <p className="text-dim text-2xs mt-5 flex items-center justify-center gap-1.5">
          <ChevronDown size={13} aria-hidden /> or just scroll
        </p>
        <p className="text-dim text-sm mt-4 short:mt-2">
          Know some German?{' '}
          <button type="button" onClick={onPlacement}
            className="tap-hit text-accent font-semibold underline underline-offset-2">Find your level</button>
        </p>
        <p className="text-dim text-2xs mt-7 short:mt-3 leading-relaxed max-w-[40ch] mx-auto">
          Free and open source. No account. Your progress stays on this device.
        </p>
      </div>
    </section>
  );
}

/** The slot's Heftskizze: as wide as a noun's slot leaves room for, and never past 260px.
 *  The viewport less 520px: the bars (56 + 74), the word with its article line (362)
 *  and the gap under the picture (12), measured at 375px wide *(2026-12-21)*, and 16px
 *  of air, so a noun's slot still centres rather than touching both bars. */
const HEFT_FIT = 'min(260px, calc((100dvh - 520px) * 1.2))';
/** `clamp` as a switch: nothing below 96px, the size every drawing was reviewed at, and
 *  `size` from there (the ×999 ramp is under a pixel wide). Safari on an iPhone SE is
 *  549px tall, where the picture would be 34px: a smudge, so the slot shows none, and
 *  the entry and the card's back still do (LESSONS, 2026-12-21). */
const heftOn = (size: string) => `clamp(0px, calc((${HEFT_FIT} - 95px) * 999), ${size})`;

/** One word, one screenful.
 *
 *  `content-visibility: auto` on the section is what makes a long list cheap: the
 *  browser skips layout and paint for slots that are nowhere near the viewport,
 *  and `contain-intrinsic-size` keeps the scrollbar honest while it does. */
function Slot({ word, at, version, onInfo, onDrill, onAnnounce, onSaved, watch }: {
  word: Word; version: number; onInfo: () => void; onDrill: () => void;
  /** Tells the feed a save happened, so the ready slot can count it. */
  onSaved: () => void;
  /** Hands a sentence to the feed's single live region. */
  onAnnounce: (message: string) => void;
  /** This slot's position in the feed, published to the DOM so the one observer
   *  can report how far down the learner has got without a closure per slot. */
  at: number;
  /** Hands this slot's section to the feed's single dwell observer. */
  watch: (el: HTMLElement | null) => void;
}) {
  // Read through `version` so a save anywhere re-renders the marks.
  const saved = useMemo(() => isSaved(word.id), [word.id, version]);
  const status = useMemo(() => statusOf(word.id), [word.id, version]);
  const common = useMemo(() => {
    const r = freqRankOf(word.id);
    return r == null ? null : r <= 100 ? 'top 100' : r <= 500 ? 'top 500' : r <= 2000 ? 'top 2,000' : null;
  }, [word.id]);

  // The stroke is drawn when the save happens here, and simply shown otherwise.
  const [drew, setDrew] = useState(false);
  const onSave = useCallback(() => {
    const now = toggleSaved(word.id);
    setDrew(now);
    haptic(now ? 'grade' : 'wrong');
    // The marked word drops into Üben's tab (lib/flight.ts): where it goes, shown.
    const hw = now ? document.getElementById(`hw-${word.id}`) : null;
    // And the bookmark that sent it throws a few yellow snips.
    const mark = hw?.closest('section')?.querySelector('button[aria-pressed]');
    if (mark) throwSnips(mark, { n: 8, reach: 46, pen: 'var(--color-key)' });
    if (hw) flyToUeben(hw.querySelector('.swash:last-child') ?? hw, word.term.replace(/^(der|die|das)\s+/, ''));
    // Reported upward rather than announced here — the feed owns the one live
    // region. See the `aria-hidden` note below the actions.
    onAnnounce(now
      ? `${word.term} saved, ${cardOf(word.id) ? 'already in your sessions' : 'your next session will teach it'}`
      : `${word.term} removed from your saved words`);
    onSaved();
  }, [word.id, word.term, onAnnounce, onSaved]);

  return (
    // The slot is the **whole** viewport — the word passes under the glass bars
    // rather than stopping at them, which is the entire reason the material is
    // there. What is *padded* is the flex box inside it, so the word settles in
    // the optical centre of the space the bars leave rather than the geometric
    // centre of the screen (which on a 16 Pro Max sits 12px low, under the tab
    // bar's top edge).
    //
    // A percentage is not a valid `contain-intrinsic-size` — it wants a length —
    // and the browser was quietly dropping it; `auto 100dvh` is the honest
    // placeholder for a slot one viewport tall.
    <section
      ref={watch}
      // **Named, so it is a landmark, and headed, so it is a rotor stop.**
      // Measured on the live build: the feed had **one** heading (the welcome
      // slot's, and only for a cold learner — a returning one got zero) and 111
      // focusable controls. So the only way to move through 6,700 words with a
      // screen reader or a switch was control by control, three per word, on the
      // surface the app opens into. Every other route in the app had a heading
      // structure; the front door had none.
      //
      // `aria-labelledby` at the headword rather than `aria-label={word.term}`:
      // one source for the name, so the region and the heading cannot drift, and
      // the article comes with it (`die Reise`, not `Reise`).
      aria-labelledby={`hw-${word.id}`}
      data-word={word.id}
      data-slot={at}
      // `justify-safe-center` and `overflow-y-auto`, not plain `justify-center`.
      // Centring a column that is taller than its box clips it at **both** ends, so
      // the overflow goes half above the scroll origin where nothing can reach it —
      // the same defect the flip card's front face had, and the reason
      // `.justify-safe-center` exists. At an accessibility text size the slot's
      // content outgrows the viewport (measured: the headword's top goes 213px → 38px
      // → −18px as the root sweeps 16 → 34 → 40), so the word itself slid up behind
      // the header and then off the screen. Safe centring falls back to flex-start
      // the moment it stops fitting, and the slot scrolls from there.
      className="feed-slot snap-start snap-always h-full flex-shrink-0 w-full flex flex-col items-center
        justify-safe-center px-6 pt-[var(--bar-t)] pb-[var(--bar-b)]"
      // `content-visibility` lives in CSS (`.feed-slot`), not here. As an inline style
      // it outranked every stylesheet rule, so the accessibility-size override that
      // has to turn it off could not — and a slot whose real height no longer matches
      // its one-viewport intrinsic hint gets laid out on top of its neighbour. Two
      // words rendered superimposed, which looked like a snap-scrolling bug and was a
      // specificity one.
      >
      <Swipeable onRight={onInfo} onLeft={onDrill} term={word.term}>
        {/* Where this word stands, said quietly and only when it says something.
            A learner scrolling their own lexicon should be able to see the ones
            they have already got without a badge on every single card. */}
        {/* The level, in its band's ink (data, so mono), and — only when it says
            something — where the word stands for you (a label, so the kicker). */}
        <span className="h-5 mb-3 flex items-center gap-2">
          <span className="font-mono text-xs font-bold" style={{ color: LEVEL_INK[word.level] }}>{word.level}</span>
          {/* How common it is, when that is worth saying *(2026-11-27)*: the one
              number that answers "is this word worth my effort", in the bands the
              entry already uses (lib/provenance.ts, freqBand). */}
          {common && (
            <>
              <span aria-hidden className="text-line">/</span>
              <span className="font-mono text-xs text-dim tabular-nums">{common}</span>
            </>
          )}
          {status !== 'new' && (
            <>
              <span aria-hidden className="text-line">/</span>
              <span className={`text-2xs font-semibold uppercase tracking-widest ${status === 'known' ? 'text-green' : 'text-accent'}`}>
                {status === 'known' ? 'known' : 'learning'}
              </span>
            </>
          )}
        </span>

        {/* The word's Heftskizze, where it has one that passed blind recognition:
            the meaning in a picture, above the word and never instead of it
            (docs/PICTOGRAMS.md, Part II). Its height gives way first on a short
            screen, so the word, the meaning and the example keep their room, and
            below a legible size it goes, with its gap (`heftOn`). */}
        <Heft id={word.id} className="feed-pic w-full" style={{ marginBottom: heftOn('0.75rem') }} width={heftOn(HEFT_FIT)} px={260} />

        {/* The headword. `lang="de"` and gender ink on the article — the single
            most useful mark on a German card, and the reason this is not just a
            big word in a serif. */}
        {/* *(2026-11-26)* The article is a highlighter stroke in its gender's pen,
            and a saved word is highlighted yellow — the two marks a learner makes
            in a real Heft, and the only colour on the screen. */}
        <GenderTerm as="h2" id={`hw-${word.id}`} term={word.term} gender={word.gender}
          swash stack marked={saved} markIn={drew}
          fit boxClassName="text-center flex-shrink-0"
          className="headword hw-feed leading-[1.08]" />

        {/* The IPA and, where a person has recorded the word, the button that plays
            them (Hear.tsx). A press is a press: it records nothing. */}
        <Hear id={word.id} term={word.term} ipa={word.ipa} pending={!detailLoadedFor(word.level)} className="mt-4" />

        {/* The meaning, present rather than hidden. This is the line the flip
            card kept behind a tap; on a feed there is nothing to test, so there
            is nothing to hide. */}
        <p className="mt-6 text-xl sm:text-2xl font-medium leading-snug max-w-[28ch] text-balance">
          {/* A noun already says so with its article. */}
          {!(word.pos === "noun" && word.gender) && (
            <span className="text-2xs font-semibold uppercase tracking-widest text-dim align-middle mr-2">{word.pos}</span>
          )}{word.en}
        </p>

        {/* One example, the way a dictionary sets it. The feed earns its scroll
            on this line: a word with a sentence under it is a word you have met,
            and one without is a word you have looked at. */}
        {word.ex[0]?.de && (
          <p lang="de" translate="no" className="mt-4 text-base text-dim italic leading-relaxed max-w-[34ch] text-balance">
            {word.ex[0].de}
          </p>
        )}

        {/* Three. The heart is gone — *2026-09-05.*
            It was a second list beside the bookmark with no second job: saving a
            word tells the scheduler to teach it, and favouriting it told nobody
            anything. Two adjacent controls that both mean "I like this one", one
            of which changes what the app does and one of which does not, is a
            coin flip the learner has to get right. The stored list survives
            untouched (`lexi.faves.v1`) so nothing anyone marked is lost, and the
            slot it vacated is where a share button goes.

            Of the three left, only the cap is a *verb*. ⓘ opens what Lexi knows,
            🔖 is a mark you leave on the word, and the cap does something to you
            rather than to the card — every drill this word qualifies for, now,
            without leaving the feed. It carries the tab bar's own Üben icon on
            purpose: same mark, same idea, one scoped to a word and one to a day.

            **These stay even though the same three actions are now swipes.** A
            gesture has no name, no focus ring and no screen-reader path; it is an
            accelerant for people who already know what is there, and it cannot be
            the only way to reach anything. */}
        <div data-tour="feed-actions" className="feed-actions mt-8 flex items-center gap-8">
          <Action label={<>What else Lexi knows about <span lang="de" translate="no">{word.term}</span></>} onClick={onInfo}>
            <Info size={24} strokeWidth={1.6} />
          </Action>
          <Action label={saved ? <>Stop learning <span lang="de" translate="no">{word.term}</span></>
            : <>Learn <span lang="de" translate="no">{word.term}</span> in my next session</>}
            pressed={saved} onClick={onSave}>
            <Bookmark size={24} strokeWidth={1.6} className={saved ? 'fill-current' : ''} />
          </Action>
          <Action label={<>Practise <span lang="de" translate="no">{word.term}</span> now, with every drill</>} onClick={onDrill}>
            <GraduationCap size={24} strokeWidth={1.6} />
          </Action>
        </div>

        {/* Said in words, not only by a filled icon. A bookmark that changes what
            the app teaches you should say so the first time you press it, and a
            colour change alone does not.

            **`aria-hidden`, and that is the fix, not a regression.** This was
            `role="status" aria-live="polite"` — per slot, so the live build
            carried **24 empty live regions**, and a feed of 6,700 words would
            carry 6,700. A live region is a standing instruction to interrupt;
            two dozen of them are two dozen chances to interrupt, and the ones
            that are empty are pure cost. There is one now, owned by the feed
            (see `SaveAnnouncer`), and this line is what the eye reads. Nothing
            is lost to assistive tech: the bookmark itself carries
            `aria-pressed`, which is how the *state* is exposed, and the
            announcer covers the *change*. */}
        <span aria-hidden className="h-5 mt-3 text-2xs text-dim">
          {saved && (cardOf(word.id) ? 'In your sessions' : 'Next session will teach this')}
        </span>
      </Swipeable>
    </section>
  );
}

/** The word, draggable sideways.
 *
 *  ## Why a gesture at all, when the buttons are right there
 *
 *  The feed is a thumb surface. Its whole premise is that meeting German costs
 *  nothing while you are on a bus, and reaching for a 44px target with the hand
 *  that is also holding the phone costs more than it looks. Right for what this
 *  word *is*, left for practising it, up for the next one: the two things you do
 *  most become the same motion as the scrolling you are already doing.
 *
 *  **The buttons stay.** A swipe has no name, no focus ring, no screen-reader
 *  path and no discoverability, so it can accelerate a control and must never
 *  replace one. Everything here is reachable both ways.
 *
 *  ## Living inside a snap scroller
 *
 *  `touch-action: pan-y` is the whole trick: it tells the browser that vertical
 *  belongs to the scroller and horizontal belongs to this element, so the feed
 *  still flicks between words while a sideways drag is being tracked. Paired with
 *  `dragDirectionLock`, a diagonal thumb commits to one axis instead of doing a
 *  little of both.
 *
 *  There are no `dragConstraints`. The card is *not* leaving the screen — it
 *  rubber-bands and springs back, because unlike a session card there is nothing
 *  here to discard: both directions open a sheet over the word you are still on.
 *  Snapping back is the honest animation for that. */
function Swipeable({ children, onLeft, onRight, term }: {
  children: React.ReactNode; onLeft: () => void; onRight: () => void; term: string;
}) {
  const x = useMotionValue(0);
  const reduce = useReducedMotion();
  const surface = useRef<HTMLDivElement>(null);
  useSwipeDemo(surface, x, reduce);
  const info = useTransform(x, [18, SWIPE_PX], [0, 1]);
  const drill = useTransform(x, [-18, -SWIPE_PX], [0, 1]);

  return (
    <motion.div
      ref={surface}
      data-tour="feed-word"
      // **The whole slot is the handle.** It used to be this column — capped at
      // 560px and only as tall as the word, its gloss and the icon row — so a
      // drag that began in the empty space above the headword or below the
      // buttons hit the section behind and did nothing. On a phone that is most
      // of the screen, and it made a gesture that works feel broken.
      // `h-full` + centring keeps the content exactly where it was.
      // `justify-safe-center`, matching the slot. This is `h-full` of the slot's
      // padded box and centres its own children, so at an accessibility text size it
      // was the layer actually doing the clipping: the slot scrolled, and the word
      // still sat at −6px because *this* box had centred a column taller than itself
      // and spilled it equally out of both ends. Safe centring hands the overflow
      // downward, where the slot's scroller can reach it.
      className="relative w-full h-full flex flex-col items-center justify-safe-center text-center touch-pan-y"
      style={{ x }}
      drag="x"
      dragDirectionLock
      dragElastic={0.5}
      onDragEnd={(_, { offset, velocity }) => {
        // A flick is short and fast; a drag is long and slow. Accepting either
        // means the gesture works for the person who nudges deliberately and the
        // person who flicks without looking, which on a feed is most people.
        const flick = Math.abs(velocity.x) > 460 && Math.abs(offset.x) > 32;
        const go = offset.x > SWIPE_PX || (flick && velocity.x > 0) ? onRight
          : offset.x < -SWIPE_PX || (flick && velocity.x < 0) ? onLeft
          : null;
        // Reduced motion kills the spring, not the gesture. Someone who has
        // asked for less movement still wants the swipe to work; what they do
        // not want is the card oscillating back into place.
        animate(x, 0, reduce ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34, velocity: velocity.x });
        if (go) { haptic('grade'); go(); }
      }}>
      <div className="w-full max-w-[560px] flex flex-col items-center">{children}</div>
      {/* What the direction will do, named while you are still deciding. Both
          sit at the top edge, on the side the thumb is travelling *towards*, so
          the label arrives in front of the movement rather than behind it. */}
      <motion.span aria-hidden style={{ opacity: info }}
        className="absolute -top-2 right-0 flex items-center gap-1.5 text-accent font-semibold text-2xs
          rounded-full border border-accent px-2.5 py-1 pointer-events-none glass">
        <Info size={12} /> Info
      </motion.span>
      <motion.span aria-hidden style={{ opacity: drill }}
        className="absolute -top-2 left-0 flex items-center gap-1.5 text-accent font-semibold text-2xs
          rounded-full border border-accent px-2.5 py-1 pointer-events-none glass">
        <GraduationCap size={12} /> <span lang="de" translate="no">Üben</span>
      </motion.span>
      {/* The gesture is invisible to anyone who cannot see the drag, so it is
          announced once per card rather than not at all. */}
      <span className="sr-only">
        Swipe right for what Lexi knows about <span lang="de" translate="no">{term}</span>, left to practise it. The
        buttons below do the same.
      </span>
    </motion.div>
  );
}

/** The feed's first-visit tour, pointed at the word on screen when it starts.
 *
 *  *(2026-11-27)* Three steps, not five. It explained scrolling to people already
 *  scrolling, gave search a step of its own, and called the tab bar "four places"
 *  after Prüfung had made it five. What a newcomer cannot find alone is the
 *  sideways axis and what the bookmark does; the doors are named once, at the end. */
function feedTour(slot: number): TourStep[] {
  const word = `[data-slot="${slot}"] [data-tour="feed-word"]`;
  // The headword, with the bubble above it: the meaning and the actions below it
  // stay in view while the tour talks about them.
  const headword = `${word} h2`;
  return [
    {
      title: 'One word, three directions',
      body: <>Scroll for the next word. Swipe <b className="text-txt">right</b> for everything Lexi knows about this one, <b className="text-txt">left</b> to practise it now. Nothing here is a test.</>,
      target: headword,
      demo: word,
      prefer: 'above',
    },
    {
      title: 'Save what catches you',
      body: <>The <b className="text-txt">bookmark</b> drops a word into Üben, which teaches your saved words first and brings each one back before you’d forget it.</>,
      target: `[data-slot="${slot}"] [data-tour="feed-actions"]`,
    },
    {
      title: 'Five doors',
      body: <><b lang="de" translate="no" className="text-txt">Wörter</b> to browse · <b lang="de" translate="no" className="text-txt">Themen</b> for topics · <b lang="de" translate="no" className="text-txt">Üben</b> for today’s session and the course · <b lang="de" translate="no" className="text-txt">Prüfung</b> for practice papers · <b lang="de" translate="no" className="text-txt">Fortschritt</b> for what you know. The magnifier looks anything up.</>,
      target: '[data-tour="tabs"]',
    },
  ];
}

/** Horizontal travel that commits. Matches the session card's `SWIPE_PX`
 *  deliberately: one number for "a swipe happened", across two surfaces that a
 *  learner does not experience as different apps. */
const SWIPE_PX = 90;

/** `label` is content, not an attribute *(2026-09-25 panel)*: each one names a
 *  German word inside an English sentence, and only content can give the word its
 *  own `lang` — an `aria-label` string is read in one voice, so the word the feed
 *  exists to teach was pronounced in English. */
function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="font-mono text-txt border border-line rounded px-1 mr-0.5">{children}</kbd>;
}

function Action({ children, label, pressed, onClick }: {
  children: React.ReactNode; label: React.ReactNode; pressed?: boolean; onClick: () => void;
}) {
  return (
    <button onClick={onClick} aria-pressed={pressed}
      className={`tap-44 grid place-items-center w-[48px] h-[48px] rounded-full transition
        active:scale-90 ${pressed ? 'bg-key text-key-ink' : 'text-txt hover:text-accent'}`}>
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}


// The session player — the desk.
//
// FSRS flip cards (tap or swipe to turn; grade on the back) interleaved
// with the word-fact drills for the same words: the gender, the plural, the
// German you have to *produce*, the spelling you have to hear. One surface, one
// grade scale, one queue.
//
// The 2026-09-05 refocus took the grammar half out of here — the authored
// exercise renderer, the rule panels, the seven rule drills and the "exam
// conditions" mode that existed to strip the scaffolding off a certificate
// paper. What is left is a vocabulary player, which is what this app is.
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useReducedMotion, animate } from 'motion/react';
import { ArrowLeft, Check, X, Undo2, SkipForward, Flag, Share2, ClipboardList } from 'lucide-react';
import { shareProgress } from '../lib/sharecard.ts';
import { review, restoreCard, cardOf, levels, statusOf, streak, logMiss, logAttempt, checkMilestones, checkCompletions, flagCard, isFlagged, placementLevel, totals, type MissDetail, lastGapDays, longestStreak, buildBriefing, studiedToday, introducedToday, planGoal, levelUp, goal, reviewLog } from '../store.ts';
import { haptic, fmt } from '../lib/ui.ts';
import { throwSnips } from '../lib/lively.ts';
import { playTone, wakeSound } from '../lib/sound.ts';
import { buildMixedSession, loadSession, saveSession, withRetry, secondShowingsAhead, easiestAhead, broughtForward, estimateMinutes, SESSION_CEILING, type SessionItem } from '../session.ts';
import { loadDetailFor, detailLoadedFor } from '../data/detail.ts';
import { loadTransfer } from '../lib/transfer.ts';
// `Grade` is taken in this file — it is the FSRS rating type from srs.ts. The
// drill callback type is aliased rather than renamed at its definition, where
// `Grade` is the honest name.
import { ModeItem, MODE_TAG, type Mode, type Grade as DrillGrade } from './drills.tsx';
import { inflections } from '../lib/inflections.ts';
import { useStore } from '../useStore.ts';
import { useMedia } from '../lib/useMedia.ts';
// `Card` here is the UI surface; the FSRS card type is aliased so the two
// can coexist in this file.
import { Rating, emptyCard, previewInterval, retrievability, type Grade, type Card as SrsCard } from '../srs.ts';
import { familyOf } from '../lib/family.ts';
import { valencyOf, valencyLabel } from '../lib/valency.ts';
import { FOCUS } from '../lib/focus.ts';
import { BY_ID, WORDS } from '../data/index.ts';
import { Illustration } from '../lib/illustration.tsx';
import Heft from '../components/Heft.tsx';
import { HearButton } from '../components/Hear.tsx';
import SessionRecap, { type RecapData } from '../components/SessionRecap.tsx';
import MiniSky from '../components/MiniSky.tsx';
import InstallNudge from '../components/InstallNudge.tsx';
import BackupNudge from '../components/BackupNudge.tsx';
import WhyThisCard from '../components/WhyThisCard.tsx';
import { RevealBlock, ExampleList, TermList, FalseFriendNote, TransferNote, GenderTerm, CardSource } from '../components/Reveal.tsx';
import Card from '../components/ui/Card.tsx';
import Button from '../components/ui/Button.tsx';
import Chip from '../components/ui/Chip.tsx';
import IconButton from '../components/ui/IconButton.tsx';
import Kicker from '../components/ui/Kicker.tsx';
import Tour, { useSwipeDemo, type TourStep } from '../components/Tour.tsx';
import UebenSwitch from '../components/UebenSwitch.tsx';
import ErrorBoundary from '../components/ErrorBoundary.tsx';
import { ALL_LEVELS } from '../types.ts';
import type { Target, Word, CEFR } from '../types.ts';
import { singleKeysOn } from '../store.ts';

// The course's "what next" band, shown when the day is done or empty. It lives in the
// course's chunk, so showing it fetches the course and the switch then opens at once.
const KursBand = lazy(() => import('./Kurs.tsx').then((m) => ({ default: m.KursBand })));
/** The band, or nothing: if the course chunk cannot load (offline after a deploy),
 *  the recap stays whole. */
function NextInKurs({ onKurs }: { onKurs: (level?: CEFR, unit?: string) => void }) {
  return (
    <ErrorBoundary resetKey="kurs-band" fallback={null}>
      <Suspense fallback={<div className="min-h-[106px] mb-5" />}>
        <KursBand bleed={false} onOpen={(l, u) => onKurs(l, u)} />
      </Suspense>
    </ErrorBoundary>
  );
}

/** The caption over a drill. A `Record<Mode, …>` on purpose: a mode with no row
 *  is a build error rather than the word "Drill" over an exercise nobody named. */
const DRILL_TAG: Record<Mode, string> = {
  gender: 'Gender', plural: 'Plural', recall: 'Recall', reverse: 'Find it', cloze: 'In a sentence',
  usage: 'Its sentence', conjugate: 'Forms', degree: 'Comparative', synonym: 'Same meaning', prep: 'Preposition',
};
const SWIPE_PX = 80; // horizontal travel that commits a grade: right knew it, left didn't
const THROW_MS = 160; // the thrown card's flight before the grade commits

/** The grade scale: two verdicts *(2026-10-11, owner's ruling)*.
 *
 *  Hard and Easy were added on 2026-09-25 to give FSRS the difference between a
 *  struggle and an instant recall. The owner removed them: four buttons asked for a
 *  calibration the learner did not want to make on every card, and the swipe now
 *  grades — a gesture has two directions, not four. FSRS still schedules from
 *  Again/Good; Placement's `Rating.Easy` is untouched.
 *
 *  `firstSight` is the label for a card the learner has never met: an
 *  introduction, not a test, so it asks "still learning / got it". */
const SCALE: { rating: Grade; label: string; firstSight: string }[] = [
  { rating: Rating.Again, label: 'Didn’t know', firstSight: 'Still learning' },
  { rating: Rating.Good, label: 'Knew it', firstSight: 'Got it' },
];

/** The first-session tour (components/Tour.tsx). Replaces the inline coach
 *  block, which spent the card's height to say the same things in one line. */
/** How long a card must have been on screen, or turned, before a grade counts:
 *  shorter than any deliberate read, longer than a double tap. */
const GRADE_SETTLE_MS = 280;

const SESSION_TOUR: TourStep[] = [
  {
    title: 'This is Üben, where words stick',
    // The tour runs on the first session, whose cards are all new, and a new card
    // arrives already turned. "Tap the card to see the answer" sat over a card
    // with its answer showing and nothing to tap for.
    body: <>Each card is a word you saved, one due back, or a new one. A new word arrives with its meaning showing; for the others, <b className="text-txt">tap the card</b> to see the answer.</>,
    target: '[data-tour="session-card"]',
  },
  {
    title: 'Swipe to say how it went',
    body: <><b className="text-green">Right</b> if you knew it, <b className="text-red">left</b> if you didn’t. Lexi brings missed words back sooner and spaces out the ones you know.</>,
    target: '[data-tour="session-card"]',
    demo: true,
  },
  {
    // "Sound, undo, skip" until 2026-11-26: the mute button left with the sounds,
    // and the tour went on offering it.
    title: 'Undo and skip',
    body: <>Undo the last card, or skip one without grading. A session is capped, and you can leave whenever you like. Nothing is lost.</>,
    target: '[data-tour="session-tools"]',
  },
];

/** The first session's own tour *(2026-12-26)*. The one above explains saved and due cards
 *  to somebody whose ten are all new, and took three screens to reach the first word. */
const FIRST_TOUR: TourStep[] = [
  {
    title: 'Ten words, each shown twice',
    body: <>A new word arrives with its meaning. Read it, then say how it landed. A few cards later it comes back <b className="text-txt">without</b> the meaning, and you try to remember it.</>,
    target: '[data-tour="session-card"]',
  },
  { ...SESSION_TOUR[1], body: <><b className="text-green">Right</b> if you knew it, <b className="text-red">left</b> if you didn’t, or use the buttons. Lexi brings missed words back sooner.</> },
];

/** Does this learner get the monolingual layer? A German definition is the right
 *  thing to show from B2 up and the wrong thing below it, so the gate is the
 *  learner's own level rather than the card's — it is a fact about who is reading.
 *  Exported so the rule is testable on its own; the JSX only consumes it. */
export function showsGermanDefs(placed: CEFR | null): boolean {
  return !!placed && ALL_LEVELS.indexOf(placed) >= ALL_LEVELS.indexOf('B2');
}

export default function Review({ target, onDone, onPick, onKurs, onPlan, onMore, onBack, backTo, onProfile, onPlacement, firstRun = false }:
  { target: Target;
    /** Leave the guided chain — the recap's "Got it". */
    onDone: () => void;
    /** Into the lexicon: another deck, or a word to look up. */
    onPick: () => void;
    /** The other half of Üben, the course. Offered on the day's own queue only: a
     *  scoped session has a way back instead. */
    onKurs?: (level?: CEFR, unit?: string) => void;
    onPlan?: () => void;
    /** Another sitting of the day's queue, when more is due than one sitting holds. */
    onMore?: () => void;
    /** Where a scoped session's Back arrow goes, and what it says — the surface
     *  that opened it (App keeps the origin). Absent: Themen, as before. */
    onBack?: () => void; backTo?: string;
    /** Backup, reminders, settings — offered from the recap's nudges. */
    onProfile: () => void;
    /** Offered from the first-run recap — see DoneState. */
    onPlacement?: () => void; firstRun?: boolean }) {
  useStore(); // re-render when the CEFR filter changes
  const lvKey = [...levels()].sort().join('');
  // A scoped session — a deck, a sector, the words behind a text — was opened
  // from somewhere and has a way back. The day's queue is the app's root and has
  // none.
  const scoped = target.kind !== 'custom' || target.name !== 'Today’s session';
  const germanDefs = showsGermanDefs(placementLevel());
  // An interrupted session is resumed rather than rebuilt: the builder is
  // randomised, so a rebuild is a *different* queue and the learner's place in it
  // is gone. See session.ts.
  // A session cannot be built until the examples have landed. `eligibleModes` reads
  // `word.ex` to decide whether a card can carry a cloze, a sentence-builder or a
  // dictation, and it runs *inside* the synchronous session builder — so a queue
  // assembled before `data/detail.ts` attaches would quietly contain no drills of
  // those three kinds, with nothing to show for it.
  //
  // The first run is exempt, and deliberately: `buildMixedSession(target, true)` is
  // teach-only (session.ts strips every drill), so `eligibleModes` never runs and
  // detail cannot change what the queue contains. That exemption is what lets a cold
  // learner reach a card in seconds instead of waiting on the shards.
  //
  // **The CEFR filter, not the queue.** Detail ships one file per level now, and the
  // obvious move is to fetch only the levels the queue actually drew from — except
  // the queue cannot be built without `ex`, which is the whole reason this wait
  // exists. So it waits on the levels the queue *could* draw from, which is exactly
  // `levels()`. Placement narrows that to A1..your level, so a real A1 learner waits
  // on 172 KB and a B1 learner on 630, against 857 for everybody before.
  const scope = useMemo(() => [...levels()].map((level) => ({ level })), [lvKey]);
  const [detailReady, setDetailReady] = useState(() => firstRun || scope.every((s) => detailLoadedFor(s.level)));
  useEffect(() => {
    if (detailReady) return;
    let live = true;
    loadDetailFor(scope).then(() => { if (live) setDetailReady(true); });
    return () => { live = false; };
  }, [detailReady, scope]);
  // The first run does not wait, but it still asks. The feed had always fetched these
  // cards' file by the time its button was pressed; a first session resumed after a
  // reload has no feed behind it, and showed its words with no example (2026-12-26).
  const [, detailLanded] = useState(0);
  useEffect(() => {
    if (!firstRun || target.kind !== 'custom') return;
    let live = true;
    void loadDetailFor(target.ids.flatMap((id) => BY_ID.get(id) ?? [])).then(() => { if (live) detailLanded((n) => n + 1); });
    return () => { live = false; };
  }, [firstRun, target]);
  // The reveal's English line (lib/transfer.ts) is 24 KB: fetch it while the learner
  // is still on the first front, so the first reveal does not grow a line late.
  useEffect(() => { void loadTransfer(); }, []);

  const restored = useMemo(() => loadSession(target), [target, lvKey]);
  const built = useMemo(
    () => (detailReady ? (restored?.items ?? buildMixedSession(target, firstRun)) : []),
    [restored, target, lvKey, firstRun, detailReady]);
  // The queue as it grows during the session: a missed card, or a first sight,
  // comes back once a few cards later (`withRetry`, session.ts). Keyed to the
  // queue it was grown from, so a rebuilt one starts clean.
  const [grown, setGrown] = useState<{ from: SessionItem[]; items: SessionItem[] } | null>(null);
  const queue = grown && grown.from === built ? grown.items : built;
  const minedCount = useMemo(() => new Set(queue.filter((it) => it.word.id.startsWith('usr:')).map((it) => it.word.id)).size, [queue]);
  // Counted from the queue's own provenance, so the recap can describe what the
  // scheduler did rather than only how the learner scored.
  const composition = useMemo(() => queue.reduce(
    (acc, it) => {
      if (it.reason.kind === 'blindspot') acc.blindspot++;
      else if ((it.reason.kind === 'due' || it.reason.kind === 'orphan') && it.reason.overdueDays >= 7) acc.overdue++;
      return acc;
    },
    { blindspot: 0, overdue: 0 },
  ), [queue]);
  // Above every early return — this is a hook. `hover: none` means the primary
  // input is touch, which is the honest test for "is there a Space key"; the
  // viewport width is not (a tablet is wide and still has no keyboard).
  const keyboard = useMedia('(hover: hover) and (pointer: fine)');
  // Resume where the session was left off (outstanding-work's saveSession/loadSession).
  const [i, setI] = useState(restored?.position ?? 0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [newLearned, setNewLearned] = useState(0); // cards that left the New state
  // **Retrievals, counted apart from everything else.** `done` mixed three
  // unlike events — a flip you were asked to remember, a flip you were meeting for the
  // first time, and a drill answer — and the recap divided one by the other and called
  // it recall. A first-sight card is an introduction, not a test: `SCALE` already says
  // so and already drops to two buttons for it. These two are the only pair a recall
  // percentage may be computed from.
  const [retrieved, setRetrieved] = useState(0);
  const [retrievedOk, setRetrievedOk] = useState(0);
  // Drills, counted apart from flips. The recap reported one `done` figure for
  // both, so the interleaved drills — the harder half of a session, and the half
  // a learner has to be talked into — were invisible in the only place the app
  // says what the session was. Right/total rather than a bare count, because
  // "9 drills" says nothing about whether they went well.
  const [drills, setDrills] = useState(0);
  const [drillsOk, setDrillsOk] = useState(0);
  // Per-session action log so prev/undo can reverse a grade (restore FSRS state)
  // or a skip, and rewind counters + position exactly.
  const history = useRef<{ i: number; kind: 'grade' | 'skip'; srsId?: string; prevCard?: SrsCard; dAgain?: number; dNew?: number; dDrill?: number; dDrillOk?: number; dRetr?: number; dRetrOk?: number; retryAt?: number }[]>([]);
  // Which way the outgoing card flies: +1 knew it, -1 didn’t, 0 neutral (skip/
  // prev). Set by every grade path, so buttons and arrow keys share one physical
  // vocabulary: right = knew, left = missed. (A swipe no longer grades — see
  // `SwipeCard` — so this is the deck's direction, not the thumb's.)
  const exitDir = useRef(0);
  // How the next card arrives: from the side after a button or key, from the
  // stack after a swipe — the thrown card is gone, so the one beneath rises.
  const entrance = useRef<'card-in' | 'card-rise'>('card-in');

  // Feel layer: the comeback of the day (a word you’d missed ≥2 times before
  // and got right today), and the miss-streak circuit breaker (F3): after 4
  // straight misses, offer a graceful out — once per session, never nagging.
  const [comeback, setComeback] = useState<{ term: string; lapses: number } | null>(null);
  const missRun = useRef(0);
  // Misses tagged in *this* session, so the recap can name the one concept that
  // tripped the learner up most today rather than their 30-day average.
  const sessionMisses = useRef(new Map<string, number>());
  // The words this session actually put in front of the learner, in order. A
  // language-school student's day does not end when the app closes — see PocketList.
  const metWords = useRef<Word[]>([]);
  const noteMet = (w: Word) => {
    if (w.kind === 'word' && !metWords.current.some((x) => x.id === w.id)) metWords.current.push(w);
  };
  const noteMiss = (tag: string, term?: string, detail?: MissDetail) => {
    logMiss(tag, term, detail);
    sessionMisses.current.set(tag, (sessionMisses.current.get(tag) ?? 0) + 1);
  };
  const [breather, setBreather] = useState(false);
  const breatherShown = useRef(false);
  // Every answer gets an acknowledgment. Before this, a correct answer produced
  // a colour change and a haptic tick and nothing else — persona P8, at B2 with
  // fading motivation, called it "like a spreadsheet", and round 2 answered that
  // in the *recap*, which is not where the feeling happens.
  //
  // What it says is the interval, not "well done". The scheduler already knows
  // when the card comes back and previews it on the grade buttons; showing the
  // committed value is the same trick as those previews — machinery, not praise —
  // and it is the one acknowledgment that survives being seen sixty times a
  // session without curdling. Drills have no per-card interval, so they get the
  // mark alone.
  const [ack, setAck] = useState<{ n: number; ok: boolean; interval?: string; comeback?: number } | null>(null);
  const ackSeq = useRef(0);
  const noteResult = (ok: boolean, srsIdBefore?: SrsCard, term?: string, interval?: string) => {
    const lapses = srsIdBefore?.lapses ?? 0;
    // A comeback — a word you had missed at least twice and have now got — was
    // computed here and shown only in the recap, minutes later and out of context
    // (#46). It is the one moment in a session that says *you are getting better
    // at this specific word*, and it was firing where nobody was looking. It rides
    // the acknowledgment that already exists for every grade, so it costs no new
    // chrome and inherits the rule that mark is built on: state the machinery, do
    // not praise.
    const isComeback = ok && !!term && lapses >= 2;
    setAck({ n: ++ackSeq.current, ok, interval, comeback: isComeback ? lapses : undefined });
    if (ok) {
      missRun.current = 0;
      if (term && lapses >= 2) setComeback((c) => (!c || lapses > c.lapses ? { term, lapses } : c));
      return;
    }
    if (++missRun.current >= 4 && !breatherShown.current) {
      breatherShown.current = true;
      setBreather(true);
    }
  };
  // Clear on a timer rather than on an animation end — same rule as the
  // entrances: nothing the learner needs may hang off a frame callback.
  useEffect(() => {
    if (!ack) return;
    // A comeback is a sentence rather than two words, so it gets longer on screen.
    const t = setTimeout(() => setAck((a) => (a && a.n === ack.n ? null : a)), ack.comeback ? 2600 : 1600);
    return () => clearTimeout(t);
  }, [ack?.n]);

  // restart the session when scope (target) or level filter changes
  useEffect(() => {
    setI(restored?.position ?? 0);
    setDone(0); setNewLearned(0); setRetrieved(0); setRetrievedOk(0); setDrills(0); setDrillsOk(0); setFlipped(false); history.current = [];
    setComeback(null); missRun.current = 0; setBreather(false); breatherShown.current = false;
    sessionMisses.current.clear();
    metWords.current = [];
  }, [target, lvKey, restored]);

  // Remember the place. Writes only while a session is genuinely in progress —
  // saveSession clears the slot at 0 and at the end, so finishing leaves nothing
  // behind to resume into.
  useEffect(() => { saveSession(target, queue, i); }, [target, queue, i]);

  const item = queue[i];
  // **A grade needs the card to have been on screen** (2026-11-20). The grade keys
  // and "Show answer" share one cell, and `touch-action: manipulation` lets a fast
  // double tap fire twice: tap one flipped the card and tap two graded it before
  // its back was read, or tap one graded and tap two graded the next card, a new
  // word whose keys show at once, unseen. Each new card and each turn re-arms.
  const shownAt = useRef(0);
  useEffect(() => { shownAt.current = performance.now(); }, [item?.srsId, i]);
  const settled = () => performance.now() - shownAt.current >= GRADE_SETTLE_MS;
  const flip = useCallback(() => { wakeSound(); shownAt.current = performance.now(); setFlipped((f) => !f); }, []);

  // **The answers are never left behind the tab bar** *(2026-10-14)*. The stage
  // shrinks the card to fit, but a drill's four answer keys cannot shrink, and at a
  // large text size on a small phone they ran under the floating capsule — a
  // friend's 13 mini at Extra-Extra Large, on her first day. When an item mounts,
  // its end is scrolled into view; `#main` carries `scroll-padding-bottom` for the
  // capsule, so "into view" means *above* it, and the session header is what scrolls
  // away first.
  //
  // **On every growth, not only on mount.** A choice drill grows a *Next →* key
  // after it is answered, and that key landed under the capsule too. So the item's
  // contents are watched with a ResizeObserver. Its callbacks run in the rendering
  // step, as rAF's do, so a hidden tab defers them — harmless here, since a page
  // nobody can see needs no scrolling, but it is why the mount-time reveal is a
  // timer as well: the first reveal never waits on a frame.
  const stageEnd = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const end = stageEnd.current;
    const box = end?.parentElement;
    if (!end || !box) return;
    const reveal = () => end.scrollIntoView({ block: 'nearest' });
    const t = window.setTimeout(reveal, 0);
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(reveal);
    if (ro) for (const child of Array.from(box.children)) if (child !== end) ro.observe(child);
    return () => { window.clearTimeout(t); ro?.disconnect(); };
  }, [item?.srsId]);

  // Interval preview: show when each grade brings the card back. This is how
  // the scheduler earns trust — machinery, not magic (Anki’s oldest lesson).
  const preview = useMemo(() => {
    if (!item || item.type !== 'flip') return null;
    const c = cardOf(item.srsId) ?? emptyCard();
    // One entry per rating, so every button can state its own consequence rather
    // than only the two extremes being honest about theirs.
    return new Map(SCALE.map((s) => [s.rating, previewInterval(c, s.rating)]));
  }, [item?.srsId]);

  // Record the pre-review FSRS state + the exact counter deltas this grade
  // applied, so prev/undo can reverse it precisely.
  const pushGrade = (dAgain: number, dNew: number, dDrill = 0, dDrillOk = 0, dRetr = 0, dRetrOk = 0) => {
    if (!item) return;
    const snap = cardOf(item.srsId);
    history.current.push({ i, kind: 'grade', srsId: item.srsId, prevCard: snap ? { ...snap } : undefined, dAgain, dNew, dDrill, dDrillOk, dRetr, dRetrOk });
  };

  // Grade a flip card. The *controls* only offer this on the back face (or on a
  // first-sight front, which already shows the meaning) — see the action area
  // below; this function stays unconditional so undo and tests can drive it.
  const grade = useCallback((g: Grade, via?: 'swipe') => {
    if (!item || item.type !== 'flip') return;
    if (!settled()) return;
    const wasNew = statusOf(item.srsId) === 'new';
    const dAgain = g === Rating.Again ? 1 : 0;
    const dNew = g !== Rating.Again && wasNew ? 1 : 0;
    // Only a card the learner had met before was a retrieval; a first-sight card
    // was shown to them and asking how it "landed" is not a memory test.
    const dRetr = wasNew ? 0 : 1;
    const dRetrOk = !wasNew && g !== Rating.Again ? 1 : 0;
    pushGrade(dAgain, dNew, 0, 0, dRetr, dRetrOk);
    exitDir.current = g === Rating.Again ? -1 : 1;
    entrance.current = via === 'swipe' ? 'card-rise' : 'card-in';
    // `preview` is computed for this card *before* the grade commits, so it is
    // exactly the interval the learner was shown on the button they pressed.
    // Keyed by rating, so this is honest across all four grades — the two-rating
    // version this replaced could only ever report Again or Good.
    noteResult(g !== Rating.Again, cardOf(item.srsId), item.word.term, preview?.get(g));
    noteMet(item.word);
    review(item.srsId, g);
    // A miss, or a first sight, comes back once a few cards later. Recorded on the
    // history entry so an undo takes the second showing out with the grade.
    const again = withRetry(queue, i, g, wasNew);
    if (again) {
      setGrown({ from: built, items: again.items });
      history.current[history.current.length - 1].retryAt = again.at;
    }
    haptic(g === Rating.Again ? 'wrong' : 'grade');
    // The bell for a word recalled, the tick for one just met, nothing for a miss (sound.ts).
    if (g !== Rating.Again) playTone(wasNew ? 'met' : 'right');
    setDone((d) => d + 1);
    setNewLearned((n) => n + dNew);
    setRetrieved((r) => r + dRetr);
    setRetrievedOk((r) => r + dRetrOk);
    // A word recalled throws snips from the card's edge, with the bell. One just met was
    // shown, not recalled, so it only moves the bar.
    const card = dRetrOk ? stageEnd.current?.parentElement : null;
    if (card) throwSnips(card, { n: 20, reach: 100 });
    setFlipped(false);
    setI((n) => n + 1);
  }, [item, i, queue, built]);

  const gradeDrill = useCallback<DrillGrade>((ok, detail) => {
    if (!item || item.type === 'flip') return;
    const dAgain = ok ? 0 : 1;
    pushGrade(dAgain, 0, 1, ok ? 1 : 0);
    exitDir.current = ok ? 1 : -1;
    entrance.current = 'card-in';
    noteResult(ok);
    noteMet(item.word);
    review(item.srsId, ok ? Rating.Good : Rating.Again);
    haptic(ok ? 'grade' : 'wrong');
    // Attempts, not only misses: BACKLOG #10's denominator. Logged for a correct
    // answer too, which is the whole point — a mode you drill often and mostly
    // pass should stop outranking one you avoid and always fail.
    logAttempt(MODE_TAG[item.type]);
    if (!ok) noteMiss(MODE_TAG[item.type], item.word.term, detail);
    setDone((d) => d + 1);
    setDrills((d) => d + 1);
    setDrillsOk((d) => d + (ok ? 1 : 0));
    setFlipped(false);
    setI((n) => n + 1);
  }, [item, i]);

  // After four misses, the best-known review left can come next. It is only moved:
  // the same cards are owed, and the answer is graded like any other. A second
  // showing the learner's undo must still find moves along with the cards.
  const easyAt = breather ? easiestAhead(queue, i + 1, (id) => { const c = cardOf(id); return c && retrievability(c); }) : -1;
  const easyFirst = () => {
    setBreather(false);
    history.current = history.current.map((e) =>
      e.retryAt !== undefined && e.retryAt >= i && e.retryAt < easyAt ? { ...e, retryAt: e.retryAt + 1 } : e);
    setGrown({ from: built, items: broughtForward(queue, easyAt, i) });
    setFlipped(false);
  };

  // Skip: advance without grading — the card stays due for a later session.
  // A skipped exercise is a "zu steil" (too steep) signal: you couldn’t attempt
  // it, which is blind-spot information — so it feeds the miss log that ranks
  // weak modes and triggers remediation, while FSRS stays untouched (a skip is
  // never a lapse). Plain word flips log nothing: skipping a word isn’t
  // structural.
  const skip = useCallback(() => {
    if (!item) return;
    exitDir.current = 0;
    entrance.current = 'card-in';
    history.current.push({ i, kind: 'skip' });
    if (item.type !== 'flip') noteMiss(MODE_TAG[item.type], item.word.term);
    else if (item.word.kind === 'grammar') noteMiss(item.word.term);
    setFlipped(false);
    setI((n) => n + 1);
  }, [item, i]);

  // Prev: undo the last action. On a grade, restore the FSRS state and rewind
  // counters; on a skip, just step back. Position returns to that card.
  const prev = useCallback(() => {
    const e = history.current.pop();
    if (!e) return;
    exitDir.current = 0;
    entrance.current = 'card-in';
    if (e.kind === 'grade' && e.srsId) {
      restoreCard(e.srsId, e.prevCard, (e.dAgain ?? 0) > 0);
      setDone((d) => Math.max(0, d - 1));
      setNewLearned((n) => Math.max(0, n - (e.dNew ?? 0)));
      setDrills((d) => Math.max(0, d - (e.dDrill ?? 0)));
      setDrillsOk((d) => Math.max(0, d - (e.dDrillOk ?? 0)));
      setRetrieved((r) => Math.max(0, r - (e.dRetr ?? 0)));
      setRetrievedOk((r) => Math.max(0, r - (e.dRetrOk ?? 0)));
      // Undo is last-in-first-out and every later retry lands further down the
      // queue, so the slot this grade inserted is still exactly where it put it.
      const at = e.retryAt;
      if (at !== undefined) setGrown((gr) => gr && { from: gr.from, items: gr.items.filter((_, k) => k !== at) });
    }
    setFlipped(false);
    setI(e.i);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A held key auto-repeats about thirty times a second, and every repeat of
      // → or 2 graded the next card unseen. Cmd/Alt+← is the browser's Back, not
      // a grade. Persona pass, 2026-11-20.
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      // Never hijack keys while the learner is typing an answer — Space must
      // insert a space in "habe gemacht", not flip the card.
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      // Nor while a control has focus: Space is that control’s own activation
      // key, and this listener used to fire *as well*, so pressing Space on
      // "Didn’t know" both graded the card and flipped the next one.
      if (t && (t.tagName === 'BUTTON' || t.closest?.('button, a, select'))) {
        if (e.code === 'Space' || e.key === 'Enter') return;
      }
      if (e.code === 'Space') { e.preventDefault(); flip(); }
      // ←/→ are the swipe: they grade from either face, as the drag does.
      // 1/2 are the buttons, and follow the buttons' rule — on an unturned card
      // they turn it, and the second press grades.
      if (e.key === 'ArrowLeft') { grade(Rating.Again); return; }
      if (e.key === 'ArrowRight') { grade(Rating.Good); return; }
      if ((e.key === '1' || e.key === '2') && singleKeysOn()) {
        const firstSight = !!item && statusOf(item.srsId) === 'new';
        if (item?.type === 'flip' && !firstSight && !flipped) { flip(); return; }
        grade(SCALE[Number(e.key) - 1].rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flip, grade, item, flipped]);

  // Before the empty-state check, or a session opened seconds after boot reads as
  // "nothing to study" rather than "one moment".
  if (!detailReady) {
    return (
      <div className="mx-auto w-full max-w-[640px] flex-1 flex flex-col justify-center items-center gap-3">
        <p className="text-dim text-sm">Getting your cards ready…</p>
      </div>
    );
  }
  // The switch belongs to the day's queue: a scoped session has a back arrow instead,
  // and the first run is a guided chain the course would only interrupt.
  const kurs = !scoped && !firstRun ? onKurs : undefined;
  if (queue.length === 0) return <EmptyState target={target} scoped={scoped} onPick={onPick} onKurs={kurs} onPlan={onPlan} />;
  if (!item) return <DoneState done={done} newLearned={newLearned} retrieved={retrieved} retrievedOk={retrievedOk} drills={drills} drillsOk={drillsOk} minedCount={minedCount} comeback={comeback} firstRun={firstRun} met={metWords.current} onPlacement={onPlacement}
    weakest={[...sessionMisses.current.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]}
    composition={composition}
    onDone={onDone} onPick={onPick} onProfile={onProfile}
    // A unit's own session ends on the course too: it is where the learner came from,
    // and the band shows the unit's ring moving.
    onMore={kurs ? onMore : undefined}
    onPlan={kurs ? onPlan : undefined}
    onKurs={kurs ?? (target.kind === 'custom' && target.course && !firstRun ? onKurs : undefined)} />;

  const card = item.word;
  // No memo: familyOf keeps its own reverse index, so this is a Map lookup.
  const family = familyOf(card, WORDS);
  // Cheap: a regex over one short string, and only for verbs.
  const valency = valencyOf(card);
  const isNew = statusOf(item.srsId) === 'new';
  // A reviewed card is judged with the answer in view; a first-sight card already
  // shows it. See the action area under the card.
  const showGrades = isNew || flipped;
  // Where the session ends, second showings included, so the end does not recede.
  const length = queue.length + secondShowingsAhead(queue, i, (id) => statusOf(id) === 'new');

  return (
    // `isolate`: the swipe wash sits at `z-index: -1` inside this context — above
    // the page's ground, below every card and key (see `.swipe-wash`, index.css).
    <div className="isolate mx-auto w-full max-w-[640px] flex-1 min-h-0 flex flex-col justify-center">
      <Tour id="session" ready={!!item && item.type === 'flip'} steps={firstRun ? FIRST_TOUR : SESSION_TOUR} />
      {/* **Chrome, not a card.** The session's title, position and controls were
          in a bordered box sitting above the card you actually study, which is a
          box drawn around the frame of a box. It also cost about eighty vertical
          points, and on an iPhone 17 Pro those eighty were the difference between
          the grade buttons being on screen and being under the tab bar. One
          hairline does the separating. */}
      {/* **No border on this wrapper.** It wraps the header *and* the stage, so its
          `border-b` drew a hairline at the very bottom of the column — which on a
          phone is behind the floating tab capsule, where it poked out either side
          of it (shots 07/08, 2026-09-25 panel). The progress track below the header
          is already the separator.
          **And it is a flex column that takes the height**: it was a plain block, so
          the stage's `flex-1` below had nothing to grow into and the whole desk was
          content-sized and centred — the card sat on its floor with empty paper
          above the header and below the buttons. */}
      <div className="-mx-3 sm:-mx-5 flex-1 min-h-0 flex flex-col">
        {/* **One row, always** *(2026-09-25 panel).* The title had `min-w-[7rem]`
            and the row held four 44px controls, so at 402pt the row came to ~390px
            of 378 and wrapped: the controls took a second line and ~52pt came off
            the card, which then clipped its own example sentence. Flag moved to the
            back face (it is a verdict *about the card*, made after reading it), the
            title truncates instead of wrapping, and the row no longer wraps at all. */}
        <div className="session-head flex items-center gap-2.5 px-3 sm:px-5 py-2">
          {/* A scoped session was opened from somewhere and has a way back. The
              day's queue is the app's root and has none — a back arrow on the
              screen the app opens into is an arrow pointing at nothing. */}
          {scoped && <IconButton label={`Back to ${backTo ?? 'Themen'}`} pull onClick={onBack ?? onPick}><ArrowLeft size={16} /></IconButton>}
          {/* The day's queue carries Üben's switch where a scoped session carries its
              name: the name of the root ("Today's session") is what *Heute* says. */}
          {kurs
            ? <><h1 className="sr-only">{target.name}</h1><UebenSwitch at="heute" onGo={(h) => { if (h === 'kurs') kurs(); if (h === 'plan') onPlan?.(); }} /></>
            : <h1 className="text-base font-semibold truncate flex-1 min-w-0">{target.name}</h1>}
          {/* Position out of a total, not a raw countdown. "92 left" on a first
              session reads as a backlog with no floor; "7 / 92" is the same fact
              as somewhere you are inside something finite, and it moves forward
              rather than only shrinking. */}
          <Chip className="session-count" aria-label={`Card ${i + 1} of ${length} in this session`}>
            {i + 1} / {length}
          </Chip>
          <div data-tour="session-tools" className="session-tools ml-auto flex items-center gap-1 flex-shrink-0">
            {/* It restores the FSRS state of the last grade (or steps back over a
                skip), so it is named for what it does: "Previous card" described
                the movement and hid the consequence. */}
            <IconButton label="Undo, back to the last card" onClick={prev} disabled={i === 0}><Undo2 size={16} /></IconButton>
            <IconButton label="Skip this card" onClick={skip}><SkipForward size={16} /></IconButton>
          </div>
        </div>
        {/* Slim session progress — tracks position through the queue. */}
        {/* Karteto's track: inset, round-ended, charcoal on a sunken line — a
            ruler you are walking along, not a hairline under the header. */}
        <div className="mx-3 sm:mx-5 h-1 rounded-full bg-panel2" role="progressbar" aria-label="Session progress"
          aria-valuenow={i} aria-valuemin={0} aria-valuemax={length}
          aria-valuetext={`${i} of ${length} done`}>
          <div className="relative h-full rounded-full bg-txt bar-spring transition-[width] duration-300" style={{ width: `${(i / length) * 100}%` }}>
            {/* The cursor rides the tip of the bar — it writes your session. */}
            {i > 0 && <span aria-hidden key={ack?.n ?? 0} className={ack?.ok ? 'tip tip-hit' : 'tip'} />}
          </div>
        </div>
        {/* Said once, on the first card. It is news before you start and a strip of
            lost card height on every card after (2026-10-14, a 13 mini at large text).
            Under the header since 2026-11-27: above it, the notice pushed Üben's switch
            down on the one card it showed, so the control moved under the thumb. */}
        {i === 0 && <ReturnNotice firstRun={firstRun} />}
        {/* Circuit breaker (F3): four straight misses isn’t failure, it’s a hard
            patch. Offer a graceful stop at a natural break — once, then quiet.
            Under the header, like the notice above, so the header never moves. */}
        {breather && (
          <div role="status"
            className="px-3 sm:px-5 pt-2.5 flex items-center gap-3 flex-wrap">
            <p className="text-xs flex-1 min-w-[200px]">
              A rough patch. Lexi found the edge of what you know. These come back easier tomorrow.
            </p>
            <div className="flex gap-2">
              <Button variant="quiet" size="sm"
                onClick={() => { setBreather(false); setI(queue.length); }}>Stop here</Button>
              <Button variant={easyAt < 0 ? 'primary' : 'quiet'} size="sm" onClick={() => setBreather(false)}>Keep going</Button>
              {easyAt >= 0 && <Button size="sm" onClick={easyFirst}>An easier one</Button>}
            </div>
          </div>
        )}

        {/* The acknowledgment used to have its own 20pt row here, reserved even when
            empty. It now rides the caption line under the grade buttons (see
            `Acknowledgement`), which exists anyway — the row was 20pt of card. */}

        {/* The card swaps in place, so nothing here is ever re-announced without
            a live region — Placement and the drills each got one, and the
            primary loop was the surface that didn’t.

            The `min-h-[400px]` that used to be here is gone: the card below sizes
            itself against the space the bars leave (see SwipeCard), so a floor
            here could only fight it. */}
        {/* **`flex-1 min-h-0`, and that is the whole of B2.**
            `SwipeCard` below is already `flex-1 min-h-[16.25rem] max-h-[28.75rem]` and has
            been since it was written — but `flex-1` needs an ancestor whose height is
            *bounded*, and this stage was not one: it grew to its content, the session
            column grew with it, and the scroller took the overflow. So the card never
            shrank, and on a cold first session the coach block's extra rows pushed the
            grade buttons under the floating tab bar. Measured at the real iPhone 17
            Pro viewport (402×**714**, not the 874 a desktop pane reports): the column
            came out 795px, the buttons landed at y629, and the bar starts at y646.
            Bounded here, the card gives up exactly the height the coach took. */}
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center py-4 sm:py-6 px-3 sm:px-6 short:py-2"
          data-focus-scope role="region" aria-live="polite" aria-label="Current card">
          {/* The card swap is React state, not an animation lifecycle.
              It used to be `AnimatePresence mode="wait"`, which keeps the
              outgoing card mounted until its exit *completes* and only then
              mounts the next one. That makes the correctness of the primary
              study loop depend on a rAF-driven animation finishing: with rAF
              stalled, grading advanced the counter 272→268 while the headword
              never changed. Measured, with `rafTicksIn600ms: 0`.
              In a real browser rAF only pauses on a hidden tab and resumes on
              return, so this was not silently eating cards in normal use — but
              "the deck advances only if an animation finishes" is the same
              defect class as the entrance rule in DESIGN.md §7, and rapid
              keyboard grading queues against the 220ms exit for no good reason.
              Now: the current item always renders, and direction is carried by
              the *entrance* — the next card arrives from the side opposite the
              judgement, the way a deck advances when you flick one off. CSS,
              transform-only, no fill-mode, so it cannot gate anything. */}
          {/* **`flex-1 min-h-0` here too, or the card never grows** *(2026-09-25
              panel).* `SwipeCard` is `flex-1`, but this wrapper was content-sized,
              so there was no free space for it to grow into and the card sat on its
              16.25rem floor at every viewport — 258pt in the panel's iPhone shots,
              with its example clipped, while an installed PWA had room to spare. */}
          <div key={item.srsId} className={`${entrance.current} w-full flex-1 min-h-0 flex flex-col items-center justify-center`}
            style={{ '--dir': exitDir.current } as React.CSSProperties}>
          {/* What kind of exercise this is, and why it is here — one caption
              block above the item, in that order.

              The mode label used to be an absolutely-positioned pill notching the
              card's top-right corner, which is a nicer object and was wrong for a
              reason positioning could not fix: it anchored to the exercise
              *container*, and only three of the four items render a card as their
              first child. The Diktat renders a speaker button and two lines of
              instruction first, so the pill floated in the middle of them.
              In flow, it cannot collide with anything, and it reads in the order
              the learner needs it — *what am I being asked*, then *why*. */}
          {item.type !== 'flip' && (
            <Kicker tone="accent" className="block mb-1.5">{DRILL_TAG[item.type]}</Kicker>
          )}
          <WhyThisCard reason={item.reason} />

          {item.type !== 'flip' ? (
            <div className="w-full max-w-[580px]">
              <ModeItem key={item.srsId} mode={item.type} word={card} forms={inflections()?.[card.id]} onGrade={gradeDrill} />
            </div>
          ) : (<>
          <SwipeCard key={item.srsId} onFlip={flip} onSwipe={(knew) => grade(knew ? Rating.Good : Rating.Again, 'swipe')} onThrow={wakeSound} labelledBy={`card-hw-${item.srsId}`} behind={Math.min(2, queue.length - i - 1)}>
            <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
              {/* FRONT — the prompt: word + German context, no translation to spoil
                  the test. Except on first sight: a card the learner has never met
                  is an introduction, not a test. Hiding the meaning there just asks
                  them to fail at recalling something nobody taught them, so a new
                  card shows its gloss and the grade becomes "did that land?".
                  Retrieval starts at the next review, which FSRS schedules minutes
                  later. */}
              {/* The terminal is the room; the card is the thing in your hand —
                  but it's the same *palette* as the room, distinguished by
                  material: grain, the larger radius, a deeper lift, and the
                  serif headword. The earlier warm-cream version changed the
                  brand hue by 153° on entry, which is why it read as foreign. */}
              {/* `justify-[safe_center]`, not `justify-center`.
                  This face is `overflow-y-auto`, and centred flex content that
                  overflows is clipped at **both** ends — the exact defect the
                  back face's comment below records and fixes, left un-fixed here
                  because the card used to be tall enough to hide it. It stopped
                  being tall enough the moment the card started sizing itself
                  against a phone's bars: a first-sight card (kicker, headword,
                  IPA, gloss, speaker, example, translation) lost its top line and
                  its last line at once.
                  `.justify-safe-center` (index.css) centres when it fits and
                  falls back to flex-start when it does not. It is a real class
                  and not a Tailwind arbitrary value on purpose:
                  `justify-[safe_center]` does not compile — it emits an invalid
                  declaration, the browser drops it, and the face silently falls
                  back to `normal`. Which happened, and looked like a fix. */}
              {/* **The hidden face is hidden from everyone.** `backface-visibility`
                  hides it from the eye only: both faces were in the accessibility tree,
                  so VoiceOver read the answer on the back while the front was up.
                  `aria-hidden` + `inert` on whichever face is turned away. */}
              <div aria-hidden={flipped} inert={flipped}
                className="flip-face relative border border-line rounded-lg bg-card flex flex-col items-center justify-safe-center text-center overflow-y-auto">
                <StatusPip id={item.srsId} />
                {/* One line, always: the sector is the least important word in it and
                    the first to go. Wrapped, it cost a line of card on a narrow phone.
                    `shrink-0` because `truncate` is `overflow: hidden`, and in a flex
                    column that overflows, a hidden-overflow item may shrink to zero —
                    the label vanished entirely on the first try. */}
                {/* `Kicker`, as on the back *(2026-11-14)*. This line was still mono
                    from before the kicker left it (DESIGN §4: a label is not a
                    measurement), so the same three words changed typeface when the
                    card was turned — and mono at this tracking is wide enough that
                    *Core Vocabulary* was cut to "CORE VOC…" on a first-sight card. */}
                {/* **The topic moved to the back** *(2026-11-26)*. Topic names run to
                    35 characters ("Intermediate descriptive adjectives"), so the
                    front cut one mid-word on every narrow phone ("FIRST WORDS TO…"),
                    and a label that ends in an ellipsis reads as a fault. The back's
                    kicker still names it, where it wraps. */}
                <Kicker className="max-w-full truncate shrink-0">
                  {isNew && <span className="text-accent">New · </span>}
                  {card.pos || 'word'} · {card.level}
                </Kicker>
                <Illustration word={card} size={68} className="text-accent select-none" />
                {/* lang="de" on every German string: without it a screen reader
                    pronounces the entire lexicon of a German app in an English
                    voice, which is the one thing this surface must not do. */}
                <GenderTerm term={card.term} gender={card.gender} id={`card-hw-${item.srsId}`}
                  swash fit boxClassName="px-2 shrink-0"
                  className="headword hw-front font-bold leading-tight" />
                {/* `.ipa`, not `font-mono`: IPA is not data, and Plex Mono's
                    unicode-range stops short of the IPA block, so every ə ʁ ː fell
                    back glyph by glyph to a different monospace. `aria-hidden`
                    because a screen reader spells IPA out as glyph names. */}
                {/* Held open on a first run, which does not wait for the level's file. */}
                {(card.ipa || !detailLoadedFor(card.level)) && <span aria-hidden className="ipa text-base text-dim">{card.ipa || '\u00a0'}</span>}
                {/* Set as the feed sets it *(2026-11-26)*: the same word should not
                    change ink between the feed and its first study card, and green
                    is the verdict colour, which a card nobody has graded yet has not
                    earned. */}
                {isNew && (
                  <span className="font-medium text-xl sm:text-2xl leading-snug max-w-[92%] text-balance">{card.en}</span>
                )}
                {/* The example, as text. Nothing is heard on the front (Hear.tsx). */}
                {card.ex[0] && (
                  <p lang="de" translate="no" className="text-dim italic text-base leading-relaxed max-w-[90%]">{card.ex[0].de}</p>
                )}
                {isNew && card.ex[0]?.en && <span className="text-dim text-sm leading-relaxed max-w-[90%]">{card.ex[0].en}</span>}
                {/* The bottom padding, made sticky — see `.face-end` in index.css. It
                    fades whatever is still below the fold, so a face that has to
                    scroll says so instead of cutting a line through its middle. */}
                <div aria-hidden className="face-end self-stretch" />
              </div>
              {/* BACK — the reveal.
                  Four things were wrong with the previous face, and all four came
                  from the same idea: that the back is a different *thing*.

                  1. It set `background: var(--color-green-d)` inline and so never
                     applied `.bg-card` — no grain, no top-light gradient, only the
                     `.flip-face` shadow. Turning the card over changed what it was
                     made of, which is DESIGN.md §3 broken by the app's own hero
                     object, and the `.paper` mistake in a different costume.
                  2. Green is documented as the *status* colour ("gains / mastered").
                     Painting the whole answer face in it delivers a verdict before
                     any grading has happened — on a card you may be about to fail —
                     and it collides with the drills' own green "correct" surface.
                     Green then survived as an edge rule, the kicker and the ink;
                     *(2026-11-26)* those went to Königsblau too. In the Heft green
                     means *right*, and the answer is written in the pen's ink, the
                     way a vocabulary notebook sets the English beside the German.
                  3. Three alignments in one 400px face: the face was `items-center
                     text-center`, the examples block `text-left`, and the synonyms
                     centred again. Nothing shared an edge.
                  4. `justify-center` with `overflow-y-auto` scrolls from the middle,
                     so a C1 card (definition + two bilingual examples + synonyms +
                     antonyms) silently clipped at the top.

                  The front is centred because it presents one object; the back is
                  flush-left because it is an entry you read. That asymmetry is
                  deliberate, and it replaces an accidental one. */}
              <div aria-hidden={!flipped} inert={!flipped}
                   className="flip-face flip-back bg-card border border-line border-l-4 rounded-lg
                              flex flex-col items-stretch text-left overflow-y-auto"
                   style={{ borderLeftColor: 'var(--color-accent)' }}>
                <div className="flex items-center gap-2 mb-2.5">
                  <Kicker tone="accent">Answer</Kicker>
                  {(
                    <>
                      {/* The German stays in view at the reveal: seeing the pair
                          together is the encoding, and the front's term vanished
                          the instant you learned what it meant. */}
                      <span aria-hidden className="text-dim text-2xs">·</span>
                      {/* Gender ink survives the flip now. It used to live only on
                          the front, so the article's colour — the most useful mark
                          on a German card — vanished the moment you turned it. */}
                      <GenderTerm term={card.term} gender={card.gender}
                        className="font-mono text-2xs text-dim truncate" />
                      {/* The word said aloud, once it has been answered: never on
                          the front, and a press writes nothing (Hear.tsx). One row
                          at every text size: a second line pushes the answer itself
                          out of a small phone's card. */}
                      <HearButton id={card.id} term={card.term} />
                    </>
                  )}
                  <span className="ml-auto flex items-center gap-1 flex-shrink-0">
                    {/* Flag lives on the back *(2026-09-25 panel)*: "something’s
                        wrong with this card" is a judgement you make after reading
                        the answer, and in the header it cost the row its fit. Local,
                        deduped, exports with the backup. */}
                    <IconButton pull
                      onClick={(e) => { e.stopPropagation(); flagCard(item.word.id, item.word.term); }}
                      label={isFlagged(item.word.id) ? 'Card flagged. It goes out with your backup' : 'Flag a problem with this card'}
                      aria-pressed={isFlagged(item.word.id)}
                      active={isFlagged(item.word.id)}>
                      <Flag size={15} fill={isFlagged(item.word.id) ? 'currentColor' : 'none'} />
                    </IconButton>
                  </span>
                </div>
                {/* The word's Heftskizze, in the entry's right margin *(2026-12-21)*:
                    the answer keeps the left edge, and the picture sits beside it the
                    way a doodle sits beside a word in a vocabulary notebook. Only on
                    the back: on the front it would answer the question.
                    `flow-root` keeps the float out of the blocks below. */}
                <div className="flow-root">
                  <Heft id={card.id} width="clamp(104px, 32vw, 150px)" px={150} paper="var(--color-card)"
                    className="float-right ml-3 mb-1" />
                  <span className="block headword hw-answer font-bold text-accent leading-tight break-words">{card.en}</span>
                  <Kicker className="block mt-1.5">
                    {card.pos} · {card.level}{card.field ? ` · ${card.field}` : ''}
                  </Kicker>
                </div>
                {card.def && (
                  <RevealBlock label="Definition">
                    <p className="text-txt text-sm leading-relaxed whitespace-pre-line">{card.def}</p>
                  </RevealBlock>
                )}
                {/* The monolingual layer (persona B2 #38). Everything else on this
                    card is de→en; at B2 the useful question stops being "what is
                    this in English" and becomes "how would a German explain it".
                    Gated on the *learner's* level rather than the card's, because
                    it is a fact about who is reading. */}
                {card.defDe && germanDefs && (
                  <RevealBlock label="Auf Deutsch">
                    <p lang="de" translate="no" className="text-txt text-sm leading-relaxed">{card.defDe}</p>
                  </RevealBlock>
                )}
                <FalseFriendNote term={card.term} />
                <TransferNote term={card.term} />
                {/* Government, where the card carries it. A learner who knows
                    *warten* and not *warten auf + Akkusativ* cannot build the
                    sentence, and the corpus has been holding this inside the
                    headword string where nothing could read it. Never shows a
                    case it had to guess — see lib/valency.ts. */}
                {valency && (
                  <p lang="de" translate="no" className="text-sm text-accent font-mono mb-2">{valencyLabel(valency, FOCUS.grammar)}</p>
                )}
                {card.ex.length > 0 && (
                  <RevealBlock label="In use"><ExampleList items={card.ex} /></RevealBlock>
                )}
                {(card.syn.length > 0 || card.ant.length > 0) && (
                  <RevealBlock className="space-y-1.5">
                    <TermList label="Syn" terms={card.syn} />
                    <TermList label="Opp" terms={card.ant} tone="red" />
                  </RevealBlock>
                )}
                {/* The word family (persona C1 #45). nehmen / annehmen / benehmen
                    / unternehmen is one system told as separate cards; at this
                    level the prefix is the lesson. Derived, verbs only — see
                    lib/family.ts for why nouns are excluded. */}
                {family.length > 0 && (
                  <RevealBlock className="space-y-1.5">
                    <TermList label="Family" terms={family} />
                  </RevealBlock>
                )}
                <CardSource id={card.id} />
                <div aria-hidden className="face-end" />
              </div>
            </div>
          </SwipeCard>

          {/* **Grades on the back; "Show answer" on the front** *(2026-09-25 panel).*
              The four verdicts, with their intervals, used to sit under the *front* —
              a request for a judgement before the answer was on screen, and the one
              instruction that mattered ("Tap the card to flip") pushed down against
              the tab bar. Now a reviewed card offers exactly one thing until it is
              turned, and the verdicts only once there is something to judge.
              A first-sight card is the exception: its front already shows the
              meaning (it is an introduction, not a test), so its two grades are
              there from the start. First-sight cards can’t be "known", so they ask
              "keep it or got it" instead of framing an inevitable miss as failure.

              **Both states share one grid cell**, so the cell is always as tall as
              the grades and the card above never changes height on the flip. The
              inactive one is `invisible` (out of the layout's paint, the tab order
              and the accessibility tree) rather than unmounted. */}
          <div className="mt-3 short:mt-2 flex flex-col items-center gap-1.5 w-full">
            <div className="grid w-full max-w-[580px]">
              <div inert={!showGrades}
                className={`grade-keys col-start-1 row-start-1 grid grid-cols-2 gap-2 sm:gap-2.5 ${showGrades ? '' : 'invisible'}`}>
                {SCALE.map((s) => {
                  const label = isNew ? s.firstSight : s.label;
                  const when = preview?.get(s.rating);
                  return (
                    // Explicit label: without it the accessible name runs the
                    // interval preview straight onto the verdict ("Knew it 2 mo").
                    <button key={s.rating} onClick={() => grade(s.rating)}
                      aria-label={`${label}${when ? `, back in ${when}` : ''}`}
                      // Keys in the wash's own two colours, so the button and the
                      // swipe are visibly the same verdict *(2026-10-11)*.
                      // `grade-key*` cap the type and spacing (index.css), so at an
                      // accessibility text size *Still learning* fits its key
                      // (2026-12-01).
                      className={`key grade-key min-w-0 flex flex-col items-center rounded-key px-3 py-2 text-txt
                        justify-center text-center font-semibold ${s.rating === Rating.Again ? 'bg-again' : 'bg-knew'}`}>
                      <span className="grade-key-label flex items-center gap-1.5 text-sm sm:text-base min-w-0">
                        {s.rating === Rating.Again && <X size={15} className="flex-shrink-0" />}
                        {s.rating === Rating.Good && <Check size={15} className="flex-shrink-0" />}
                        <span className="min-w-0 text-balance">{label}</span>
                      </span>
                      {when && <span className="grade-key-when text-2xs text-dim font-mono font-normal mt-0.5">{when}</span>}
                    </button>
                  );
                })}
              </div>
              {!isNew && (
                <div inert={showGrades}
                  className={`col-start-1 row-start-1 flex items-center justify-center ${showGrades ? 'invisible' : ''}`}>
                  {/* The accessible way to turn the card, and the obvious one: the
                      card itself is no longer a button (it holds buttons), so the
                      flip has a real control of its own. */}
                  <Button block onClick={flip}>Show answer</Button>
                </div>
              )}
            </div>
            {/* One caption line: the acknowledgment of the last grade while it is
                fresh, the hint otherwise. The hint has to match the device — this
                once read "Space to flip" on phones, which have no Space key.
                `aria-hidden`: the grade is announced by the live region, and the
                hint describes gestures the controls above already cover. */}
            {/* It wraps rather than truncates: at an accessibility text size one
                line held *Tap to turn · swipe right…* and *First time seeing this.
                T…* (2026-12-01). One line is still reserved, so the card above does
                not move when the acknowledgement replaces the hint. */}
            <span aria-hidden className="text-dim text-xs min-h-4 leading-4 text-center max-w-full text-balance">
              {ack ? <Acknowledgement ack={ack} />
                : isNew
                  ? 'First time seeing this. Take it in, then say how it landed.'
                  : keyboard
                    ? (flipped ? '← didn’t know · → knew it · Space turns it back' : 'Space shows the answer · ← / → grades')
                    : (flipped ? 'Swipe right if you knew it, left if not' : 'Tap to turn · swipe right knew it, left didn’t')}
            </span>
          </div>
          </>)}
          <div ref={stageEnd} aria-hidden className="h-0 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** The acknowledgment of the last grade: the interval it committed, not praise.
 *  Moved out of its own reserved row in the header (20pt of card, empty most of the
 *  time) onto the caption line under the grades, which exists anyway. */
function Acknowledgement({ ack }: { ack: { n: number; ok: boolean; interval?: string; comeback?: number } }) {
  return (
    <span key={ack.n}
      className={`ack-in inline-flex items-center gap-1.5 text-2xs font-mono ${ack.ok ? 'text-green' : 'text-dim'}`}>
      {ack.ok ? <Check size={11} className="written" /> : <X size={11} />}
      {ack.interval ? `back in ${ack.interval}` : ack.ok ? 'right' : 'not yet'}
      {ack.comeback != null && (
        <span className="text-green">· missed {ack.comeback}× before</span>
      )}
    </span>
  );
}

/** Draggable flip-card. **Tap flips; a swipe grades** *(2026-10-11, owner's ruling)*.
 *  Right is *Knew it*, left is *Didn't know*, from either face — the card is
 *  thrown off that side and the next one rises from the stack (`card-rise`). This reverses the
 *  2026-09-25 panel, which made the swipe flip so it would mean "show me more" as
 *  on the feed; the owner preferred the deck gesture. The grade commits on a
 *  `THROW_MS` timer, not the animation's end, so advancing never waits on rAF.
 *
 *  **Not a button.** A `group` named by its headword: as `role="button"` VoiceOver
 *  read the label and never the German word. "Show answer" is the flip's control.
 *
 *  `behind` draws the rest of the queue as a physical stack, so finishing is
 *  visible before it is announced. */
function SwipeCard({ children, onFlip, onSwipe, onThrow, labelledBy, behind = 0 }:
  { children: React.ReactNode; onFlip: () => void; onSwipe: (knew: boolean) => void; onThrow?: () => void; labelledBy: string; behind?: number }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-10, 10]);
  // Thrown: input is ignored for the flight, and the grade is a timer, not the
  // animation's completion — so it commits even if rAF stalls. Cleared on
  // unmount, so a button grade inside the flight cannot grade the next card too.
  const [thrown, setThrown] = useState(false);
  const commit = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(commit.current), []);
  const surface = useRef<HTMLDivElement>(null);
  const knew = useTransform(x, [18, SWIPE_PX], [0, 1]);
  const missed = useTransform(x, [-18, -SWIPE_PX], [0, 1]);
  const reduce = useReducedMotion();
  const dragged = useRef(false);
  useSwipeDemo(surface, x, reduce);
  return (
    // **The height is what is left, not a number.** `flex-1` inside a column that
    // lays out the rest, so the card takes the space genuinely remaining whatever is
    // stacked above it (notices, the coach). Its parent must be `flex-1` too, or
    // there is no free space to take — which is how it sat on its floor until
    // 2026-09-25.
    //
    // **The floor is 260 and the ceiling 460** (16.25/28.75rem at a 16px root). The
    // pane reports zero overflow at 402×874 because it has no status bar (~59pt)
    // and no Safari toolbar (~50pt); a real phone loses both. Below the floor a face
    // scrolls — and says so with `.face-end`'s fade; grade buttons off screen are
    // not survivable, because they are the primary action of the primary loop.
    //
    // **The bounds are `rem`** *(2026-09-07)*: at an accessibility text size the
    // face's contents grew while a px ceiling did not, and the headword fell below
    // its own fold. The card is content, so it scales with its type; the chrome
    // around it is pinned in px for the opposite reason.
    // **The floor is the smaller of 16.25rem and a third of the screen**
    // *(2026-10-14)*. A rem floor scales with the learner's text size and the
    // screen does not: at "Extra Large" on a 13 mini the floor came to ~310pt, the
    // column overflowed, and the grade keys sat under the tab bar. `svh` is the
    // screen with every toolbar showing, so the floor holds in Safari and installed.
    <div className="relative w-full max-w-[580px] flex-1 min-h-[min(16.25rem,32svh)] max-h-[28.75rem]">
      {/* **The room takes the verdict** *(2026-10-11)*. As the card travels, the
          whole screen washes green or salmon — the reference's clearest idea, and
          the right size for the decision: the learner is grading themselves, so
          the verdict is theirs to see everywhere, not in a 12px corner pill.
          A layer behind the session, not a blend over it: ink stays ink because the
          wash is underneath it, and only its opacity moves (see `.swipe-wash`).
          §3's rule holds: green fills nothing the learner has not just judged. */}
      <motion.div aria-hidden className="swipe-wash swipe-knew" style={{ opacity: knew }} />
      <motion.div aria-hidden className="swipe-wash swipe-again" style={{ opacity: missed }} />
      {/* Static, aria-hidden, and behind the drag surface: this is scenery, not
          content. Rendered outermost-first so the nearest sits on top. */}
      {Array.from({ length: behind }, (_, k) => behind - 1 - k).map((depth) => (
        <div key={depth} aria-hidden
          className="absolute inset-x-0 top-0 h-full rounded-lg border border-line bg-card"
          style={{
            transform: `translateY(${(depth + 1) * 7}px) scale(${1 - (depth + 1) * 0.025})`,
            opacity: 1 - (depth + 1) * 0.28,
          }} />
      ))}
    <motion.div
      ref={surface}
      data-tour="session-card"
      role="group"
      aria-roledescription="flashcard"
      aria-labelledby={labelledBy}
      // **1:1 under the thumb** *(2026-10-11)*. It was elastic against a zero
      // constraint, so the card moved at 60% of the finger and a 90px commit
      // needed 150px of thumb: most swipes fell short and sprang back, which read
      // as twitchy. Free drag, a lower bar, and a gentler flick.
      // Rotation pivots below the card, as a held card turns in the hand.
      className={`absolute inset-0 cursor-pointer touch-pan-y rounded-lg ${thrown ? 'pointer-events-none' : ''}`}
      style={{ x, rotate: reduce ? 0 : rotate, originY: 1.4 }}
      drag={thrown ? false : 'x'}
      dragDirectionLock
      dragMomentum={false}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={(_, info) => {
        const { offset, velocity } = info;
        const flick = Math.abs(velocity.x) > 320 && Math.abs(offset.x) > 28;
        const right = offset.x > SWIPE_PX || (flick && velocity.x > 0);
        const left = offset.x < -SWIPE_PX || (flick && velocity.x < 0);
        setTimeout(() => { dragged.current = false; }, 0);
        if (right || left) {
          setThrown(true);
          onThrow?.();
          const off = (right ? 1 : -1) * (window.innerWidth + 120);
          animate(x, off, reduce ? { duration: 0 } : { type: 'tween', ease: [0.2, 0.7, 0.4, 1], duration: THROW_MS / 1000 + 0.06, velocity: velocity.x });
          commit.current = window.setTimeout(() => onSwipe(right), reduce ? 0 : THROW_MS);
          return;
        }
        animate(x, 0, reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 36, velocity: velocity.x });
      }}
      onClick={() => { if (!dragged.current && !thrown) onFlip(); }}
    >
      <div className="flip w-full h-full">{children}</div>
      {/* The verdict, named while the thumb is still deciding, on the side it is
          travelling towards. */}
      <motion.span aria-hidden style={{ opacity: knew }}
        className="absolute top-3 left-3 z-10 flex items-center gap-1.5 text-green font-semibold text-xs
          rounded-full border border-green px-2.5 py-1 pointer-events-none glass">
        <Check size={13} /> Knew it
      </motion.span>
      <motion.span aria-hidden style={{ opacity: missed }}
        className="absolute top-3 right-3 z-10 flex items-center gap-1.5 text-red font-semibold text-xs
          rounded-full border border-red px-2.5 py-1 pointer-events-none glass">
        <X size={13} /> Didn’t know
      </motion.span>
    </motion.div>
    </div>
  );
}

/** Somebody who has been away, told so once, without being scolded.
 *
 *  **The most under-served state in the app, found by driving the personas.** A
 *  learner returning after a month met 189 due cards, a session of 70 items, a
 *  "1-day streak" where their 30-day one used to be, and *no acknowledgement of
 *  any kind*. Every one of those is technically correct and together they read
 *  as: you lost your progress and here is a mountain.
 *
 *  Copy that used to cover this lived on `Today.tsx`, which the vocabulary
 *  refocus deleted — so this is not new ground, it is ground that was dropped.
 *
 *  Three facts, no reproach. What is actually waiting; that the day is bounded
 *  (`SESSION_CEILING` now guarantees it, which is what makes the promise
 *  keepable); and that the streak is a counter, not a verdict on the work — the
 *  longest one is still theirs. `lastGapDays()` has been in the store the whole
 *  time with no caller.
 *
 *  Seven days is the threshold because a week is the first gap a learner
 *  *notices* — a weekend away should say nothing at all. */
function ReturnNotice({ firstRun }: { firstRun: boolean }) {
  const gap = useMemo(() => lastGapDays(), []);
  const best = useMemo(() => longestStreak(), []);
  const b = useMemo(() => buildBriefing(), []);
  const away = gap !== null && gap >= 7;

  // **Caught up is a state the app could reach and could never say.** The
  // `clear` persona — everything reviewed, nothing due — was served a session of
  // 29 fresh cards indistinguishable from a day of owed reviews, because
  // `buildBriefing` fills the day whether or not anything is due. `EmptyState`
  // below only appears once the *fresh* words run out too, which for a learner
  // inside a 6,700-word corpus is never.
  //
  // The fresh words are the right thing to offer; presenting them as a debt is
  // not. One line fixes the whole difference.
  //
  // And only to somebody who had words to catch up on: a newcomer who went straight to
  // Üben was told this over the first card of their life (2026-12-26).
  const started = introducedToday() > 0 || (gap !== null && totals().learned > 0);
  const caughtUp = !away && started && b.due === 0 && b.fresh > 0;
  // **Never on a first session.** "You're caught up — nothing is due" is true of
  // somebody who has never studied and it is not *news* to them; it answers a
  // question only a returning learner asks. It also costs 55 vertical points at the
  // exact moment the screen has the least to spare — a cold first session carries the
  // coach block too, and on a real iPhone the two together pushed the grade buttons
  // under the floating tab bar. The session header two rows down already says
  // *First session · 1 / 10*, which is the honest version of the same information.
  if (firstRun) return null;
  if (!away && !caughtUp) return null;

  return (
    // A tinted band, not a card. The one card on this screen is the one you
    // study — everything else is page.
    <div role="status" className="px-3 sm:px-5 pt-2.5">
      {/* **One line where it can be.** Every line here comes off the height of the
          card below it, and on a 375pt phone at a larger text size two lines of
          notice were what pushed the grade keys under the tab bar. */}
      {away ? (
        <p className="text-xs text-dim leading-snug">
          <span className="font-semibold text-txt">Welcome back. It’s been {gap} days.</span>{' '}
          {b.dueTotal > SESSION_CEILING
            ? <>{fmt(b.dueTotal)} waiting · today serves {SESSION_CEILING}, the rest keep.</>
            : <>Everything waiting fits in one session.</>}
          {best > 1 && <> Longest streak: {best} days.</>}
        </p>
      ) : (
        <p className="text-xs text-dim leading-snug">
          <span className="font-semibold text-txt">You’re caught up. Nothing is due.</span>{' '}
          {b.fresh} new {b.fresh === 1 ? 'word' : 'words'} below, if you want them.
        </p>
      )}
    </div>
  );
}



/** The words you met today, in a shape you can take away.
 *
 *  "My class sets homework; Lexi sets a streak." A session ends and leaves nothing
 *  behind — the learning is real but it lives inside an app you have closed, and a
 *  language-school student's day is full of moments (a bus, a queue, a lecture
 *  running long) that are too small to open it again.
 *
 *  So the recap hands over a plain list: German, English, one per line, sized to
 *  screenshot. Deliberately not a feature with state — no "homework" to complete,
 *  nothing to sync, nothing to feel guilty about. Just the day's words, in a form
 *  that survives leaving. */
function PocketList({ words }: { words: Word[] }) {
  const [open, setOpen] = useState(false);
  if (words.length === 0) return null;
  return (
    <div className="mt-4 mb-5">
      {!open ? (
        <button onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 text-xs text-dim hover:text-accent underline underline-offset-2">
          <ClipboardList size={13} /> Today’s words, to take with you
        </button>
      ) : (
        <Card tone="sunken" nested pad="none" className="p-4 text-left">
          <div className="flex items-center gap-2 mb-2">
            <Kicker tone="accent">{words.length} words today</Kicker>
            <button onClick={() => setOpen(false)} className="ml-auto text-2xs text-dim hover:text-accent">Hide</button>
          </div>
          {/* One line per word, no controls inside: this is meant to be a picture. */}
          <ul className="space-y-1">
            {words.map((w) => (
              <li key={w.id} className="flex gap-2 text-sm leading-relaxed">
                <GenderTerm term={w.term} gender={w.gender} className="text-txt font-medium min-w-[9rem]" />
                <span className="text-dim flex-1">{w.en}</span>
              </li>
            ))}
          </ul>
          <p className="text-2xs text-dim mt-3">Screenshot this. It’s just a list, nothing to finish.</p>
        </Card>
      )}
    </div>
  );
}

/** Unobtrusive mastery dot on the card front: dim = new, amber = learning, green = known. */
function StatusPip({ id }: { id: string }) {
  const st = statusOf(id);
  const color = st === 'known' ? 'var(--color-green)' : st === 'learning' ? 'var(--color-accent)' : 'var(--color-dim)';
  const label = st === 'known' ? 'Known' : st === 'learning' ? 'Learning' : 'New';
  // The dot is colour-only, so its meaning is said in text for assistive tech.
  // `aria-label` on a bare `<span>` was the old attempt, and ARIA does not expose a
  // name on a generic element — it announced nothing.
  return (
    <>
      {/* px, like the face padding it sits in: rem put it on top of the label row at an
          accessibility text size, once the padding stopped growing. */}
      <span aria-hidden className="absolute top-[10px] left-[10px] w-[8px] h-[8px] rounded-full" style={{ background: color }} title={label} />
      <span className="sr-only">Status: {label}</span>
    </>
  );
}

function DoneState({ done, newLearned, retrieved, retrievedOk, drills, drillsOk, minedCount, comeback, firstRun, weakest, composition, met, onDone, onPick, onKurs, onMore, onPlan, onProfile, onPlacement }:
  { done: number; newLearned: number; retrieved: number; retrievedOk: number; drills: number; drillsOk: number; minedCount: number; comeback: { term: string; lapses: number } | null; firstRun: boolean; weakest?: string;
    composition?: RecapData['composition']; met: Word[]; onDone: () => void; onPick: () => void;
    onMore?: () => void;
    onPlan?: () => void;
    /** The course's next unit, offered once the day's work is done. */
    onKurs?: (level?: CEFR, unit?: string) => void;
    onProfile: () => void;
    /** Offered from the first recap, once there is something to calibrate. */
    onPlacement?: () => void }) {
  // **Recall is only defined where a retrieval happened.**
  //
  // This was `(done - again) / done`, and `done` counts every graded item — the
  // first-sight introductions and the drill answers along with the actual
  // retrievals. A first session of twenty brand-new cards, every one shown
  // answer-side-up and never asked for, therefore reported **RECALL 100%**: the
  // one number the recap leads with was the one number the session had not
  // measured. VISION §3 forbids a number that flatters, and this was the app's
  // last one.
  //
  // `undefined` rather than 0 — `SessionRecap` already contracts for that and
  // drops the tile, which is the honest rendering of "there is nothing to
  // report" and is not the same claim as "you recalled none of it".
  const recall = retrieved > 0 ? Math.round((retrievedOk / retrieved) * 100) : undefined;
  // Fire milestones + the closing cue once, from the final state. Crossing a
  // milestone earns the triad; an ordinary finish gets the plain two-note rise,
  // so the bigger sound stays rare enough to still mean something.
  const [milestone] = useState(() => {
    const m = checkMilestones();
    return m;
  });
  // Finishing a sector is the one thing in this app you can actually complete.
  // Checked once, from the final state, like the milestone above it.
  const [finished] = useState(() => checkCompletions());
  const up = useLevelUp();
  const [due] = useState(() => (onMore ? buildBriefing().dueTotal : 0));
  // Asked in the first two weeks, to a learner who has a level and no goal, and then
  // never again: *Plan* is one tap away in the switch.
  const askPlan = !!onPlan && !firstRun && !!placementLevel() && !goal() && Object.keys(reviewLog()).length <= 14;
  return (
    <div className="grid place-items-center min-h-[440px]">
      {/* `reviewed` is retrievals, not "items you got through": with the recall tile
          gone, a Reviewed tile counting the same twenty cards as New learned was the
          second half of the same lie. An all-new session now reports what it did —
          twenty introduced, nothing recalled — and says the rest in prose below. */}
      <SessionRecap data={{ reviewed: retrieved || undefined, recall, newLearned, minedCount, milestone, weakest, composition, streak: streak() }}>
        {up && <LevelUp up={up} />}
        {/* **The day does not end at forty** *(2026-12-25)*. A sitting is capped so that it
            has an end, but the recap offered nothing when more was due: a learner with two
            hundred reviews had to leave Üben and come back five times to do them. It is an
            offer with its size on it, below what was just finished. */}
        {onMore && due > 0 && (
          <div className="mb-5 text-left border-y border-line py-4 flex items-center gap-3 flex-wrap">
            <p className="text-sm flex-1 min-w-[12rem]">
              <span className="font-mono font-bold tabular-nums">{fmt(due)}</span> more {due === 1 ? 'word is' : 'words are'} due today.
            </p>
            <Button size="sm" onClick={onMore}>
              {due > SESSION_CEILING ? `Next ${SESSION_CEILING}` : 'Review them'} · {estimateMinutes(Math.min(due, SESSION_CEILING))} min
            </Button>
          </div>
        )}
        {finished.length > 0 && (
          <p className="text-sm mb-5">
            You finished <span lang="de" translate="no" className="text-green font-bold">{finished.map((f) => f.name).join(', ')}</span>. Every card in it is yours.
          </p>
        )}
        {/* Drills, said separately. Folded into `done` they were invisible, and
            they are the half of a session a learner has to be talked into. */}
        {drills > 0 && (
          <p className="text-sm mb-5">
            {drills} of those {drills === 1 ? 'was a' : 'were'} <span className="font-semibold">{drills === 1 ? 'drill' : 'drills'}</span>, not {drills === 1 ? 'a flip' : 'flips'}, and you got <span className={`font-mono font-bold ${drillsOk === drills ? 'text-green' : 'text-accent'}`}>{drillsOk}/{drills}</span>{' '}
            right. Drills make you produce the German, not just recognise it.
          </p>
        )}
        {comeback && (
          <p className="text-xs text-dim mb-5">
            Comeback of the day: <span className="text-green font-semibold">{comeback.term}</span>, missed {comeback.lapses} times before and yours today.
          </p>
        )}
        <MiniSky ids={met.map((w) => w.id)} />
        <PocketList words={met} />
        {/* Every word met, not every word that held: the ones that slipped come back too. */}
        {firstRun && met.length > 0 && (
          <p className="text-base mb-5">{met.length === 1
            ? 'This word comes back on its own: sooner if it slipped, further apart each time it holds.'
            : `These ${met.length} words come back on their own: sooner if they slipped, further apart each time they hold.`}</p>
        )}
        {/* Placement, offered here rather than before the session. It used to be
            the first thing a cold learner met — two minutes of being tested by an
            app they had not yet seen work. Asking now costs the same two minutes
            and buys them something they can already picture, and it leads with
            what they just earned rather than with a test. Only shown while there
            is no placement; the same card is offered on every later recap until
            they take it, since there is no briefing page left to nudge from. */}
        {onPlacement && !placementLevel() && (
          <div className="mb-5 text-left border-y border-line py-4">
            <p className="text-sm mb-2.5">
              Those {newLearned > 0 ? newLearned : done} are yours. Two minutes more and Lexi
              skips the words you already know.
            </p>
            <Button size="sm" onClick={onPlacement}>Find my level</Button>
          </div>
        )}
        {askPlan && (
          <div className="mb-5 text-left border-y border-line py-4 flex items-center gap-3 flex-wrap">
            <p className="text-sm flex-1 min-w-[12rem]">Is there a level you want by a date? Lexi can work out what each day has to hold.</p>
            <Button size="sm" variant="secondary" onClick={onPlan}>Make a plan</Button>
          </div>
        )}
        {/* Local-first means device-bound. These used to live on the daily
            briefing; the recap is the better home for them anyway — it is the one
            moment in the app where the learner has just been reminded that they
            have something worth keeping. */}
        {/* What next, when the day is done: the course's next unit. A suggestion with a
            reason (it is the first unit whose words are not yet yours), never a
            countdown or a streak to protect. */}
        {onKurs && <div className="text-left"><NextInKurs onKurs={onKurs} /></div>}
        {!firstRun && (
          <div className="text-left mb-4">
            <InstallNudge onBackup={onProfile} />
            <BackupNudge onBackup={onProfile} />
          </div>
        )}
        <div className="flex gap-2.5 justify-center flex-wrap">
          {firstRun
            ? <Button onClick={onDone}>Got it</Button>
            : <>
              <Button variant="secondary" onClick={onPick}>Browse <span lang="de" translate="no">Themen</span></Button>
              {/* *Sag es*, the pronunciation game, was offered here until 2026-11-26.
                  It needed the device's speech recogniser, so it went with every other
                  spoken surface (VISION, refusal *A closed voice*). */}
            </>}
        </div>
        {/* The pride moment — the market as a designed image, not a cropped
            screenshot. Word-of-mouth is a local-first app’s only channel. */}
        {!firstRun && (
          <button onClick={() => shareProgress()}
            className="mt-3 mx-auto flex items-center gap-1.5 text-xs text-dim hover:text-accent underline underline-offset-2">
            <Share2 size={13} /> Share your progress
          </button>
        )}
      </SessionRecap>
    </div>
  );
}
/** A level finished: said once, on whichever of the two end screens comes first. */
function useLevelUp(): { finished: CEFR; next: CEFR } | null {
  const [up, setUp] = useState<{ finished: CEFR; next: CEFR } | null>(null);
  useEffect(() => { const u = levelUp(); if (u) setUp(u); }, []);
  return up;
}
function LevelUp({ up }: { up: { finished: CEFR; next: CEFR } }) {
  return (
    <div className="my-6 text-center">
      <span lang="de" translate="no" className="stamp stamp-in text-red text-3xl">{up.finished} fertig</span>
      <p className="mt-5 text-base text-pretty">
        You have met the words of {up.finished}. {up.next} is open now, and new words come from there.
      </p>
    </div>
  );
}

/** Nothing to study.
 *
 *  This is a real destination now, not a dead end: it is what the app opens into
 *  on the second visit of a day that is already finished. So it is written as an
 *  achievement rather than an absence — "the system holds until tomorrow" is the
 *  true thing to say to somebody who has served every review and spent the whole
 *  new-card budget. */
function EmptyState({ target, scoped, onPick, onKurs, onPlan }: {
  target: Target; scoped: boolean; onPick: () => void; onKurs?: (level?: CEFR, unit?: string) => void; onPlan?: () => void;
}) {
  const t = totals();
  const up = useLevelUp();
  // What the day held, said as it was. It claimed "the new-card budget spent" and "holds
  // until tomorrow" whatever had happened, and neither was true for a learner with the
  // course open: a lesson has no daily limit (2026-12-25).
  const pg = scoped ? null : planGoal();
  const introduced = introducedToday();
  const said = pg
    ? introduced >= pg.perDay
      ? `Nothing is due, and you have met ${introduced} new words today: the plan’s day is done.`
      : `Nothing is due. Today’s new words are in the course: ${introduced} of ${pg.perDay} so far.`
    : introduced > 0
      ? `Nothing is due, and you have met ${introduced} new ${introduced === 1 ? 'word' : 'words'} today. They come back tomorrow. The course is open if you want more.`
      : 'Nothing is due right now. The course has the next words whenever you want them.';
  return (
    <div className="flex flex-col min-h-[440px]">
      {/* Where the session header would carry it, so the switch does not move when
          the day runs out. */}
      {onKurs && <UebenSwitch at="heute" onGo={(h) => { if (h === 'kurs') onKurs(); if (h === 'plan') onPlan?.(); }} className="self-start mt-[9px]" />}
    <div className="grid place-items-center flex-1">
      <div className="text-center px-[min(2rem,32px)] sm:px-[min(2.5rem,40px)] py-12 max-w-md min-w-0">
        <span className="grid place-items-center w-[48px] h-[48px] rounded-full mx-auto mb-4" style={{ background: 'var(--color-green-d)' }}>
          <Check size={22} className="text-green" />
        </span>
        <h1 className="text-xl font-bold mb-1.5">
          {scoped ? `Nothing due in ${target.name}` : 'All clear'}
        </h1>
        {up && <LevelUp up={up} />}
        <p className="text-dim mb-1.5">
          {scoped
            ? 'Every card in this deck is either scheduled ahead or outside the levels you’re studying.'
            : said}
        </p>
        {/* A fact, as on the recap: "streak safe" was the loss framing the recap
            dropped on 2026-09-25 (a streak is only "safe" if it was in danger), and
            it said so whether or not anything had been studied today. */}
        {(t.known > 0 || studiedToday()) && (
          <Kicker className="block mb-6 text-balance">
            {[t.known > 0 && `${fmt(t.known)} words recognised`, studiedToday() && 'studied today'].filter(Boolean).join(' · ')}
          </Kicker>
        )}
        {/* The one state where the app knows the learner has time and owes nothing:
            the honest moment to offer the course, which is study they choose. */}
        {onKurs && <div className="text-left"><NextInKurs onKurs={onKurs} /></div>}
        <div className="flex flex-wrap gap-2 justify-center">
          <Button variant="secondary" onClick={onPick}>Browse <span lang="de" translate="no">Themen</span></Button>
        </div>
      </div>
    </div>
    </div>
  );
}


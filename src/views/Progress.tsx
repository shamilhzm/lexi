// Fortschritt — "how am I doing?", answered once.
//
// This replaced four sibling destinations that were four views of one dataset:
// the Karte heatmap, the Decks list, the Wortkarte map and the Stats page, plus
// a KPI strip on one of them and Blind Spots buried in an accordion.
//
// ## What arrived here on 2026-09-05
//
// The daily briefing was deleted (the app opens on a card now — see App.tsx), and
// four of its parts were not detours to a card at all. They were answers to *this*
// page's question and were only living there because that page came first:
//
//   the level strip     which words you are shown, and how far through each level
//   the goal line       the date you chose, and whether your pace reaches it
//   the placement nudge the two minutes that make every other number here honest
//   the backlog         how much of the mountain you have cleared
//
// Read top to bottom the page now goes: what you know → what you are studying →
// where you are thin → how you're trending → what you keep missing.
//
// What is left answers exactly one question, read top to bottom:
//   the number → where you are thin → how you're trending → what you keep missing
//
// The last of those is the only place in the app that says "you keep getting
// this wrong", so it is the only place that has earned the right to offer a run
// of one drill by name. Everything else here is read, not acted on.
import { useRef } from 'react';
import { useMemo } from 'react';
import { Check, ChevronRight, LayoutGrid, GraduationCap, Target as TargetIcon } from 'lucide-react';
import { totals, streak, goalProgress, completions, lastSeen, placementLevel, buildBriefing, backlogPeak, metCount, metToday, knownOutOfScope } from '../store.ts';
import { useStore } from '../useStore.ts';
import { fmt, heatText } from '../lib/ui.ts';
import PathCard from '../components/PathCard.tsx';
import Karte from './Karte.tsx';
import Stats from './Stats.tsx';
import BlindSpotList from '../components/BlindSpotList.tsx';
import DurabilityNote from '../components/DurabilityNote.tsx';
import CountUp from '../components/CountUp.tsx';
import WordSky from '../components/WordSky.tsx';
import { BandRow, Section } from '../components/ui/Band.tsx';
import Kicker from '../components/ui/Kicker.tsx';
import Tour, { type TourStep } from '../components/Tour.tsx';

const PROGRESS_TOUR: TourStep[] = [
  {
    title: 'Fortschritt: what you know',
    body: <>The number of words you can reliably recall, and how it is changing. Only words you studied in Üben count here, never words you only scrolled past.</>,
    target: '[data-tour="headline"]',
  },
  {
    title: 'Your words as a sky',
    body: <>Every word Lexi teaches, with the most common ones in the middle. The ones you know light up. Tap a region to study it.</>,
    target: '[data-tour="sky"]',
  },
  {
    title: 'The way up',
    body: <>Your path through the levels, plus the forms you keep missing, so you know what to practise next.</>,
    target: '[data-tour="path"]',
  },
];
import type { CEFR, Target } from '../types.ts';
import type { Mode } from './drills.tsx';

export default function Progress({ onStudy, onDrill, onOpenGroup, onPlacement, onCourse }: {
  onStudy: (t: Target) => void;
  /** The course at a level, Üben's second half (`#/kurs/<level>`). */
  onCourse?: (l: CEFR) => void;
  /** Straight into a run of the drill the learner keeps missing. */
  onDrill: (m: Mode) => void;
  /** Into the lexicon, which lives on Words. The heatmap is a *map of* the
   *  corpus, so tapping a region has to land in the corpus. */
  onOpenGroup: (group: string) => void;
  /** The two-minute test. Nudged here because this is the page whose every
   *  number is more honest once it has been taken. */
  onPlacement: () => void;
}) {
  useStore();
  const placed = placementLevel();

  // ---- the overview ---------------------------------------------------------
  return (
    <div className="w-full max-w-[1100px] mx-auto">
      {/* The only one of the five primary surfaces still titled in English —
          Wortschatz, Üben and Lesen were already German, so this read as an
          oversight rather than a choice. `Fortschritt` is a B1 word the learner
          meets on the way past this screen anyway. */}
      <Kicker className="block mb-0.5">Progress</Kicker>
      <h1 lang="de" translate="no" className="display text-3xl sm:text-4xl mb-3 hyphens-auto">Fortschritt</h1>

      {/* The KPI strip used to sit here (it rode on top of the Karte view).
          Composing the two surfaces made it obvious they were the same four
          numbers twice over — Known, coverage, seen, due, streak — separated
          only by having lived on different screens. The headline says it once. */}
      <Tour id="progress" steps={PROGRESS_TOUR} />
      <div data-tour="headline"><Headline /></div>

      {/* The picture of it: every word, the commonest at the centre, lit as brightly
          as you would remember it today. See components/WordSky.tsx. */}
      <div data-tour="sky"><WordSky onStudy={onStudy} /></div>

      {/* The two minutes that calibrate everything above and below it. Shown
          until taken, and never again after. */}
      {!placed && (
        <BandRow onClick={onPlacement} tone="accent">
          <span className="grid place-items-center w-[40px] h-[40px] rounded-md bg-panel2 text-accent flex-shrink-0"><GraduationCap size={19} /></span>
          <span className="flex-1 min-w-0">
            <span className="block text-base font-semibold">Two minutes to find your level</span>
            <span className="block text-xs text-dim mt-0.5">Lexi will skip the words you already know and start you where you actually are.</span>
          </span>
          <ChevronRight size={18} className="text-accent flex-shrink-0" />
        </BandRow>
      )}

      <Goal />

      {/* Which levels you are studying, and how far through each. This is the
          control that decides what the session serves you, so it is on the page
          that explains the session's results rather than buried in settings. */}
      <div data-tour="path"><PathCard onStudy={onStudy} onDrill={onDrill} onCourse={onCourse} /></div>

      {/* Where you are thin, spatially. Karte supplies its own heading. */}
      <section aria-label="Knowledge heatmap" className="mb-6">
        <Karte
          onStudy={onStudy}
          onStudyGroup={(g) => onStudy({ kind: 'group', name: g })}
          onStudyAll={() => onStudy({ kind: 'all', name: 'All sectors' })}
          onOpenGroup={onOpenGroup}
        />
      </section>

      <Finished />

      {/* How you're trending. */}
      <Section><Stats /></Section>

      {/* What you keep getting wrong. This was behind an accordion on Today,
          which is the wrong surface for it — Today is for doing, not auditing. */}
      <Section title="Blind spots" id="blind-heading">
        <BlindSpotList onDrill={onDrill} />
      </Section>

      {/* Whether this device will keep all of the above — the only copy there is. */}
      <DurabilityNote />

      {/* Every "you are thin here" on this page ends in the same question:
          thin in *what*? The answer is a deck, and decks are on Words. */}
      <BandRow onClick={() => onOpenGroup('')}>
        <span className="grid place-items-center w-[40px] h-[40px] rounded-md bg-panel2 text-accent flex-shrink-0"><LayoutGrid size={19} /></span>
        <span className="flex-1 min-w-0">
          <span className="block text-base font-semibold">Browse the lexicon</span>
          <span className="block text-2xs text-dim mt-0.5">Every deck and every word, searchable, on Themen.</span>
        </span>
        <ChevronRight size={18} className="text-dim flex-shrink-0" />
      </BandRow>
    </div>
  );
}

/** The backlog, burnt down.
 *
 *  Only after a real gap, and only while it is still shrinking: a mountain of
 *  overdue reviews reads as failure, and the one thing that makes it bearable is
 *  seeing that it is *finite and moving*. Silent when the peak is the current
 *  total, which is the state where this would only be bad news repeated. */
function Backlog() {
  const due = useMemo(() => buildBriefing().dueTotal, []);
  const peak = backlogPeak();
  if (peak <= due || due === 0) return null;
  return (
    <div className="mt-3 max-w-[320px]">
      <div className="h-1 bg-panel2 rounded-full overflow-hidden">
        <div className="h-full bg-green rounded-full transition-[width] duration-500"
          style={{ width: `${Math.round(((peak - due) / peak) * 100)}%` }} />
      </div>
      <p className="text-2xs text-dim mt-1 font-mono">
        {fmt(peak - due)} of {fmt(peak)} backlog cleared · {fmt(due)} still waiting
      </p>
    </div>
  );
}

/** Things you have actually finished.
 *
 *  Nothing in a spaced-repetition app ever ends: coverage climbs asymptotically
 *  and "session complete" recurs daily until it means nothing. A fully-known
 *  sector is finite, earned, and — because the record is ratcheted — cannot be
 *  taken back by a later lapse. This is where they accumulate.
 *
 *  Silent until there is one. An empty trophy case is worse than no trophy case. */
function Finished() {
  const done = completions();
  if (done.length === 0) return null;

  return (
    <section aria-labelledby="finished-heading" className="mb-6">
      <h2 id="finished-heading" className="text-lg font-bold mb-1">Finished</h2>
      <p className="text-dim text-xs mb-3">
        {done.length} sector{done.length === 1 ? '' : 's'} where you know every card. Lapses don’t take these back.
      </p>
      <div className="-mx-3 sm:-mx-5 px-3 sm:px-5 py-4 border-b border-line flex flex-wrap gap-2">
        {done.map((c) => (
          <span key={c.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-green/40 bg-green-d
              px-3 py-1 text-xs font-semibold text-green">
            <Check size={13} aria-hidden /> {c.name}
          </span>
        ))}
      </div>
    </section>
  );
}

/** The date you chose, and whether your pace reaches it. Silent without a goal.
 *
 *  Two lines, not one 13px run of dim grey: this is the only sentence in the app
 *  that says what the learner is *for*. The claim rides its own line at the size
 *  of a heading; the pace stays a supporting line, because it is the commitment
 *  that motivates and the projection that qualifies it. */
function Goal() {
  const gp = goalProgress();
  if (!gp) return null;
  const when = new Date(gp.goal.date + 'T00:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
  const onTrack = gp.projectedPct !== null && gp.projectedPct >= 90;
  return (
    <BandRow>
      <TargetIcon size={18} className={onTrack ? 'text-green flex-shrink-0' : 'text-accent flex-shrink-0'} />
      <div className="min-w-0">
        <p className="text-base font-semibold leading-tight">{gp.goal.level} by {when}</p>
        <p className="text-xs text-dim mt-1">
          {gp.pct}% recognised
          {gp.projectedPct !== null && (
            <> · at your pace <span className={onTrack ? 'text-green font-semibold' : 'text-txt font-semibold'}>~{gp.projectedPct}%</span> by then</>
          )}
          {gp.projectedPct === null && ' · pace appears after a day or two of study'}
        </p>
      </div>
    </BandRow>
  );
}

/** Where the rest of your progress went, when a level filter is hiding it.
 *
 *  Silent when nothing is hidden, which is the common case. */
function OutOfScope() {
  const n = knownOutOfScope();
  if (n === 0) return null;
  return (
    <p className="text-dim text-xs mt-1">
      {fmt(n)} more outside the levels you’re studying, still yours and still scheduled.
    </p>
  );
}

/** Words met in the feed but never tested.
 *
 *  **Deliberately outside the green number, and phrased so it cannot be mistaken
 *  for it.** An exposure is not a grade — it is "you stopped on this word" — and
 *  the app's whole scheduling honesty depends on those two never being added
 *  together. So this is a grey line under a green figure, it says *met*, and it
 *  says plainly what met is worth.
 *
 *  It is here because the alternative was worse. The feed's premise is that
 *  meeting German on a bus is worth something on its own, and until now the
 *  app's answer to a thousand words met was a blank page — which quietly told
 *  the learner that the surface they use most does not count. It counts; it just
 *  does not count as knowing. */
function Met() {
  const met = metCount();
  if (met === 0) return null;
  return (
    <p className="text-dim text-xs mt-1">
      {/* "1 met in the feed · 1 today" says the same number twice. Today's count
          is only news when it is a *part* of the total. */}
      {fmt(met)} met in the feed{metToday() > 0 && metToday() < met && <> · {fmt(metToday())} today</>}
      {'. '}
      <span className="text-dim">Browsing, not tested. The ones you keep stopping on get taught first.</span>
    </p>
  );
}

/** The number the whole app is for.
 *
 *  DESIGN-REVIEW argued *Known* should be the app's currency and it never
 *  shipped — it sat in a KPI tile while "cards queued" took the display size.
 *  Cards queued is the right hero for Today (it's the size of the task in front
 *  of you); Known is the right hero here, because this is the surface that
 *  answers how far you've come. */
function Headline() {
  const t = totals();
  // The share of the number it sits beside *(2026-11-26)*. It was `coverage`,
  // which is words *seen* over the total, so an A1 learner read "98 of 1,256 · 9%"
  // when 98 of 1,256 is 8%, and the level strip below said 8%.
  const share = t.count ? t.known / t.count : 0;
  const pct = Math.round(share * 100);
  // Read once, on mount, before Karte's own effect records the new state —
  // both surfaces animate from the same baseline, so the number and the map
  // agree about what changed.
  const seen = useRef(lastSeen()).current;

  // Before the first card there is nothing to count, and a row of zeroes reads as a
  // verdict on somebody who has not started. Say what the page will hold instead.
  if (t.learned === 0 && streak() === 0) {
    return (
      <div className="pb-5 mb-1 border-b border-line -mx-3 sm:-mx-5 px-3 sm:px-5">
        <Kicker tone="accent" className="block mb-2">Words you know</Kicker>
        <p className="text-xl font-semibold leading-snug max-w-[34ch]">Your first word will show up here.</p>
        <p className="text-dim text-xs mt-2 max-w-[52ch]">
          Lexi counts a word once you can recall it reliably in Üben, and there are {fmt(t.count)} to choose from. Browsing Wörter never counts for or against you.
        </p>
        <OutOfScope />
        <Met />
      </div>
    );
  }

  return (
    <div className="pb-5 mb-1 border-b border-line -mx-3 sm:-mx-5 px-3 sm:px-5">
      <Kicker tone="accent" className="block mb-2">Words you know</Kicker>
      <div className="flex items-end gap-3 flex-wrap">
        {/* Counts up from the total the learner last saw on this surface, so
            returning after a session shows the number *arriving* rather than
            already sitting there. `from` is undefined on a first visit, which
            makes CountUp render the value flat — nothing to travel from, and a
            count-up from zero would be a small lie about what just happened. */}
        <span className="font-mono font-bold text-5xl sm:text-6xl leading-none tabular-nums text-green">
          <CountUp value={t.known} from={seen?.known} />
        </span>
        <span className="text-dim text-base mb-1.5">
          of {fmt(t.count)} at your levels
          <span className="ml-1.5 font-semibold" style={{ color: heatText(share) }}>· {pct}%</span>
        </span>
      </div>
      <p className="text-dim text-xs mt-2.5">
        {fmt(t.learned)} seen · {fmt(t.due)} due now · {streak()}-day streak
        {t.recalled > 0 && <> · {fmt(t.recalled)} you can also produce</>}
      </p>
      <OutOfScope />
      <Met />
      <Backlog />
    </div>
  );
}

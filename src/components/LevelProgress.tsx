// A slim A1→C2 progression strip: per-level coverage, current focus highlighted,
// click a level to focus the filter on A1..that level, with an advance nudge once
// the highest focused level passes ~80%.
import { ChevronRight } from 'lucide-react';
import { levelStats, levels, setLevels, studyLevel } from '../store.ts';
import { CAN_DO, coverageNote } from '../lib/candos.ts';
import { useStore } from '../useStore.ts';
import { fmt, heat } from '../lib/ui.ts';
import { ALL_LEVELS, type CEFR, type Target } from '../types.ts';

const ADVANCE = 0.8;

/** Which level the "… means being able to" panel describes.
 *
 *  It used to be the **highest** level in the filter, full stop. The filter
 *  defaults to all six, so an unplaced learner — which is now the ordinary state,
 *  since the first session comes before the placement test — opened Fortschritt
 *  and was told what **C2** means, above a row of six 0% bars. That is the exact
 *  defect `store.studyLevel` was written to fix; it reached `PathCard` and never
 *  reached this component, which is the one that renders the sentence.
 *
 *  The rule now: the highest focused level you have actually *started* is your
 *  working edge, because a level you have touched is a level you are working on.
 *  With nothing started, fall back to `studyLevel()` — your placement, or the
 *  lowest level in focus — clamped into the focus set so the lit tile and the
 *  panel can never disagree.
 *
 *  Exported for the test that pins the unplaced case. */
export function workingEdge(
  stats: { level: CEFR; learned: number }[],
  focus: Set<CEFR>,
  fallback: CEFR,
): number {
  const inFocus = (i: number) => focus.has(ALL_LEVELS[i]);
  for (let i = ALL_LEVELS.length - 1; i >= 0; i--) {
    if (inFocus(i) && (stats[i]?.learned ?? 0) > 0) return i;
  }
  const want = ALL_LEVELS.indexOf(fallback);
  if (want >= 0 && inFocus(want)) return want;
  const lowest = ALL_LEVELS.findIndex((_, i) => inFocus(i));
  return lowest;
}

export default function LevelProgress({ onStudy, onCourse }: {
  onStudy?: (t: Target) => void;
  /** Open the course at a level — the page that measures you pointing at the
   *  one that teaches you, rather than doubling as it. */
  onCourse?: (l: CEFR) => void;
} = {}) {
  useStore();
  const stats = levelStats();
  const focus = levels();
  const edgeIdx = workingEdge(stats, focus, studyLevel());
  const edge = ALL_LEVELS[edgeIdx] ?? null;
  const edgeStat = stats[edgeIdx];
  const knownRatio = (s: { known: number; count: number }) => (s.count ? s.known / s.count : 0);
  const edgeKr = edgeStat ? knownRatio(edgeStat) : 0;
  const canAdvance = edge && edgeIdx < ALL_LEVELS.length - 1 && edgeStat && edgeKr >= ADVANCE;

  const focusUpTo = (i: number) => setLevels(new Set(ALL_LEVELS.slice(0, i + 1)));

  return (
    // Not a card: this only ever renders inside PathCard, and a panel-on-panel
    // with the same tone and border read as a stray box around the chips.
    <div className="mb-3">
      {/* The A1→C2 chips below are self-describing, so no header label. The
          advance nudge stays — it teaches the affordance by acting on it. */}
      {canAdvance && (
        <div className="flex justify-end mb-2.5">
          <button onClick={() => focusUpTo(edgeIdx + 1)}
            className="flex items-center gap-1 text-2xs text-accent hover:underline">
            {edge} is {Math.round(edgeKr * 100)}% recognised. Add {ALL_LEVELS[edgeIdx + 1]} <ChevronRight size={12} />
          </button>
        </div>
      )}
      <div className="flex gap-[min(0.375rem,6px)]">
        {stats.map((s, i) => {
          const active = focus.has(s.level);
          const kr = knownRatio(s);
          const pct = Math.round(kr * 100);
          return (
            <button key={s.level} onClick={() => focusUpTo(i)} title={`${s.known}/${s.count} known · ${s.learned} seen`}
              className={`flex-1 min-w-0 rounded-md px-[min(0.25rem,4px)] py-2 border transition-colors ${active ? 'border-accent bg-panel2' : 'border-line hover:border-dim'}`}>
              <div className={`font-mono text-[length:min(0.8125rem,16px)] leading-[normal] font-bold text-center ${active ? 'text-accent' : 'text-dim'}`}>{s.level}</div>
              <div className="h-1.5 rounded-full bg-bg mt-1.5 overflow-hidden">
                <div className="h-full transition-[width] duration-500" style={{ width: `${Math.max(pct, 2)}%`, background: heat(kr) }} />
              </div>
              <div className="text-[length:min(0.6875rem,14px)] leading-[normal] text-dim text-center mt-1 font-mono">{pct}%</div>
            </button>
          );
        })}
      </div>

      {/* What the level you're working on actually *is*.
          A count is the app's own currency and answers a question nobody asked —
          "am I B1 yet" is not a number question, because a B1 certificate is
          awarded for things you can do. These are the CEFR descriptors, stated as
          what the level means and never as a claim about the learner: vocabulary
          coverage measures words met, and the copy stops exactly where the
          evidence does. */}
      {edge && edgeStat && (
        <div className="mt-3 pt-3 border-t border-line">
          <div className="flex items-baseline gap-2 flex-wrap mb-1.5">
            <span className="text-xs font-semibold">{edge} means being able to…</span>
            <span className="text-2xs text-dim font-mono ml-auto">
              {fmt(edgeStat.known)} / {fmt(edgeStat.count)} words
            </span>
          </div>
          <ul className="space-y-0.5 mb-2">
            {CAN_DO[edge].map((c) => (
              <li key={c} className="text-xs text-dim leading-relaxed flex gap-1.5">
                <span aria-hidden className="text-accent flex-shrink-0">·</span>{c}
              </li>
            ))}
          </ul>
          <p className="text-2xs text-dim">
            {coverageNote(Math.round(edgeKr * 100))}. Lexi counts the words you’ve met. The rest is practice.
          </p>
          {/* A level as somewhere you can finish, not just a filter setting. */}
          <div className="flex gap-4 flex-wrap">
            {onCourse && (
              <button onClick={() => onCourse(edge)}
                className="tap-hit mt-2 inline-flex items-center gap-1 text-2xs text-accent hover:underline">
                The {edge} course <ChevronRight size={12} />
              </button>
            )}
            {onStudy && edgeStat.count > edgeStat.known && (
              <button onClick={() => { focusUpTo(edgeIdx); onStudy({ kind: 'all', name: `All ${edge}` }); }}
                className="tap-hit mt-2 inline-flex items-center gap-1 text-2xs text-accent hover:underline">
                Work through {edge} <ChevronRight size={12} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

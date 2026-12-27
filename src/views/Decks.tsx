// Decks — semantic sectors as cards with a coverage bar and due pill. Filter by
// theme group (or browse all), sort by urgency / size / progress, and study a
// single sector or a whole group.
import { useMemo, useState, type ReactNode } from 'react';
import { Network, Play, Check, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { sectorStats, completions, levels } from '../store.ts';
import { GROUPS } from '../data/index.ts';
import { useStore } from '../useStore.ts';
import { heat, fmt } from '../lib/ui.ts';
import LevelFilter from '../components/LevelFilter.tsx';
import Card from '../components/ui/Card.tsx';
import Button from '../components/ui/Button.tsx';
import Chip from '../components/ui/Chip.tsx';
import IconButton from '../components/ui/IconButton.tsx';
import { ALL_LEVELS } from '../types.ts';
import type { SectorStat, Target } from '../types.ts';

type Sort = 'attention' | 'size' | 'coverage';

/** Known ratio = consolidated (FSRS Review) / total — the headline for a deck. */
const kpct = (d: { known: number; count: number }) => (d.count ? d.known / d.count : 0);

export default function Decks({ initialGroup, onStudy, onMap }:
  { initialGroup: string | null; onStudy: (t: Target) => void; onMap: (sector: string) => void }) {
  const v = useStore();
  const [group, setGroup] = useState<string | null>(initialGroup);
  const [sort, setSort] = useState<Sort>('attention');
  const [filtersOpen, setFiltersOpen] = useState(false);
  // What the button has to admit to. A phone showing three decks because a
  // filter is on, with the filters hidden, is indistinguishable from a phone
  // showing three decks because there are three.
  const narrowed = (group ? 1 : 0) + (levels().size < ALL_LEVELS.length ? 1 : 0);
  const done = useMemo(() => new Set(completions().map((c) => c.id)), [v]);

  const decks = useMemo(() => {
    const s = sectorStats(group ?? undefined);
    const by: Record<Sort, (a: SectorStat, b: SectorStat) => number> = {
      attention: (a, b) => (b.due - a.due) || (a.coverage - b.coverage),
      size: (a, b) => b.count - a.count,
      coverage: (a, b) => b.coverage - a.coverage,
    };
    return s.sort(by[sort]);
  }, [group, sort, v]);

  return (
    // **A frame only where there is room for one** *(2026-11-14)*. On a phone this
    // was a bordered panel holding a column of bordered panels — a box in a box
    // (DESIGN §12·3) that cost each deck 40pt of width, which is what wrapped
    // "171 cards · A1/A2/B1/B2 · Education & Language" onto a second line. Below
    // `sm` the decks sit on the page; from `sm` up, where they are a grid, the
    // panel still groups them.
    <div className="sm:bg-panel sm:border sm:border-line sm:rounded-lg">
      {/* Three rows of controls used to sit above the content they filter, and the
          44px touch targets made it worse: measured on a 375×812 phone, the first
          deck began 408px down — **half the viewport spent before a single deck**.
          That is finding #30, and my own regression on top of it.

          Collapsed behind one control below `sm`, expanded inline above it. Nothing
          is removed: a desktop keeps every filter visible as before, and a phone
          gets them one tap away with the count of what is active on the button, so
          a narrowed view can never look like an empty one. */}
      <div className="flex items-center gap-2.5 px-0 sm:px-4 pb-3 sm:py-3 border-b border-line flex-wrap">
        {/* h1, not h2: this is the whole content of the #/progress/decks route,
            and it was the only route in the app rendering no top-level heading.
            Sized to match its neighbours rather than to announce itself.
            "Decks", with the count beside it: the breadcrumb above already says
            which theme, and the chip used to say "sectors" under a title that
            said "decks". Short enough that the filter shares its row on a phone
            instead of taking a row of its own, right-aligned under the button. */}
        <h1 className="text-base font-semibold">Decks</h1>
        <Chip>{decks.length}</Chip>
        {group && (
          <Button size="sm" className="order-last w-full sm:order-none sm:w-auto"
            onClick={() => onStudy({ kind: 'group', name: group })}>
            <Play size={13} /> Study {group}
          </Button>
        )}
        <button onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen}
          className="tap-44 sm:hidden ml-auto inline-flex items-center gap-1.5 text-xs text-dim border border-line rounded-md px-2.5 py-1">
          <SlidersHorizontal size={13} />
          Filter{narrowed > 0 ? ` · ${narrowed}` : ''}
          <ChevronDown size={13} className={`transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className="hidden sm:flex ml-auto items-center gap-2.5 flex-wrap">
          <LevelFilter />
          <div className="flex gap-1 text-xs">
            {(['attention', 'size', 'coverage'] as Sort[]).map((s) => (
              <button key={s} onClick={() => setSort(s)}
                className={`tap-44 inline-flex items-center px-2.5 py-1 rounded-md ${sort === s ? 'text-accent bg-panel2' : 'text-dim hover:text-txt'}`}>
                {s === 'attention' ? 'Urgent' : s === 'size' ? 'Size' : 'Progress'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* The level + sort controls on a phone, and the group row everywhere. */}
      <div className={`${filtersOpen ? 'flex' : 'hidden'} sm:hidden flex-col gap-2.5 px-0 py-2.5 border-b border-line`}>
        <LevelFilter />
        <div className="flex gap-1 text-xs">
          {(['attention', 'size', 'coverage'] as Sort[]).map((s) => (
            <button key={s} onClick={() => setSort(s)}
              className={`tap-44 inline-flex items-center px-2.5 py-1 rounded-md ${sort === s ? 'text-accent bg-panel2' : 'text-dim hover:text-txt'}`}>
              {s === 'attention' ? 'Urgent' : s === 'size' ? 'Size' : 'Progress'}
            </button>
          ))}
        </div>
      </div>
      <div className={`${filtersOpen ? 'flex' : 'hidden'} sm:flex gap-1.5 px-0 sm:px-4 py-2.5 border-b border-line overflow-x-auto`}>
        <FilterChip on={group === null} onClick={() => setGroup(null)}>All groups</FilterChip>
        {GROUPS.map((g) => <FilterChip key={g} on={group === g} onClick={() => setGroup(g)}>{g}</FilterChip>)}
      </div>

      {/* The 640–1024px band (every tablet) used to sit at two columns with a
          lot of dead width. md fills it, xl uses a genuinely wide desktop. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 pt-3 sm:p-4">
        {decks.map((d) => (
          <Card key={d.name} tone="sunken" nested pad="none"
            className={`group p-3.5 transition-colors ${done.has(d.name) ? 'border-green/40 hover:border-green' : 'hover:border-accent'}`}>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-base font-semibold leading-tight flex items-center gap-1.5 min-w-0">
                {/* Somewhere you've been all the way through, marked as such. */}
                {done.has(d.name) && <Check size={15} className="text-green flex-shrink-0" aria-label="Finished" />}
                {/* Two lines, not one. `truncate` clipped 77 deck names at 375px —
                    "Intermediate descriptive adjec…" and "Intermediate travel and
                    daily …" are the same card to a reader, and the deck name is the
                    only thing distinguishing one deck from another. The `title`
                    stays for the rare name that still needs a third line, but it is
                    a hover affordance and this is a surface people use on a phone.

                    `break-words` closes the case two lines could not: a name that is
                    a **single word wider than the column** has nowhere to wrap, so
                    `line-clamp`'s `overflow: hidden` cut it mid-word with no
                    ellipsis to say so. Measured at 1280px, "Communication" rendered
                    as "Communicat" (113px of word in a 92px box), and Administration
                    and Relationships did the same. Breaking the word keeps every
                    letter on one of the two lines it already has. */}
                <span className="line-clamp-2 break-words" title={d.name}>{d.name}</span>
              </h2>
              {/* These had no sizing class at all — a 15px icon with no
                  padding, the smallest touch targets in the app. */}
              <div className="flex gap-0.5 flex-shrink-0 -mt-2 -mr-2">
                <IconButton label={`Word map for ${d.name}`} onClick={() => onMap(d.name)}><Network size={15} /></IconButton>
                <IconButton label={`Study ${d.name}`} onClick={() => onStudy({ kind: 'sector', name: d.name })}
                  className="hover:text-green"><Play size={15} /></IconButton>
              </div>
            </div>
            {/* The theme is named only when the list spans several: inside one
                theme it was the breadcrumb repeated on every deck. Levels as a
                range — `A1–B2`, not `A1/A2/B1/B2`. */}
            <div className="font-mono text-2xs text-dim mt-0.5">
              {fmt(d.count)} cards · {levelSpan(d.levels)}{group ? '' : ` · ${d.group}`}
            </div>
            {/* Known (heat) is the headline; coverage sits behind it as a faint "seen" underlay.
                The track is bg-bg, not bg-panel2: the card itself is panel2, so a panel2 track
                was invisible — a deck at 0% known showed no bar at all. */}
            <div className="relative h-1.5 bg-bg rounded-sm mt-2.5 overflow-hidden">
              <div className="absolute inset-y-0 left-0 rounded-sm bg-line transition-[width] duration-500" style={{ width: `${Math.max(2, d.coverage * 100)}%` }} />
              <div className="absolute inset-y-0 left-0 rounded-sm transition-[width] duration-500" style={{ width: `${Math.max(2, kpct(d) * 100)}%`, background: heat(kpct(d)) }} />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <button onClick={() => onStudy({ kind: 'sector', name: d.name })}
                className={`tap-hit font-mono text-2xs px-2 py-0.5 rounded-full ${d.due > 0 ? 'bg-red-d text-red-txt' : 'bg-green-d text-green'}`}>
                {d.due > 0 ? `${d.due} due` : `${d.newCount} new`}
              </button>
              <span className="font-mono text-2xs text-dim ml-auto">{Math.round(kpct(d) * 100)}% recognised</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/** `A1–B2` for a contiguous run of levels, `A1/B2` for a broken one. */
export function levelSpan(have: readonly string[]): string {
  const at = have.map((l) => ALL_LEVELS.indexOf(l as typeof ALL_LEVELS[number])).filter((i) => i >= 0).sort((a, b) => a - b);
  if (at.length < 2) return have.join('/');
  const contiguous = at.every((i, k) => k === 0 || i === at[k - 1] + 1);
  return contiguous ? `${ALL_LEVELS[at[0]]}–${ALL_LEVELS[at[at.length - 1]]}` : at.map((i) => ALL_LEVELS[i]).join('/');
}

/** The group filter pill — interactive, unlike the read-only <Chip> badge. */
function FilterChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      className={`tap-44 inline-flex items-center whitespace-nowrap text-xs px-2.5 py-1 rounded-full border transition-colors ${
        on ? 'border-accent text-accent bg-panel2' : 'border-line text-dim hover:text-txt'}`}>{children}</button>
  );
}

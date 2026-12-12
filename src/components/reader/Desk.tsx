// **The reader laid flat** *(2026-12-11, LEARNING-WEB §3)*: a reading text with its
// glossary beside it.
//
// On a phone the word you tap is pinned above the tab bar, over the text. From
// 1280px wide (a laptop, the Mac app) the screen has room for both, so the word sits
// in a column beside the text, under a glossary of the words this text has that you
// have not learned yet, in the order you meet them. It is the graded reader's margin:
// the meaning is there when you look across, and the text stays whole.
//
// **It never grades.** A glossary row picks the word in the text, as a tap does, and
// the sheet it opens offers what a tap offers. Reading still changes no schedule.
//
// One layout for both readers, the news story and the course's chapter, as `Tokens`
// is one renderer for both. Its CSS loads with them (`desk.css`).
import { useEffect, useRef } from 'react';
import type { Coverage } from '../../lib/coverage.ts';
import type { Word } from '../../types.ts';
import './desk.css';

export { useDesk } from '../../lib/useMedia.ts';

export interface GlossRow {
  word: Word;
  /** Where the word first appears: the paragraph (or line) and the token. */
  p: number;
  t: number;
  /** The learner is learning it; otherwise it is new to them. */
  learning: boolean;
  /** How often it appears in this text. */
  count: number;
}

/** The text's words the learner has not learned, once each, in reading order: a
 *  card the matcher recognised that is new or still being learned. A known word is
 *  not glossed, and nor is a compound, which has no card of its own to gloss. Pure. */
export function glossary(covs: readonly (Coverage | undefined)[]): GlossRow[] {
  const rows = new Map<string, GlossRow>();
  covs.forEach((c, p) => c?.tokens.forEach((tok, t) => {
    if (!tok.counted || !tok.word || (tok.state !== 'new' && tok.state !== 'learning')) return;
    const r = rows.get(tok.word.id);
    if (r) r.count++;
    else rows.set(tok.word.id, { word: tok.word, p, t, learning: tok.state === 'learning', count: 1 });
  }));
  return [...rows.values()];
}

/** Pick a word's first appearance in the text, as a tap on it would, and bring it
 *  into view. `pick` is the reader's own handler for a tapped word. */
export function pickInText(text: HTMLElement | null, row: Pick<GlossRow, 'p' | 't'>, pick: (el: HTMLElement) => void) {
  const el = text?.querySelector<HTMLElement>(`[data-p="${row.p}"][data-t="${row.t}"]`);
  if (!el) return;
  pick(el);
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
}

/** The column beside the text: the word picked, then the glossary. */
export function DeskAside({ sheet, sheetKey, rows, current, onPick }: {
  sheet: React.ReactNode;
  /** Changes when another word is picked: the column scrolls back up to show it. */
  sheetKey: string | undefined;
  rows: GlossRow[];
  current: string | undefined;
  onPick: (row: GlossRow) => void;
}) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => { if (sheetKey) box.current?.scrollTo({ top: 0 }); }, [sheetKey]);
  return (
    <aside ref={box} className="desk-aside" aria-label="Beside the text">
      {sheet}
      <section aria-labelledby="gloss-h" className={sheet ? 'mt-6' : ''}>
        <h3 id="gloss-h" className="text-base font-bold">New to you in this text</h3>
        {rows.length === 0
          ? <p className="text-xs text-dim mt-0.5">Every word here that Lexi teaches, you know.</p>
          : <p className="text-xs text-dim mt-0.5">In the order you meet them. Pick one to find it in the text.</p>}
        <ul className="mt-3">
          {rows.map((r) => (
            <li key={r.word.id} className="border-b border-line">
              <button onClick={() => onPick(r)} aria-current={current === r.word.id ? 'true' : undefined}
                className={`w-full text-left py-2 px-1 rounded-sm hover:bg-panel2 transition
                  ${current === r.word.id ? 'bg-panel2' : ''}`}>
                <span lang="de" translate="no" className={`font-semibold ${r.learning ? 'text-accent' : ''}`}>{r.word.term}</span>
                {r.count > 1 && <span className="text-2xs text-dim"> ×{r.count}</span>}
                <span className="block text-sm text-dim leading-snug">{r.word.en}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

// A text as tappable words — the reader's one renderer, shared by the world brief
// and the course's chapters, so "known", "learning" and "new" look the same in both.
import type { Coverage, CoverageToken } from '../../lib/coverage.ts';

export const TINT: Record<string, string> = {
  known: '',
  learning: 'text-accent font-semibold',
  new: 'text-accent underline decoration-dotted underline-offset-4',
  compound: 'underline decoration-dotted decoration-accent/50 underline-offset-4',
  absent: 'underline decoration-dotted decoration-dim/60 underline-offset-4',
};

/** Index of the first tappable token — the roving tabindex's resting stop. */
export function firstTappable(c: Coverage): number {
  return c.tokens.findIndex((t) => t.isWord && (t.text.length >= 3 || !!t.word));
}

/** A paragraph's tokens as spans. One click handler reads the data attributes — a
 *  button per word would put hundreds of tab stops in a keyboard user's way, and
 *  the text reads as plain prose to a screen reader.
 *
 *  `saved`, when given, draws the yellow swash across every token of a saved card
 *  (2026-12-12, the world brief): the Heft's yellow already means *saved*, and a
 *  word saved from the list above the text should be findable in it. */
export function renderTokens(c: Coverage | undefined, pi: number, pickedKey: string | undefined,
  saved?: (id: string) => boolean) {
  if (!c) return null;
  const first = pi === 0 ? firstTappable(c) : -1;
  let offset = 0;
  return c.tokens.map((t: CoverageToken, ti) => {
    const o = offset;
    offset += t.text.length;
    if (!t.isWord) return <span key={ti}>{t.text}</span>;
    const tappable = t.text.length >= 3 || !!t.word;
    const isPicked = pickedKey === `${pi}:${ti}`;
    const tint = t.word && saved?.(t.word.id) ? 'swash' : t.counted && t.state ? TINT[t.state] ?? '' : '';
    return (
      <span key={ti}
        data-p={tappable ? pi : undefined} data-t={tappable ? ti : undefined} data-o={tappable ? o : undefined}
        role={tappable ? 'button' : undefined}
        tabIndex={tappable ? (ti === first ? 0 : -1) : undefined}
        className={`${tint} ${tappable ? 'cursor-pointer rounded-sm hover:bg-panel2' : ''}
          ${isPicked ? 'bg-panel2 outline outline-1 outline-accent' : ''} focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent`}>
        {t.text}
      </span>
    );
  });
}

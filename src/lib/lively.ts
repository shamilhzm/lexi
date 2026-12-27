// Paper snips: what a right answer throws *(2026-12-27)*.
//
// The Heft's own confetti. Small cuttings in the four highlighters fly out from the
// thing that earned them and fall off the page. A gender question throws the article's
// own pen, so even the celebration says *die* is pink.
//
// It is decoration on top of a page that is already right (DESIGN §7): the pieces are
// aria-hidden copies of nothing, `pointer-events: none`, in one container that is gone
// when they land or by a timer. Nothing waits for them, a hidden page never makes them,
// and reduced motion never sees them.

/** Every pen spelled out: Tailwind drops a variable it never sees by name. */
const PENS = [
  'var(--color-mark-der)', 'var(--color-mark-die)', 'var(--color-mark-das)', 'var(--color-key)',
];

export function reducedMotion(): boolean {
  return typeof window === 'undefined' || typeof window.matchMedia !== 'function'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface SnipOptions {
  /** How many pieces: a dozen for an answer, forty for a finish. */
  n?: number;
  /** How far they fly, in px. */
  reach?: number;
  /** One pen for all of them; the four in turn otherwise. */
  pen?: string;
}

/** Throw snips from the edge of `from`. Returns a way to clear them early. */
export function throwSnips(from: Element, { n = 14, reach = 90, pen }: SnipOptions = {}): () => void {
  if (reducedMotion() || document.hidden) return () => {};
  if (typeof (HTMLElement.prototype as { animate?: unknown }).animate !== 'function') return () => {};
  const r = from.getBoundingClientRect();
  if (!r.width) return () => {};
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  const box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;inset:0;z-index:60;overflow:hidden;pointer-events:none;contain:strict';
  let longest = 0;
  for (let i = 0; i < n; i++) {
    // Evenly round the element with a little chance, so a small burst has no gap.
    const a = ((i + Math.random() * 0.8) / n) * Math.PI * 2;
    const far = reach * (0.55 + Math.random() * 0.6);
    // They start on the element's outline, not its middle: the word stays readable.
    const x0 = cx + Math.cos(a) * r.width * 0.46;
    const y0 = cy + Math.sin(a) * r.height * 0.4;
    const x1 = x0 + Math.cos(a) * far;
    const y1 = y0 + Math.sin(a) * far * 0.7 - reach * 0.55;
    const spin = (Math.random() - 0.5) * 540;
    const el = document.createElement('i');
    const w = 5 + Math.random() * 6;
    el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${w * (0.5 + Math.random() * 0.7)}px;`
      + `border-radius:1px;background:${pen ?? PENS[i % PENS.length]};box-shadow:0 0 0 .75px rgb(22 24 31 / .3)`;
    box.appendChild(el);
    const ms = 620 + Math.random() * 380 + reach;
    longest = Math.max(longest, ms);
    el.animate([
      { transform: `translate(${x0}px,${y0}px) rotate(0deg)`, easing: 'cubic-bezier(.1,.7,.4,1)' },
      { transform: `translate(${x1}px,${y1}px) rotate(${spin * 0.6}deg)`, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${x1 + Math.cos(a) * far * 0.3}px,${y1 + reach * 1.7}px) rotate(${spin}deg) scale(.4)` },
    ], { duration: ms, fill: 'both' });
  }
  document.body.appendChild(box);
  const clear = () => box.remove();
  // A timer, not the animations' end: a page hidden mid-throw would hold them forever.
  window.setTimeout(clear, longest + 40);
  return clear;
}

/** Fetch the reactions' stylesheet (main.tsx, after the first word).
 *
 *  A page already on screen has arrived. The sheet landing late would make it arrive a
 *  second time, so the arrivals it starts by landing are put straight at their end. The
 *  feed's are tied to its scroll, not to a clock, and are left alone. */
export async function loadLively(): Promise<void> {
  try { await import('../lively.css'); } catch { return; }
  if (typeof document.getAnimations !== 'function') return;
  for (const a of document.getAnimations()) {
    if (a.timeline === document.timeline && a instanceof CSSAnimation && /^(?:rise|ring|fill|tab-\w+)$/.test(a.animationName)) a.finish();
  }
}

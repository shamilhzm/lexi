/** The bracket beat's arc from `x1` to `x2`, over words whose top edge is at
 *  `top`, and the baseline of its label. A cubic with both handles at one
 *  height peaks at three quarters of it, so the label clears the peak. */
export function bracketArc(x1: number, x2: number, top: number): { d: string; labelY: number } {
  const rise = 40;
  return {
    d: `M ${x1} ${top} C ${x1} ${top - rise}, ${x2} ${top - rise}, ${x2} ${top}`,
    labelY: top - rise * 0.75 - 6,
  };
}

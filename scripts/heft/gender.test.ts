// The gender-colour gate's test: a pencil must not predict the article, and the base
// rate it is measured against must be the plain constant guess.
import { describe, it, expect } from 'vitest';
import { genderTable, type Row } from './gender.ts';

const rows = (spec: Record<string, [number, number, number]>): Row[] =>
  Object.entries(spec).flatMap(([pencil, counts]) => ['der', 'die', 'das'].flatMap((article, k) =>
    Array.from({ length: counts[k] }, (_, i) => ({ id: `${pencil}-${article}-${i}`, article, pencil, share: 1 }))));

describe('genderTable', () => {
  it('fails a batch whose pencils sort the articles', () => {
    const t = genderTable(rows({ sky: [10, 0, 0], coral: [0, 10, 0], leaf: [0, 0, 10] }), 't');
    expect(t.leans).toBe(true);
    expect(t.lines.join('\n')).toContain('base rate 10/30');
  });
  it('measures against the commonest article even when the articles nearly tie', () => {
    // The batch of 2026-12-20: der 65, die 66, das 50. Leave-one-out on the base rate
    // gave 0/181 and a lift of 40 points.
    const t = genderTable(rows({
      brick: [7, 6, 6], brown: [5, 10, 2], camel: [9, 11, 9], coral: [9, 7, 6],
      graphite: [13, 6, 6], leaf: [7, 9, 3], ochre: [6, 4, 3], sky: [9, 13, 15],
    }), 't');
    expect(t.lines.join('\n')).toContain('base rate 66/181');
    expect(t.lift).toBeLessThan(0.1);
    expect(t.leans).toBe(false);
  });
});

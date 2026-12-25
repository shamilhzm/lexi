// The bracket beat's arc and its label sit above the words. Seen on an SE on
// 2026-12-25 (*Ich kann gut schwimmen*, *Ich zahle 100 Euro ein*): both were
// drawn 40px low, through the letters, with the label struck over the line.
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { bracketArc } from './arc.ts';

describe('bracketArc', () => {
  // 48px is the beat's top padding, where the words begin.
  const { d, labelY } = bracketArc(20, 200, 48);
  const [, y0, , c1, , c2, , y1] = d.match(/-?\d+(\.\d+)?/g)!.map(Number);

  it('starts and ends on the top of the words, and never dips into them', () => {
    expect([y0, y1]).toEqual([48, 48]);
    expect(Math.max(c1, c2)).toBeLessThan(48);
  });

  it('puts the label above the arc’s apex and inside the padding', () => {
    const apex = y0 / 4 + (3 * c1) / 4;
    expect(labelY).toBeLessThan(apex);
    expect(labelY).toBeGreaterThanOrEqual(12);
  });
});

// Two more from the same pass through the films, held at the source.
describe('the film player on a 375px phone', () => {
  const src = readFileSync(new URL('./FilmPlayer.tsx', import.meta.url), 'utf8');

  it('hyphenates a headword in a pair column, so *Nachhaltigkeit* is not cut anywhere', () => {
    expect(src).toMatch(/headword text-lg[^']*hyphens-auto/);
  });

  it('brings the answered pills up when a guess beat has no reveal line', () => {
    expect(src).toMatch(/\[data-reveal\]'\)\s*\?\?[^;]*\[data-options\]/);
  });
});

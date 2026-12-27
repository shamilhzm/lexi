import { describe, it, expect } from 'vitest';
import { rovingIndex, rovingTab } from './roving.ts';

describe('arrow keys in a group', () => {
  it('moves and wraps, and goes to the ends', () => {
    expect(rovingIndex('ArrowRight', 0, 3)).toBe(1);
    expect(rovingIndex('ArrowDown', 2, 3)).toBe(0);
    expect(rovingIndex('ArrowLeft', 0, 3)).toBe(2);
    expect(rovingIndex('Home', 2, 3)).toBe(0);
    expect(rovingIndex('End', 0, 3)).toBe(2);
  });
  it('leaves other keys to the page', () => {
    expect(rovingIndex('Enter', 0, 3)).toBeNull();
  });
  it('keeps exactly one stop for Tab', () => {
    const stops = (at: number | null) => [0, 1, 2].filter((i) => rovingTab(at === i, at !== null, i) === 0);
    expect(stops(null)).toEqual([0]);
    expect(stops(2)).toEqual([2]);
  });
});

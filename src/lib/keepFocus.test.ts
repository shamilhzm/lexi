// The choice of where focus lands, on stand-in elements: there is no DOM in this suite.
// The listeners themselves were driven in Chromium.
import { describe, it, expect } from 'vitest';
import { landing } from './keepFocus.ts';

const el = (name: string, inside: Record<string, HTMLElement[]> = {}, o: { gone?: boolean; scope?: boolean } = {}) => ({
  name, isConnected: !o.gone, hasAttribute: (a: string) => a === 'data-focus-scope' && !!o.scope,
  querySelectorAll: (s: string) => inside[s] ?? [],
}) as unknown as HTMLElement;
const NEXT = '[data-focus-next]:not(:disabled)', HEAD = 'h1, h2';
const ok = () => true;

describe('where focus lands when its control goes', () => {
  const next = el('next'), h1 = el('h1');
  it('goes to the marked next step, before the heading', () => {
    expect(landing([el('main', { [NEXT]: [next], [HEAD]: [h1] })], ok)).toBe(next);
  });
  it('goes to the heading of a page that has no next step', () => {
    expect(landing([el('main', { [HEAD]: [h1] })], ok)).toBe(h1);
  });
  it('goes to a marked scope itself, so Space still flips the card', () => {
    const card = el('card', { [HEAD]: [h1] }, { scope: true });
    expect(landing([card], ok)).toBe(card);
  });
  it('falls outward when the nearest part went with the control', () => {
    expect(landing([el('sheet', {}, { gone: true }), el('main', { [HEAD]: [h1] })], ok)).toBe(h1);
    expect(landing([el('sheet', {}, { gone: true })], ok)).toBeNull();
  });
  it('passes over a heading that is not on screen', () => {
    const main = el('main', { [HEAD]: [h1] });
    expect(landing([main], (e) => e !== h1)).toBe(main);
  });
});

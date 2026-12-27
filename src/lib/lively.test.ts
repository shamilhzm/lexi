// The three rules at the top of `lively.css`, and the safety rule for Gans's own sheet.
// Enumerated from the files, never from a list: a guard that names its subjects misses
// the next one (DESIGN §7, `cardin`).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const lively = read('../lively.css');
const gans = read('../components/gans-walk.css');

/** Each `@keyframes name { … }`, braces balanced. */
function keyframes(css: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
    let depth = 1, i = m.index! + m[0].length;
    const start = i;
    while (depth > 0 && i < css.length) { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++; }
    out.set(m[1], css.slice(start, i - 1));
  }
  return out;
}

/** The sheet with its reduced-motion block and its keyframes taken out. */
function outside(css: string): string {
  let rest = css;
  for (const at of [/@media \(prefers-reduced-motion: no-preference\)\s*\{/, /@keyframes\s+[\w-]+\s*\{/]) {
    for (let m = at.exec(rest); m; m = at.exec(rest)) {
      let depth = 1, i = m.index + m[0].length;
      while (depth > 0 && i < rest.length) { if (rest[i] === '{') depth++; else if (rest[i] === '}') depth--; i++; }
      rest = rest.slice(0, m.index) + rest.slice(i);
    }
  }
  return rest;
}

/** What an arrival may start from: moved, or short of its full length, never absent. */
const ARRIVALS = ['written', 'rise', 'lean', 'ring', 'fill', 'gleam', 'stamp-down'];

describe('reactions (lively.css)', () => {
  const frames = keyframes(lively);

  it('finds the keyframes it checks', () => {
    expect(frames.size).toBeGreaterThan(15);
    expect(frames.get('hop')).toContain('translateY');
  });

  it('moves nothing under reduced motion', () => {
    expect(outside(lively).trim()).toBe('');
    expect(outside(gans)).not.toMatch(/animation|transition/);
  });

  it('starts and ends a reaction at rest', () => {
    for (const [name, body] of frames) {
      if (ARRIVALS.includes(name)) continue;
      expect(body, name).not.toMatch(/(?:^|[\s},])(?:from|to|0%|100%)\s*[,{]/);
    }
  });

  it('never fades anything, and never starts from nothing', () => {
    for (const [name, body] of [...frames, ...keyframes(gans)]) {
      expect(body, name).not.toMatch(/opacity/);
      expect(body, name).not.toMatch(/scale[XY]?\(0?\)|scale[XY]?\(0\.?0*\)/);
    }
  });

  it('loops nothing for ever', () => {
    expect(lively + gans).not.toMatch(/infinite/);
  });

  it('scales no control: a page row, a key and the nodding step only move', () => {
    for (const name of ['hop', 'shake', 'rise', 'beckon', 'thud', 'lean']) {
      expect(frames.get(name), name).toBeTruthy();
      expect(frames.get(name), name).not.toMatch(/scale/);
    }
  });

  it('uses every keyframe it defines', () => {
    for (const css of [lively, gans]) {
      const body = css.replace(/@keyframes\s+[\w-]+/g, '');
      for (const name of keyframes(css).keys()) expect(body, name).toMatch(new RegExp(`animation(?:-name)?:[^;]*(?<![\\w-])${name}(?![\\w-])`));
    }
  });
});

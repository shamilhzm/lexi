// DESIGN §7's safety rule for framer entrances: one that never runs sits on its
// `initial` frame, so that frame must show the content at its own size. CSS
// entrances are held by `views/review-structure.test.ts`; this is the same rule
// for `initial=`, which five entrances in the placement test broke.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.tsx')) out.push(p);
  }
  return out;
}

/** Comments out first: App.tsx quotes the old fade to say why it went. */
const code = (file: string) => readFileSync(file, 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');

/** The text inside each `initial={…}`, braces balanced, so a ternary or a prop
 *  broken over lines is read whole. */
function initials(source: string): string[] {
  const found: string[] = [];
  for (let from = source.indexOf('initial={'); from !== -1; from = source.indexOf('initial={', from + 1)) {
    let depth = 0;
    let end = from + 'initial='.length;
    do {
      if (source[end] === '{') depth++;
      else if (source[end] === '}') depth--;
      end++;
    } while (depth > 0 && end < source.length);
    found.push(source.slice(from, end));
  }
  return found;
}

/** `opacity` hides the content and a uniform `scale` mis-sizes it. `scaleX` and
 *  `scaleY` are a bar growing to its length, which §7 keeps, so they pass. */
const UNSAFE = /(?<![\w.])(?:opacity|scale)\s*:/;

describe('a stalled entrance leaves its content visible and full size (DESIGN §7)', () => {
  it('the check can see the defect it is looking for', () => {
    // The placement result's badge and the probe card, as they shipped.
    expect(initials('<motion.div initial={{ scale: 0.4, opacity: 0 }} />')[0]).toMatch(UNSAFE);
    expect(initials('<p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1 }} />')[0]).toMatch(UNSAFE);
    expect(initials('<p initial={reduce ? undefined : { scaleY: 0.08 }} />')[0]).not.toMatch(UNSAFE);
    expect(initials('<p initial={{ y: 8 }} animate={{ opacity: 1 }} />')[0]).not.toMatch(UNSAFE);
  });

  it.each(walk('src'))('%s hides and shrinks nothing on entry', (file) => {
    for (const prop of initials(code(file))) expect(prop).not.toMatch(UNSAFE);
  });
});

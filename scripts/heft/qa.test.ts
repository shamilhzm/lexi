// The blind gate's matcher, and the promise the build makes: nothing ships that the
// gate did not pass as it is.
import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { assess, namesAny, shaOf } from './qa.ts';

describe('namesAny', () => {
  it('takes whole words with their endings', () => {
    expect(namesAny('to walk', ['walk'])).toBe(true);
    expect(namesAny('sleeping', ['sleep'])).toBe(true);
    expect(namesAny('running', ['run'])).toBe(true);
    expect(namesAny('cups', ['cup'])).toBe(true);
    expect(namesAny('die nasse Straße', ['nass'])).toBe(true);
    expect(namesAny('cook (chef)', ['chef'])).toBe(true);
    expect(namesAny('das Brötchen', ['Brötchen'])).toBe(true);
  });
  it('never takes a word inside another', () => {
    expect(namesAny('armchair', ['chair'])).toBe(false);
    expect(namesAny('cupboard', ['cup'])).toBe(false);
    expect(namesAny('das Brot', ['Brötchen'])).toBe(false);
    expect(namesAny('water', ['glass of water'])).toBe(false);
  });
  it('never takes a word that a longer rival term covers', () => {
    const brot = ['bread', 'loaf', 'Brot']; const broetchen = ['bread roll', 'roll', 'Brötchen'];
    expect(namesAny('bread roll (das Brötchen)', brot, broetchen)).toBe(false);
    expect(namesAny('bread roll (das Brötchen)', broetchen, brot)).toBe(true);
    expect(namesAny('bread (das Brot)', brot, broetchen)).toBe(true);
    expect(namesAny('olive oil', ['oil', 'olive oil'], ['olive'])).toBe(true);
  });
});

describe('shipped Heftskizzen', () => {
  const dir = 'public/data/heft';
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^[A-C][12]\.json$/.test(f)) : [];
  it('are each the drawing the blind gate passed', async () => {
    const passed = new Map((await assess()).filter((v) => v.status === 'passed').map((v) => [v.id, v.sha]));
    for (const f of files) {
      for (const [id, inner] of Object.entries(JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) as Record<string, string>)) {
        expect(passed.get(id), id).toBe(shaOf(inner));
      }
    }
  });
});

// The blind gate's matcher, and the promise the build makes: nothing ships that the
// gate did not pass as it is.
import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { assess, namesAny, namesWord, shaOf, toldApart } from './qa.ts';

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
  it('gives a word spelled out in full to its own card, not to one that needs an ending', () => {
    const verb = ['have breakfast', 'frühstücken']; const noun = ['breakfast', 'Frühstück'];
    expect(namesAny('to have breakfast (frühstücken)', noun, verb)).toBe(false);
    expect(namesAny('to have breakfast (frühstücken)', verb, noun)).toBe(true);
    expect(namesAny('breakfast (das Frühstück)', verb, noun)).toBe(false);
    expect(namesAny('die Frühstücke', noun, verb)).toBe(true);
  });
  it('never takes an agent noun the entry lists as not', () => {
    const reisen = { en: ['travel', 'travelling', 'traveling'], de: ['reisen'], not: ['traveler', 'traveller'] };
    expect(namesWord({ en: 'traveler', de: 'der Reisende' }, reisen)).toBe(false);
    expect(namesWord({ en: 'traveller', de: 'der Reisende' }, reisen)).toBe(false);
    expect(namesWord({ en: 'travelling', de: '' }, reisen)).toBe(true);
    expect(namesWord({ en: 'person with a suitcase', de: 'reisen' }, reisen)).toBe(true);
    expect(namesWord({ en: 'travel', de: '' }, undefined)).toBe(false);
  });
  it('tells a pair apart by the terms its words do not share', () => {
    const accept = { a: { en: ['cupboard', 'wardrobe'], de: ['Schrank'] }, b: { en: ['wardrobe'], de: ['Kleiderschrank'] } };
    expect(toldApart({ A: 'cupboard (der Schrank)', B: 'wardrobe (der Kleiderschrank)' }, 'a', 'b', accept)).toBe(true);
    expect(toldApart({ A: 'wardrobe (der Kleiderschrank)', B: 'cupboard (der Schrank)' }, 'a', 'b', accept)).toBe(false);
    expect(toldApart({ A: 'cupboard (der Schrank)', B: 'wardrobe (der Kleiderschrank)', confidence: 'guessing' }, 'a', 'b', accept)).toBe(false);
    expect(toldApart({ A: 'cupboard (der Schrank)', B: 'wardrobe (der Kleiderschrank)', confidence: 'fairly sure' }, 'a', 'b', accept)).toBe(true);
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

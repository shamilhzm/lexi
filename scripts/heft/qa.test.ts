// The blind gate's matcher, and the promise the build makes: nothing ships that the
// gate did not pass as it is.
import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { assess, namesAny, namesWord, shaOf, toldApart } from './qa.ts';
import { chunkNames, loadChunk } from './chunks.ts';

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
  it('lets the headword a tester chose decide where each word accepts the other', () => {
    const k = 'voc:A2:der Karton'; const s = 'voc:A1:die Schachtel';
    const accept = {
      [k]: { en: ['carton', 'cardboard box', 'box'], de: ['Karton', 'Schachtel', 'Box'] },
      [s]: { en: ['box', 'cardboard box', 'carton'], de: ['Schachtel', 'Karton', 'Kiste', 'Box'] },
    };
    expect(toldApart({ A: 'carton (der Karton)', B: 'box (die Schachtel)' }, k, s, accept)).toBe(true);
    expect(toldApart({ A: 'box (die Schachtel)', B: 'carton (der Karton)' }, k, s, accept)).toBe(false);
    expect(toldApart({ A: 'carton (der Karton)', B: 'carton (der Karton)' }, k, s, accept)).toBe(false);
  });
  it('reads the German a pair tester chose before the gloss it echoed', () => {
    const accept = {
      shop: { en: ['shopping', 'shop', 'buying groceries'], de: ['einkaufen'] },
      food: { en: ['groceries', 'food'], de: ['Lebensmittel'] },
    };
    // The gloss "to shop, to buy groceries" holds the partner's answer (LESSONS, 2026-12-21).
    expect(toldApart({ A: 'to shop, to buy groceries (einkaufen)', B: 'groceries, food (die Lebensmittel)', confidence: 'sure' }, 'shop', 'food', accept)).toBe(true);
    expect(toldApart({ A: 'groceries, food (die Lebensmittel)', B: 'to shop, to buy groceries (einkaufen)', confidence: 'sure' }, 'shop', 'food', accept)).toBe(false);
    expect(toldApart({ A: 'shopping (einkaufen)', B: 'shopping (einkaufen)', confidence: 'sure' }, 'shop', 'food', accept)).toBe(false);
    expect(toldApart({ A: 'to shop, to buy groceries (einkaufen)', B: 'groceries, food (die Lebensmittel)', confidence: 'guessing' }, 'shop', 'food', accept)).toBe(false);
    // No German: the English decides, as before.
    expect(toldApart({ A: 'shopping', B: 'food', confidence: 'sure' }, 'shop', 'food', accept)).toBe(true);
  });
});

describe('accepted answers', () => {
  // LESSONS, 2026-12-21: alt accepted kaputt, a drawn card of its own; der Lehrer and
  // die Lehrerin accepted each other, and their pair could not be scored. A pair test
  // shows whether two drawn cards are confused; an accepted answer never names the other.
  // The German is compared as written: Essen is not essen.
  it('never name another drawn card', async () => {
    const vocab = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
    const cards: { id: string; term: string }[] = Array.isArray(vocab) ? vocab : Object.values(vocab);
    const bare = (t: string) => t.trim().replace(/^(der|die|das)\s+/, '');
    const byTerm = new Map<string, string[]>();
    for (const c of cards) byTerm.set(bare(c.term), [...(byTerm.get(bare(c.term)) ?? []), c.id]);
    const drawn = new Set<string>();
    for (const n of chunkNames().filter((n) => !n.startsWith('_'))) for (const id of Object.keys((await loadChunk(n)).drawings)) drawn.add(id);
    const gaps: string[] = [];
    for (const f of readdirSync('scripts/heft/qa').filter((f) => f.endsWith('.accept.json'))) {
      const accept = JSON.parse(readFileSync(`scripts/heft/qa/${f}`, 'utf8')) as Record<string, { de?: string[] }>;
      for (const [id, acc] of Object.entries(accept)) {
        if (id.startsWith('_') || !drawn.has(id)) continue;
        for (const t of acc.de ?? []) {
          for (const o of byTerm.get(bare(t)) ?? []) if (o !== id && drawn.has(o)) gaps.push(`${id} accepts ${t}, which is ${o}`);
        }
      }
    }
    expect(gaps).toEqual([]);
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

describe('provenance', () => {
  // LICENSE.txt sends a reader to each chunk's meta.json for its author and brief
  // (LESSONS, 2026-12-21: twenty-one chunks had none).
  it('gives every drawn chunk its meta.json', () => {
    const missing = chunkNames().filter((c) => !c.startsWith('_'))
      .filter((c) => {
        const f = new URL(`./qa/${c}.meta.json`, import.meta.url);
        if (!existsSync(f)) return true;
        const m = JSON.parse(readFileSync(f, 'utf8'));
        return m.chunk !== c || !m.author || !m.prompt || !m.licence;
      });
    expect(missing).toEqual([]);
  });
});

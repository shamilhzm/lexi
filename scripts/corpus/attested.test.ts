// `attested.ts` is read by two callers, `corpus:inflections` for every card and the
// authoring gate for a draft (2026-12-12). The fixture is a few lines of the real
// download's shape, so this runs without the gigabyte.
import { describe, expect, it } from 'vitest';
import { join } from 'node:path';
import { attestedForms } from './attested.ts';
import type { Word } from '../../src/types.ts';

const FIXTURE = join(import.meta.dirname, 'fixtures', 'kaikki-de.jsonl');
const card = (id: string, term: string, pos: string, gender: string | null = null) =>
  ({ id, term, pos, gender, kind: 'word' }) as unknown as Word;

describe('attestedForms', () => {
  const rolle = card('voc:A2:die Rolle', 'die Rolle', 'noun', 'die');
  const beispiel = card('voc:A1:das Beispiel', 'das Beispiel', 'noun', 'das');

  it('reads a noun’s declension from its own entry, and never the lemma itself', async () => {
    const { forms } = await attestedForms([rolle, beispiel], undefined, FIXTURE);
    expect([...(forms.get(rolle.id) ?? [])]).toEqual(['rollen']);
    expect([...(forms.get(beispiel.id) ?? [])]).toEqual(['beispiele']);
  });

  it('gives only the cards asked for, as the gate asks for its drafts', async () => {
    const { forms } = await attestedForms([rolle, beispiel], new Set([beispiel.id]), FIXTURE);
    expect([...forms.keys()]).toEqual([beispiel.id]);
  });

  it('skips an inflected-form entry, which has no table of its own', async () => {
    // «Rolle» the verb form (of *rollen*) is in the fixture; a verb card gets nothing.
    const { forms } = await attestedForms([card('voc:B1:rollen', 'rollen', 'verb')], undefined, FIXTURE);
    expect(forms.size).toBe(0);
  });

  it('resolves to nothing when the download is absent', async () => {
    const out = await attestedForms([rolle], undefined, join(import.meta.dirname, 'fixtures', 'absent.jsonl'));
    expect(out.forms.size).toBe(0);
  });
});

import { describe, expect, it } from 'vitest';
import { parseFacts } from './verify.ts';

describe('parseFacts reads the word’s own transcription', () => {
  it('takes the {{IPA}} line, not a sound quoted in a note above it', () => {
    // *Lithium*: an {{Anmerkung}} on the short {{Lautschrift|i}} stands above the
    // pronunciation, and the first template on the page gave the card /i/ (2026-12-12).
    const wt = [
      '== Lithium ({{Sprache|Deutsch}}) ==',
      '=== {{Wortart|Substantiv|Deutsch}}, {{n}} ===',
      '{{Anmerkung}}',
      ':Löwenstein beklagt die Aussprache mit folgendem kurzen {{Lautschrift|i}}.',
      '{{Aussprache}}',
      ':{{IPA}} meist {{Lautschrift|ˈliːt͡si̯ʊm}}, in Deutschland auch {{Lautschrift|ˈliːti̯ʊm}}',
    ].join('\n');
    expect(parseFacts(wt).ipa).toBe('ˈliːt͡si̯ʊm');
  });

  it('falls back to the first transcription on a page without an {{IPA}} line', () => {
    const wt = '== Tee ({{Sprache|Deutsch}}) ==\n=== {{Wortart|Substantiv|Deutsch}}, {{m}} ===\n:{{Lautschrift|teː}}';
    expect(parseFacts(wt).ipa).toBe('teː');
  });
});

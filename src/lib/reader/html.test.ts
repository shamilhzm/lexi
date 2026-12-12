// Carried over from the news parser's tests (2026-11-20, "Aylin" on a train) when
// the stories went on 2026-12-12: the same hostile input reaches the world brief.
import { describe, it, expect } from 'vitest';
import { decodeEntities, textOf } from './html.ts';

describe('decodeEntities', () => {
  it('drops an out-of-range entity instead of throwing', () => {
    expect(decodeEntities('A&#1114112;B')).toBe('AB');
    expect(() => decodeEntities('x &#x110000; y &#99999999;')).not.toThrow();
  });
  it('decodes named, decimal and hex entities', () => {
    expect(decodeEntities('Stra&szlig;e &#8211; &#x201E;Ja&#x201C;')).toBe('Straße – „Ja“');
  });
});

describe('textOf', () => {
  it('strips soft hyphens, which would otherwise split a word for the matcher', () => {
    expect(textOf('Wirt­schafts&shy;wachstum')).toBe('Wirtschaftswachstum');
    expect(textOf('de<span typeof="mw:Entity">­</span>mo<span>­</span>kra­tischen')).toBe('demokratischen');
  });
  it('reads a no-break space as a space', () => {
    expect(textOf('Gadi Eizenkot<span typeof="mw:Entity">&nbsp;</span><small></small> ist')).toBe('Gadi Eizenkot ist');
    expect(textOf('300 kg')).toBe('300 kg');
  });
  it('keeps scripts and styles out, and a block boundary between words', () => {
    expect(textOf('<p>Hallo Welt.</p><p>Zweiter</p><script>window.track("x")</script><style>.a{color:red}</style>'))
      .toBe('Hallo Welt. Zweiter');
  });
  it('keeps a link’s words and drops its markup', () => {
    expect(textOf('Im <a rel="mw:WikiLink" href="./Autoritarismus" title="Autoritarismus">autoritär</a> regierten Land'))
      .toBe('Im autoritär regierten Land');
  });
});

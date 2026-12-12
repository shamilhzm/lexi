// HTML to plain German, for text that arrives as markup (the world brief's stories).
//
// Moved from the news parser on 2026-12-12 with its two hard-won rules: an entity
// out of Unicode's range is dropped rather than thrown (one bad `&#99999999;` once
// lost a whole source), and a soft hyphen is removed, because the matcher reads
// *Op­position* as two tokens. The output is only ever rendered as text: React
// escapes it, and nothing here builds markup back.

const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '',
  auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß',
  laquo: '«', raquo: '»', bdquo: '„', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', sbquo: '‚',
  ndash: '–', mdash: '—', hellip: '…', euro: '€', eacute: 'é', egrave: 'è', agrave: 'à',
};

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }
    return NAMED[e] ?? m;
  });
}

/** Tags out, entities decoded, soft hyphens and no-break spaces normalised,
 *  whitespace collapsed. */
export function textOf(html: string): string {
  return decodeEntities(html
    // A script's or a stylesheet's *contents* are not prose, and a block boundary
    // is a word boundary (`</p><p>` would glue two words).
    .replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<\/?(?:p|div|li|ul|ol|h[1-6]|tr|td|th|blockquote|section|article|figure|figcaption)\b[^>]*>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\u00ad/g, '')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

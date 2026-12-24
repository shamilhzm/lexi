// The Content-Security-Policy in vercel.json, held to the code it has to allow.
//
// Why there is one at all *(panel review, 2026-09-25)*: the tutor's key lived in
// localStorage and the HD voice was a runtime import from jsDelivr. Production
// sent no CSP, so any injected script — or any compromise of a CDN package —
// could read the key and post it anywhere. The policy pins scripts to this
// origin, the one inline block in index.html (by hash), and pins `connect-src` to
// the hosts the app actually talks to. On 2026-11-26 the voice, its two CDNs,
// WebAssembly and every media source went (VISION, *A closed voice*), and the policy
// says so — `media-src 'none'`. It still does: the recordings of people saying words
// (2026-12-22, `voice.ts`) are fetched from this origin and played through Web Audio. Since 2026-12-12 the tutor and the news stories
// are gone too: the page talks to Wikimedia (the world brief, `lib/brief/`, and
// Wiktionary) and to nothing else, and it shows no image from another host.
//
// Why it is tested: a CSP fails *silently in production* — the theme script stops
// running, the brief stops loading, a lookup hangs — and none of that shows
// in a dev server, which sends no such header. So the two ways it drifts are
// checked here, against the files themselves:
//
//   1. an edit to the inline `<script>` in index.html changes its hash;
//   2. a new network destination in the code is not on the list.
//
// Verified in a browser under the real header on 2026-09-26 (then: the voice, the
// news and Wiktionary passed; an unlisted host and an unlisted CDN were refused).
// The 2026-12-12 policy is driven under the Mac shell, which sends this header.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  headers: { source: string; headers: { key: string; value: string }[] }[];
};
const csp = vercel.headers.flatMap((h) => h.headers).find((h) => h.key === 'Content-Security-Policy')!.value;
const directive = (name: string) =>
  (csp.split(';').map((d) => d.trim().split(/\s+/)).find(([n]) => n === name) ?? []).slice(1);

/** Does a CSP source list allow this origin? Handles `https:` and `*.host`. */
function allows(list: string[], origin: string) {
  const host = new URL(origin).host;
  return list.some((s) => s === origin || s === 'https:'
    || (s.startsWith('https://*.') && host.endsWith(s.slice('https://*'.length))));
}

/** Inline scripts the browser executes — not JSON-LD or other data blocks. */
function inlineScripts(html: string) {
  const out: string[] = [];
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1] ?? '';
    if (/\bsrc=/.test(attrs)) continue;
    const type = /\btype=["']?([^"'\s>]+)/.exec(attrs)?.[1];
    if (type && !/^(module|text\/javascript|application\/javascript)$/.test(type)) continue;
    out.push(m[2]);
  }
  return out;
}

/** Every https origin written into a file. */
const originsIn = (file: string) =>
  [...readFileSync(file, 'utf8').matchAll(/https:\/\/[a-z0-9.-]+\.[a-z]{2,}/gi)].map((m) => m[0]);

describe('the Content-Security-Policy', () => {
  it('pins every inline script in index.html by its hash', () => {
    const scripts = inlineScripts(readFileSync('index.html', 'utf8'));
    expect(scripts.length).toBeGreaterThan(0);
    for (const s of scripts) {
      const hash = `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`;
      // If this fails you edited the inline <script>: put this hash in vercel.json.
      expect(directive('script-src'), `script-src is missing ${hash}`).toContain(hash);
    }
  });

  it('never allows inline or eval’d script wholesale', () => {
    expect(directive('script-src')).not.toContain("'unsafe-inline'");
    expect(directive('script-src')).not.toContain("'unsafe-eval'");
    expect(directive('object-src')).toEqual(["'none'"]);
  });

  // The files that hold the app's network destinations. Link-only hosts (DeepL,
  // GitHub, the classic build, an article's own page) are navigations, which
  // connect-src does not govern.
  const FETCHERS = ['src/lib/brief/brief.ts', 'src/lib/wiktionary.ts'];

  it('lets the app reach every host its code fetches from', () => {
    const connect = directive('connect-src');
    for (const origin of new Set(FETCHERS.flatMap(originsIn))) {
      expect(allows(connect, origin), `connect-src does not allow ${origin}`).toBe(true);
    }
  });

  it('allows no host the code does not fetch from', () => {
    // The other half: a host left on the list after its feature went is a door
    // left open. Five news hosts stayed allowed for a day on 2026-12-12 until this.
    const used = new Set(FETCHERS.flatMap(originsIn));
    const extra = directive('connect-src').filter((s) => s !== "'self'" && !used.has(s));
    expect(extra).toEqual([]);
  });

  it('shows no image from another host (the story photos went on 2026-12-12)', () => {
    expect(directive('img-src')).toEqual(["'self'", 'data:', 'blob:']);
  });

  it('never lets the page talk to a model provider', () => {
    // 2026-10-04: the browser held a provider key and called the provider itself;
    // then the key moved to Lexi's server; on 2026-12-12 the tutor went. A model
    // runs on the device or not at all (docs/LOCAL-AI.md), and a CSP that allowed a
    // provider would let injected script spend a stolen key.
    const connect = directive('connect-src');
    for (const origin of ['https://api.anthropic.com', 'https://openrouter.ai']) {
      expect(allows(connect, origin), `connect-src still allows ${origin}`).toBe(false);
    }
  });

  it('runs no model and plays no media element: no script CDN, no WebAssembly, no media source', () => {
    const script = directive('script-src');
    expect(script.filter((s) => s.startsWith('https:') || s.startsWith('https://'))).toEqual([]);
    expect(script).not.toContain("'wasm-unsafe-eval'");
    expect(directive('media-src')).toEqual(["'none'"]);
    for (const origin of ['https://huggingface.co', 'https://cdn.jsdelivr.net', 'https://tatoeba.org']) {
      expect(allows(directive('connect-src'), origin), `connect-src still allows ${origin}`).toBe(false);
    }
  });

  it('caches hashed assets for a year, and nothing else', () => {
    const assets = vercel.headers.find((h) => h.source === '/assets/(.*)')!;
    expect(assets.headers.find((h) => h.key === 'Cache-Control')!.value).toContain('immutable');
    // The worker and the shell must stay revalidated, or a fix never reaches a phone.
    expect(vercel.headers.every((h) => h.source === '/assets/(.*)' || !h.headers.some((x) => x.key === 'Cache-Control'))).toBe(true);
  });
});

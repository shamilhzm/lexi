// The Mac app's build (2026-12-11), held to what the repo already says. Each check
// is a place where two files must agree and nothing else would notice they don't.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  BUNDLE_ID, DOCUMENT_TYPES, infoPlist, productionCsp, SCHEME, SERVICES, WIDGET_DECK_DIR, WIDGET_ID,
  widgetEntitlements,
} from './plist.ts';

const root = join(import.meta.dirname, '..', '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const plist = () => infoPlist({ version: '1.0.0', build: '1', sha: 'test', csp: productionCsp() });

describe('the Mac app', () => {
  it('keeps the identity its storage lives under', () => {
    // WebKit keys every schedule and saved word to these. Changing either opens Lexi empty.
    expect(BUNDLE_ID).toBe('app.lexi.desktop');
    expect(SCHEME).toBe('lexi');
  });

  it('serves its pages under production’s Content-Security-Policy', () => {
    const csp = productionCsp();
    expect(csp).toMatch(/default-src/);
    expect(plist()).toContain('<key>LexiContentSecurityPolicy</key>');
  });

  it('declares each Service the Swift side answers', () => {
    const swift = read('mac/Sources/AppDelegate.swift');
    for (const s of SERVICES) {
      expect(plist()).toContain(`<string>${s.message}</string>`);
      expect(swift).toContain(`@objc(${s.message}:userData:error:)`);
    }
  });

  it('opens files only as an alternative, never as their default app', () => {
    const p = plist();
    for (const d of DOCUMENT_TYPES) expect(p).toContain(d.type);
    expect(p).not.toMatch(/<string>(Owner|Default)<\/string>/);
    expect(p.match(/<string>Alternate<\/string>/g)).toHaveLength(DOCUMENT_TYPES.length);
  });
});

describe('the shell’s own doors (2026-12-11)', () => {
  it('compiles every Swift file in mac/Sources', () => {
    const listed = /\[('main'[^\]]+)\]\.map\(\(f\) => join\(root, 'mac', 'Sources'/.exec(read('scripts/mac/build.ts'))?.[1] ?? '';
    const names = [...listed.matchAll(/'(\w+)'/g)].map((m) => m[1]).sort();
    const files = readdirSync(join(root, 'mac', 'Sources')).filter((f) => f.endsWith('.swift')).map((f) => f.slice(0, -6)).sort();
    expect(names).toEqual(files);
  });

  it('reminds in silence, a week at most, and only as asked', () => {
    const swift = read('mac/Sources/Reminders.swift');
    expect(swift).toContain('content.sound = nil');
    expect(swift).not.toMatch(/UNNotificationSound/);
    expect(swift).toMatch(/static let days = 7\b/);
    expect(swift).toContain('repeats: false');
  });

  it('puts cards in Spotlight, never dictionary entries or the learner', () => {
    const swift = read('mac/Sources/Spotlight.swift');
    const shell = read('src/lib/shell.ts');
    expect(swift).not.toMatch(/lexicon|entries\.json|statusOf|cardOf/);
    expect(shell).toMatch(/case 'cards':[\s\S]{0,200}WORDS\.filter\(\(w\) => w\.kind === 'word'\)\.map\(\(w\) => \[w\.id, w\.term, w\.en, w\.level\]\)/);
  });
});

describe('the widgets', () => {
  it('ship inside the app, under its identifier', () => {
    expect(WIDGET_ID.startsWith(`${BUNDLE_ID}.`)).toBe(true);
  });

  it('may read the folder the app writes the deck to, and only read it', () => {
    expect(read('mac/Widget/Deck.swift')).toContain(`"${WIDGET_DECK_DIR.slice(1)}deck.json"`);
    const writer = read('mac/Sources/WidgetDeck.swift');
    expect(writer).toContain('.applicationSupportDirectory');
    expect(writer).toMatch(/"Lexi", isDirectory: true\)\s*\.appendingPathComponent\("Widget"/);
    const e = widgetEntitlements();
    expect(e).toContain('home-relative-path.read-only');
    expect(e).not.toMatch(/read-write/);
  });

  it('write no file: the deck is read, and the quiz keeps its place in its own defaults', () => {
    for (const f of ['Deck.swift', 'HourWidget.swift', 'QuizWidget.swift', 'LexiWidgets.swift']) {
      expect(read(`mac/Widget/${f}`)).not.toMatch(/write\(to|createFile|FileHandle|removeItem/);
    }
  });

  it('draw in the web’s inks, light and dark', () => {
    const css = read('src/index.css');
    const [cssLight, cssDark] = css.split(/html\.dark\s*\{/);
    const swift = read('mac/Widget/Deck.swift');
    const [swLight, swDark] = swift.split(/static let dark\b/);
    expect(cssDark && swDark).toBeTruthy();
    const names: Record<string, string> = {
      paper: 'bg', line: 'line', txt: 'txt', dim: 'dim', accent: 'accent', key: 'key', keyInk: 'key-ink',
      markDer: 'mark-der', markDie: 'mark-die', markDas: 'mark-das', markInk: 'mark-ink',
      der: 'der', die: 'die', das: 'das', green: 'green', red: 'red',
    };
    for (const [cssPart, swPart] of [[cssLight, swLight], [cssDark, swDark]]) {
      for (const [sw, token] of Object.entries(names)) {
        const want = new RegExp(`--color-${token}:\\s*#([0-9a-f]{6})`, 'i').exec(cssPart)?.[1];
        const got = new RegExp(`\\b${sw}: Color\\(hex: 0x([0-9A-F]{6})\\)`).exec(swPart)?.[1];
        expect([sw, got?.toLowerCase()]).toEqual([sw, want?.toLowerCase()]);
      }
    }
  });
});
